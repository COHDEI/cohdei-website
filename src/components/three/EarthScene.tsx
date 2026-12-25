"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import {
  AdditiveBlending,
  BackSide,
  Color,
  LinearSRGBColorSpace,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  type Group,
  type Mesh,
  type Texture,
} from "three";
import { EarthFallback } from "@/components/three/EarthFallback";

const AFRICA_YAW = -0.42;

function prepareTexture(source: Texture, colorSpace: Texture["colorSpace"]) {
  const texture = source.clone();
  texture.colorSpace = colorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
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
uniform vec3 sunDirection;
varying vec2 vUv;
varying vec3 vNormal;
void main() {
  vec3 day = texture2D(dayMap, vUv).rgb;
  vec3 night = hasNight > 0.5 ? texture2D(nightMap, vUv).rgb : day * 0.08;
  float bump = texture2D(bumpMap, vUv).r;
  float intensity = dot(normalize(vNormal), normalize(sunDirection));
  float mixValue = smoothstep(-0.18, 0.28, intensity);
  vec3 lit = day * (0.28 + 0.72 * max(intensity, 0.0) + bump * 0.08);
  vec3 color = mix(night * 1.35, lit, mixValue);
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}
`;

function Atmosphere() {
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
      <sphereGeometry args={[1, 64, 64]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function Globe({
  progressRef,
  reduced,
  mobile,
  nightMap,
  onReady,
}: {
  progressRef: MutableRefObject<number>;
  reduced: boolean;
  mobile: boolean;
  nightMap: Texture | null;
  onReady: () => void;
}) {
  const group = useRef<Group>(null);
  const clouds = useRef<Mesh>(null);
  const dragging = useRef(false);
  const dragYaw = useRef(0);
  const reported = useRef(false);
  const loadedColor = useLoader(
    TextureLoader,
    mobile ? "/earth/earth-color-2k.jpg" : "/earth/earth-color-4k.jpg",
  );
  const loadedBump = useLoader(TextureLoader, "/earth/earth-bump.jpg");
  const loadedClouds = useLoader(TextureLoader, "/earth/earth-clouds.png");
  const colorMap = useMemo(() => prepareTexture(loadedColor, SRGBColorSpace), [loadedColor]);
  const bumpMap = useMemo(() => prepareTexture(loadedBump, LinearSRGBColorSpace), [loadedBump]);
  const cloudMap = useMemo(() => prepareTexture(loadedClouds, SRGBColorSpace), [loadedClouds]);
  const { gl } = useThree();

  useEffect(
    () => () => {
      colorMap.dispose();
      bumpMap.dispose();
      cloudMap.dispose();
    },
    [bumpMap, cloudMap, colorMap],
  );

  const material = useMemo(
    () =>
      new ShaderMaterial({
        uniforms: {
          dayMap: { value: colorMap },
          nightMap: { value: nightMap ?? colorMap },
          bumpMap: { value: bumpMap },
          hasNight: { value: nightMap ? 1 : 0 },
          sunDirection: { value: new Vector3(0.72, 0.28, 0.64) },
        },
        vertexShader: earthVertex,
        fragmentShader: earthFragment,
      }),
    [bumpMap, colorMap, nightMap],
  );

  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const canvas = gl.domElement;
    const onLost = (event: Event) => {
      event.preventDefault();
    };
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [gl]);

  useFrame((state, delta) => {
    if (!reported.current) {
      reported.current = true;
      onReady();
    }
    if (!group.current) return;
    const progress = progressRef.current;
    const stageYaw = AFRICA_YAW + progress * 0.55 + dragYaw.current;
    const stageTilt = 0.08 + Math.sin(progress * Math.PI) * 0.08;
    if (reduced) {
      group.current.rotation.y = stageYaw;
      group.current.rotation.x = stageTilt;
      return;
    }
    group.current.rotation.y += (stageYaw - group.current.rotation.y) * Math.min(1, delta * 2.2);
    group.current.rotation.x += (stageTilt - group.current.rotation.x) * Math.min(1, delta * 2.2);
    if (!dragging.current) group.current.rotation.y += delta * 0.028;
    if (clouds.current) clouds.current.rotation.y += delta * 0.046;
    const targetZ = 3.55 - Math.sin(progress * Math.PI) * 0.7;
    state.camera.position.z += (targetZ - state.camera.position.z) * Math.min(1, delta * 1.6);
    state.camera.position.x +=
      ((progress - 0.5) * 0.18 - state.camera.position.x) * Math.min(1, delta);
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
        <sphereGeometry args={[1, mobile ? 48 : 96, mobile ? 48 : 96]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh ref={clouds} scale={1.018}>
        <sphereGeometry args={[1, mobile ? 32 : 64, mobile ? 32 : 64]} />
        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.72}
          depthWrite={false}
          alphaTest={0.08}
        />
      </mesh>
      <Atmosphere />
    </group>
  );
}

export default function EarthScene({
  progressRef,
  reduced,
  mobile,
  active,
}: {
  progressRef: MutableRefObject<number>;
  reduced: boolean;
  mobile: boolean;
  active: boolean;
}) {
  const [nightMap, setNightMap] = useState<Texture | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const loader = new TextureLoader();
    loader.load(
      "/earth/earth-night.jpg",
      (texture) => {
        texture.colorSpace = SRGBColorSpace;
        setNightMap(texture);
      },
      undefined,
      () => setNightMap(null),
    );
  }, []);

  if (failed) return <EarthFallback />;

  return (
    <div className="relative h-full w-full" data-earth={ready ? "webgl" : "fallback"}>
      {!ready ? <EarthFallback /> : null}
      <div className={ready ? "h-full w-full" : "pointer-events-none absolute inset-0 opacity-0"}>
        <Canvas
          dpr={mobile ? [1, 1.25] : [1, 1.6]}
          camera={{ position: [0, 0, 3.55], fov: 36 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          frameloop={reduced || !active ? "demand" : "always"}
          onCreated={({ gl }) => {
            gl.setClearColor(new Color("#04152D"), 0);
            gl.domElement.addEventListener("webglcontextlost", () => setFailed(true));
          }}
        >
          <ambientLight intensity={0.22} />
          <directionalLight position={[4.5, 1.6, 3.2]} intensity={1.2} />
          <Suspense fallback={null}>
            <Globe
              progressRef={progressRef}
              reduced={reduced}
              mobile={mobile}
              nightMap={nightMap}
              onReady={() => setReady(true)}
            />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}
