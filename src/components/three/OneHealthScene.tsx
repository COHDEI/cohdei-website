"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, Mesh } from "three";

function OrganicForm({
  color,
  position,
  scale,
  active,
}: {
  color: string;
  position: [number, number, number];
  scale: number;
  active: boolean;
}) {
  const mesh = useRef<Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = state.clock.elapsedTime;
    mesh.current.rotation.y = t * 0.35;
    mesh.current.rotation.x = Math.sin(t * 0.55) * 0.18;
    mesh.current.position.y = position[1] + Math.sin(t * 0.9 + position[0]) * 0.12;
  });

  return (
    <mesh ref={mesh} position={position} scale={active ? scale * 1.16 : scale}>
      <icosahedronGeometry args={[1, 4]} />
      <meshStandardMaterial color={color} roughness={0.38} metalness={0.08} />
    </mesh>
  );
}

function Scene({ stage }: { stage: number }) {
  const group = useRef<Group>(null);
  const positions = useMemo(
    () =>
      [
        [-1.15, -0.15, 0],
        [1.15, -0.15, 0],
        [0, 1.05, -0.2],
      ] as Array<[number, number, number]>,
    [],
  );

  useFrame((state) => {
    if (!group.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.28;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.18) * 0.08;
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 3]} intensity={1.15} />
      <OrganicForm color="#1255D9" position={positions[0]!} scale={1.15} active={stage === 1} />
      <OrganicForm color="#2878FF" position={positions[1]!} scale={1.15} active={stage === 2} />
      <OrganicForm color="#72C4FA" position={positions[2]!} scale={1.05} active={stage === 3} />
      <mesh>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial color="#F2AB47" roughness={0.4} />
      </mesh>
    </group>
  );
}

export default function OneHealthScene({ stage }: { stage: number }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.2, 5.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      frameloop="always"
    >
      <Scene stage={stage} />
    </Canvas>
  );
}
