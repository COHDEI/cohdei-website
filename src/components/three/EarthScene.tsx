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

const AFRICA_YAW = -0.42;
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

async function loadInitialColorTexture() {
  try {
    return { texture: await loadTexture("/earth/earth-color-2k.jpg"), level: "2k" as const };
  } catch {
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
  float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
  gl_FragColor = vec4(0.42, 0.74, 1.0, 1.0) * intensity;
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

vec3 sRGBToLinear(vec3 colour) {
  return mix(colour / 12.92, pow((colour + 0.055) / 1.055, vec3(2.4)), step(0.04045, colour));
}

void main() {
  vec3 day = sRGBToLinear(texture2D(dayMap, vUv).rgb);
  vec3 night = hasNight > 0.5 ? sRGBToLinear(texture2D(nightMap, vUv).rgb) : day * 0.08;
  float bump = hasBump > 0.5 ? texture2D(bumpMap, vUv).r : 0.5;
  float intensity = dot(normalize(vNormal), normalize(sunDirection));
  float mixValue = smoothstep(-0.18, 0.28, intensity);
  vec3 lit = day * (0.28 + 0.72 * max(intensity, 0.0) + bump * 0.08);
  vec3 color = mix(night * 1.35, lit, mixValue);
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

    if (context.isContextLost()) {
      const frame = requestAnimationFrame(() => onLost());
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
  const { invalidate } = useThree();
  const framed = useRef(false);

  useFrame(() => {
    framed.current = true;
  });

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useEffect(() => {
    let frame = 0;
    let cancelled = false;

    const waitForFrame = () => {
      if (cancelled) return;
      if (framed.current) {
        onReady();
        return;
      }
      frame = requestAnimationFrame(waitForFrame);
    };

    frame = requestAnimationFrame(waitForFrame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [onReady]);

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
    <mesh scale={1.12}>
      <sphereGeometry args={[1, segments, segments]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Globe({
  progressRef,
  reduced,
  active,
  maps,
  nightMap,
  anisotropy,
  earthSegments,
  cloudSegments,
  atmosphereSegments,
}: {
  progressRef: MutableRefObject<number>;
  reduced: boolean;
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
          sunDirection: { value: new Vector3(0.72, 0.28, 0.64) },
        },
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
      }),
    [bumpMap, colorMap, maps.bump, nightMap],
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const stopDragging = () => {
      dragging.current = false;
    };
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    return () => {
      window.removeEventListener("pointerup", stopDragging);
      window.removeEventListener("pointercancel", stopDragging);
    };
  }, []);

  useFrame((state, delta) => {
    if (!group.current || !active) return;
    const progress = progressRef.current;
    const stageYaw = AFRICA_YAW + progress * 0.55 + dragYaw.current;
    const stageTilt = 0.08 + Math.sin(progress * Math.PI) * 0.08;
    if (reduced) {
      group.current.rotation.y = stageYaw;
      group.current.rotation.x = stageTilt;
      return;
    }
    const step = Math.min(Math.max(delta, 0), MAX_FRAME_DELTA);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, stageYaw, 2.2, step);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, stageTilt, 2.2, step);
    if (!dragging.current) group.current.rotation.y += step * 0.028;
    if (clouds.current) clouds.current.rotation.y += step * 0.046;
    const targetZ = 3.55 - Math.sin(progress * Math.PI) * 0.7;
    const targetX = (progress - 0.5) * 0.18;
    state.camera.position.z = MathUtils.damp(state.camera.position.z, targetZ, 1.6, step);
    state.camera.position.x = MathUtils.damp(state.camera.position.x, targetX, 1, step);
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
      }}
    >
      <mesh>
        <sphereGeometry args={[1, earthSegments, earthSegments]} />
        <primitive object={material} attach="material" />
      </mesh>
      {cloudMap ? (
        <mesh ref={clouds} scale={1.018}>
          <sphereGeometry args={[1, cloudSegments, cloudSegments]} />
          <meshStandardMaterial
            map={cloudMap}
            transparent
            opacity={0.62}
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
  reduced,
  mobile,
  active,
  maxTextureSize,
  maxAnisotropy,
}: {
  progressRef: MutableRefObject<number>;
  reduced: boolean;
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
        const loaded = await loadInitialColorTexture();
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
  }, [anisotropy, commitMaps, handleFail]);

  useEffect(() => {
    if (!mapsReady) return;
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
  }, [anisotropy, mapsReady]);

  useEffect(() => {
    if (!mapsReady) return;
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
  }, [anisotropy, mapsReady]);

  useEffect(() => {
    if (!ready || useTwoK || colorLevel === "4k") return;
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
  }, [anisotropy, colorLevel, ready, useTwoK]);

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
            powerPreference: "high-performance",
            failIfMajorPerformanceCaveat: false,
          }}
          frameloop={lost || !active ? "never" : reduced ? "demand" : "always"}
          onCreated={({ gl }) => {
            gl.setClearColor(new Color("#04152D"), 0);
          }}
        >
          <SceneLifecycle onFail={handleFail} onLost={handleLost} onRestored={handleRestored} />
          <SceneDisposal />
          <ResumeSignal active={active && !lost} />
          <ambientLight intensity={0.22} />
          <directionalLight position={[4.5, 1.6, 3.2]} intensity={1.2} />
          <Globe
            progressRef={progressRef}
            reduced={reduced}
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
