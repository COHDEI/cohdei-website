"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import {
  AdditiveBlending,
  BackSide,
  Color,
  LinearFilter,
  LinearMipmapLinearFilter,
  LinearSRGBColorSpace,
  MathUtils,
  Mesh,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  type Group,
  type Texture,
} from "three";
import { EarthFallback } from "@/components/three/EarthFallback";
import { useControlledDpr } from "@/hooks/useControlledDpr";

// SphereGeometry places the prime meridian on +X. Centre 16° E toward +Z.
const AFRICA_YAW = -Math.PI / 2 - MathUtils.degToRad(16);
const MAX_FRAME_DELTA = 1 / 30;

function resolveEarthQuality(mobile: boolean, maxTextureSize: number) {
  const limited = mobile || maxTextureSize < 4096;
  return {
    limited,
    dprCap: maxTextureSize < 4096 ? 1 : mobile ? 1.25 : 1.75,
    earthSegments: limited ? 64 : 128,
    cloudSegments: limited ? 40 : 80,
    atmosphereSegments: limited ? 48 : 64,
  };
}

type EarthMaps = {
  color: Texture;
  bump: Texture | null;
  clouds: Texture | null;
};

function configureTexture(texture: Texture, colorSpace: Texture["colorSpace"], anisotropy: number) {
  texture.colorSpace = colorSpace;
  texture.anisotropy = anisotropy;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

function loadTexture(url: string) {
  return new Promise<Texture>((resolve, reject) => {
    new TextureLoader().load(
      url,
      (texture) => resolve(texture),
      undefined,
      () => reject(new Error(`Unable to load ${url}`)),
    );
  });
}

async function loadOptionalTexture(url: string) {
  try {
    return await loadTexture(url);
  } catch {
    return null;
  }
}

async function loadInitialColorTexture(limited: boolean) {
  try {
    return { texture: await loadTexture("/earth/earth-color-2k.jpg"), level: "2k" as const };
  } catch (error) {
    if (limited) throw error;
    return { texture: await loadTexture("/earth/earth-color-4k.jpg"), level: "4k" as const };
  }
}

function disposeMaps(maps: EarthMaps | null) {
  maps?.color.dispose();
  maps?.bump?.dispose();
  maps?.clouds?.dispose();
}

function releaseTexture(texture: Texture | null | undefined) {
  texture?.dispose();
}

const atmosphereVertex = `
varying vec3 vNormal;
void main() {
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const atmosphereFragment = `
varying vec3 vNormal;
void main() {
  float rim = pow(clamp(1.0 + normalize(vNormal).z * 2.5, 0.0, 1.0), 3.0);
  gl_FragColor = vec4(0.32, 0.64, 0.98, 0.44 * rim);
}
`;

const earthVertex = `
varying vec2 vUv;
varying vec3 vNormal;
void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const earthFragment = `
uniform sampler2D dayMap;
uniform sampler2D nightMap;
uniform sampler2D bumpMap;
uniform float hasNight;
uniform float hasBump;
uniform vec3 sunDirection;
varying vec2 vUv;
varying vec3 vNormal;

void main() {
  // SRGBColorSpace maps are already decoded to linear light by WebGL.
  vec3 day = texture2D(dayMap, vUv).rgb;
  vec3 night = hasNight > 0.5 ? texture2D(nightMap, vUv).rgb : day * 0.08;
  float bump = hasBump > 0.5 ? texture2D(bumpMap, vUv).r : 0.5;
  vec3 normal = normalize(vNormal);
  float intensity = dot(normal, normalize(sunDirection));
  float mixValue = smoothstep(-0.16, 0.26, intensity);
  vec3 lit = day * (0.22 + 0.92 * max(intensity, 0.0) + bump * 0.08);
  float haze = pow(clamp(1.0 - normal.z, 0.0, 1.0), 3.4);
  vec3 color = mix(night * 0.85, lit, mixValue);
  color += vec3(0.12, 0.36, 0.68) * haze * (0.24 + 0.76 * mixValue);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

function SceneLifecycle({
  onFail,
  onLost,
  onRestored,
}: {
  onFail: () => void;
  onLost: () => void;
  onRestored: () => void;
}) {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const context = gl.getContext();
    if (!(context instanceof WebGL2RenderingContext)) {
      const frame = requestAnimationFrame(() => onFail());
      return () => cancelAnimationFrame(frame);
    }

    const handleLost = (event: Event) => {
      event.preventDefault();
      onLost();
    };
    const handleRestored = () => {
      onRestored();
      invalidate();
    };

    canvas.addEventListener("webglcontextlost", handleLost);
    canvas.addEventListener("webglcontextrestored", handleRestored);
    if (context.isContextLost()) onLost();
    invalidate();

    return () => {
      canvas.removeEventListener("webglcontextlost", handleLost);
      canvas.removeEventListener("webglcontextrestored", handleRestored);
    };
  }, [gl, invalidate, onFail, onLost, onRestored]);

  return null;
}

function SceneDisposal() {
  const { gl, scene } = useThree();

  useEffect(() => {
    return () => {
      scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry?.dispose();
        const material = object.material;
        if (Array.isArray(material)) material.forEach((item) => item.dispose());
        else material?.dispose();
      });
      gl.dispose();
    };
  }, [gl, scene]);

  return null;
}

function ResumeSignal({ active }: { active: boolean }) {
  const { invalidate } = useThree();

  useEffect(() => {
    if (active) invalidate();
  }, [active, invalidate]);

  return null;
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  const frame = useRef<number | null>(null);
  useFrame(({ gl }) => {
    if (frame.current !== null) return;
    frame.current = requestAnimationFrame(() => {
      if (!gl.getContext().isContextLost() && gl.info.render.calls > 0) onReady();
      else frame.current = null;
    });
  });
  useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    },
    [],
  );

  return null;
}

function Atmosphere({ segments }: { segments: number }) {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: atmosphereVertex,
        fragmentShader: atmosphereFragment,
        blending: AdditiveBlending,
        side: BackSide,
        transparent: true,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => () => material.dispose(), [material]);

  return (
    <mesh scale={1.058}>
      <sphereGeometry args={[1, segments, segments]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Globe({
  progressRef,
  active,
  maps,
  nightMap,
  anisotropy,
  earthSegments,
  cloudSegments,
  atmosphereSegments,
}: {
  progressRef: MutableRefObject<number>;
  active: boolean;
  maps: EarthMaps;
  nightMap: Texture | null;
  anisotropy: number;
  earthSegments: number;
  cloudSegments: number;
  atmosphereSegments: number;
}) {
  const group = useRef<Group>(null);
  const clouds = useRef<Mesh>(null);
  const dragging = useRef(false);
  const dragYaw = useRef(0);
  const invalidate = useThree((state) => state.invalidate);
  const colorMap = useMemo(
    () => configureTexture(maps.color, SRGBColorSpace, anisotropy),
    [anisotropy, maps.color],
  );
  const bumpMap = useMemo(
    () => (maps.bump ? configureTexture(maps.bump, LinearSRGBColorSpace, anisotropy) : colorMap),
    [anisotropy, colorMap, maps.bump],
  );
  const cloudMap = useMemo(
    () => (maps.clouds ? configureTexture(maps.clouds, SRGBColorSpace, anisotropy) : null),
    [anisotropy, maps.clouds],
  );

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          dayMap: { value: colorMap },
          nightMap: { value: nightMap ?? colorMap },
          bumpMap: { value: bumpMap },
          hasNight: { value: nightMap ? 1 : 0 },
          hasBump: { value: maps.bump ? 1 : 0 },
          sunDirection: { value: new Vector3(-0.43, 0.31, 0.91) },
        },
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
      }),
    [bumpMap, colorMap, maps.bump, nightMap],
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    if (!active) return;
    const stopDragging = () => {
      dragging.current = false;
    };
    const redraw = () => invalidate();
    window.addEventListener("scroll", redraw, { passive: true });
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    return () => {
      dragging.current = false;
      window.removeEventListener("scroll", redraw);
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, [active, invalidate]);

  useFrame((state, delta) => {
    if (!group.current || !active) return;
    const progress = progressRef.current;
    const stageYaw = AFRICA_YAW + (progress - 0.65) * 0.29 + dragYaw.current;
    const stageTilt = 0.07 + progress * 0.08;
    const step = Math.min(Math.max(delta, 0), MAX_FRAME_DELTA);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, stageYaw, 2.2, step);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, stageTilt, 2.2, step);
    if (clouds.current) clouds.current.rotation.y += step * 0.009;
    const targetZ = 3.86 - progress * 0.35;
    state.camera.position.z = MathUtils.damp(state.camera.position.z, targetZ, 2.8, step);
    // Demand mode stops the render loop once the camera comes to rest.
    if (
      Math.abs(group.current.rotation.y - stageYaw) > 0.0005 ||
      Math.abs(state.camera.position.z - targetZ) > 0.0005
    )
      invalidate();
  });

  return (
    <group
      ref={group}
      rotation={[0.08, AFRICA_YAW, 0]}
      onPointerDown={() => {
        dragging.current = true;
      }}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
      onPointerMove={(event) => {
        if (!dragging.current) return;
        dragYaw.current += event.movementX * 0.004;
        invalidate();
      }}
    >
      <mesh>
        <sphereGeometry args={[1, earthSegments, earthSegments]} />
        <primitive object={material} attach="material" />
      </mesh>
      {cloudMap ? (
        <mesh ref={clouds} scale={1.006}>
          <sphereGeometry args={[1, cloudSegments, cloudSegments]} />
          <meshStandardMaterial
            map={cloudMap}
            transparent
            opacity={0.45}
            depthWrite={false}
            roughness={1}
            metalness={0}
          />
        </mesh>
      ) : null}
      <Atmosphere segments={atmosphereSegments} />
    </group>
  );
}

export default function EarthScene({
  progressRef,
  mobile,
  active,
  maxTextureSize,
  maxAnisotropy,
}: {
  progressRef: MutableRefObject<number>;
  mobile: boolean;
  active: boolean;
  maxTextureSize: number;
  maxAnisotropy: number;
}) {
  const [maps, setMaps] = useState<EarthMaps | null>(null);
  const [nightMap, setNightMap] = useState<Texture | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);
  const [restoreId, setRestoreId] = useState(0);
  const mapsRef = useRef<EarthMaps | null>(null);
  const nightRef = useRef<Texture | null>(null);
  const retiringRef = useRef<Texture[]>([]);
  const [colorLevel, setColorLevel] = useState<"2k" | "4k">("2k");
  const mapsReady = Boolean(maps);
  const quality = resolveEarthQuality(mobile, maxTextureSize);
  const useTwoK = quality.limited;
  const dpr = useControlledDpr(quality.dprCap);
  const anisotropy = Math.max(1, Math.min(8, maxAnisotropy));
  const handleFail = useCallback(() => setFailed(true), []);
  const handleReady = useCallback(() => setReady(true), []);
  const handleLost = useCallback(() => {
    setLost(true);
    setReady(false);
  }, []);
  const handleRestored = useCallback(() => {
    setLost(false);
    setReady(false);
    setRestoreId((value) => value + 1);
  }, []);

  const commitMaps = useCallback((next: EarthMaps | null) => {
    mapsRef.current = next;
    setMaps(next);
  }, []);

  useEffect(() => {
    return () => {
      disposeMaps(mapsRef.current);
      releaseTexture(nightRef.current);
      retiringRef.current.forEach((texture) => texture.dispose());
      mapsRef.current = null;
      nightRef.current = null;
      retiringRef.current = [];
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    void (async () => {
      try {
        const loaded = await loadInitialColorTexture(
          maxTextureSize < 4096 || window.matchMedia("(max-width: 768px)").matches,
        );
        if (cancelled) {
          loaded.texture.dispose();
          return;
        }

        setColorLevel(loaded.level);
        commitMaps({
          color: configureTexture(loaded.texture, SRGBColorSpace, anisotropy),
          bump: null,
          clouds: null,
        });
      } catch {
        if (!cancelled) handleFail();
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [anisotropy, commitMaps, handleFail, maxTextureSize]);

  useEffect(() => {
    if (!mapsReady || useTwoK) return;
    let cancelled = false;

    void Promise.all([
      loadOptionalTexture("/earth/earth-bump.jpg"),
      loadOptionalTexture("/earth/earth-clouds.png"),
    ]).then(([bump, clouds]) => {
      if (cancelled) {
        releaseTexture(bump);
        releaseTexture(clouds);
        return;
      }

      setMaps((current) => {
        if (!current) {
          releaseTexture(bump);
          releaseTexture(clouds);
          return current;
        }

        releaseTexture(current.bump);
        releaseTexture(current.clouds);
        const next = {
          ...current,
          bump: bump ? configureTexture(bump, LinearSRGBColorSpace, anisotropy) : null,
          clouds: clouds ? configureTexture(clouds, SRGBColorSpace, anisotropy) : null,
        };
        mapsRef.current = next;
        return next;
      });
    });

    return () => {
      cancelled = true;
    };
  }, [anisotropy, mapsReady, useTwoK]);

  useEffect(() => {
    if (!mapsReady || useTwoK) return;
    let cancelled = false;
    const loader = new TextureLoader();
    loader.load(
      "/earth/earth-night.jpg",
      (texture) => {
        if (cancelled) {
          texture.dispose();
          return;
        }
        const next = configureTexture(texture, SRGBColorSpace, anisotropy);
        releaseTexture(nightRef.current);
        nightRef.current = next;
        setNightMap(next);
      },
      undefined,
      () => {
        if (!cancelled) setNightMap(null);
      },
    );
    return () => {
      cancelled = true;
    };
  }, [anisotropy, mapsReady, useTwoK]);

  useEffect(() => {
    if (!ready || !active || useTwoK || colorLevel === "4k") return;
    let cancelled = false;

    void loadTexture("/earth/earth-color-4k.jpg")
      .then((texture) => {
        if (cancelled) {
          texture.dispose();
          return;
        }

        const nextColor = configureTexture(texture, SRGBColorSpace, anisotropy);
        setMaps((current) => {
          if (!current) {
            nextColor.dispose();
            return current;
          }

          const previous = current.color;
          const next = { ...current, color: nextColor };
          mapsRef.current = next;
          retiringRef.current.push(previous);
          requestAnimationFrame(() => {
            retiringRef.current = retiringRef.current.filter((item) => item !== previous);
            previous.dispose();
          });
          return next;
        });
        setColorLevel("4k");
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, [active, anisotropy, colorLevel, ready, useTwoK]);

  if (failed || !maps) return <EarthFallback />;

  const showScene = ready && !lost;
  const loadState = colorLevel === "4k" || useTwoK ? "complete" : "preview";
  const rendering = showScene && active && !lost;

  return (
    <div
      className="relative h-full w-full"
      data-earth={showScene ? "webgl" : "fallback"}
      data-earth-load={showScene ? loadState : "pending"}
      data-earth-render={rendering ? "active" : "paused"}
      data-earth-dpr={dpr}
      data-earth-segments={quality.earthSegments}
    >
      {!showScene ? <EarthFallback /> : null}
      <div
        className={showScene ? "h-full w-full" : "pointer-events-none absolute inset-0 opacity-0"}
      >
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 3.55], fov: 36 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: useTwoK ? "low-power" : "default",
            failIfMajorPerformanceCaveat: false,
          }}
          frameloop={lost || !active ? "never" : "demand"}
          onCreated={({ gl }) => {
            gl.setClearColor(new Color("#072954"), 0);
          }}
        >
          <SceneLifecycle onFail={handleFail} onLost={handleLost} onRestored={handleRestored} />
          <SceneDisposal />
          <ResumeSignal active={active && !lost} />
          <ambientLight intensity={0.22} />
          <directionalLight position={[-2.2, 1.6, 4.6]} intensity={2.5} />
          <Globe
            progressRef={progressRef}
            active={active}
            maps={maps}
            nightMap={nightMap}
            anisotropy={anisotropy}
            earthSegments={quality.earthSegments}
            cloudSegments={quality.cloudSegments}
            atmosphereSegments={quality.atmosphereSegments}
          />
          <ReadySignal key={restoreId} onReady={handleReady} />
        </Canvas>
      </div>
    </div>
  );
}
