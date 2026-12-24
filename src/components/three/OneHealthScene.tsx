"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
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
    const t = state.clock.elapsedTime;
    mesh.current.rotation.y = t * 0.12;
    mesh.current.rotation.x = Math.sin(t * 0.2) * 0.08;
  });

  return (
    <mesh ref={mesh} position={position} scale={active ? scale * 1.08 : scale}>
      <icosahedronGeometry args={[1, 4]} />
      <meshStandardMaterial color={color} roughness={0.38} metalness={0.08} />
    </mesh>
  );
}

function Scene({ stage }: { stage: number }) {
  const group = useRef<Group>(null);
  const humanPosition: [number, number, number] = [-1.15, -0.15, 0];
  const animalPosition: [number, number, number] = [1.15, -0.15, 0];
  const environmentPosition: [number, number, number] = [0, 1.05, -0.2];

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y += 0.0015;
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 3]} intensity={1.15} />
      <OrganicForm
        color="#1255D9"
        position={humanPosition}
        scale={1.15}
        active={stage === 1}
      />
      <OrganicForm
        color="#2878FF"
        position={animalPosition}
        scale={1.15}
        active={stage === 2}
      />
      <OrganicForm
        color="#72C4FA"
        position={environmentPosition}
        scale={1.05}
        active={stage === 3}
      />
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
