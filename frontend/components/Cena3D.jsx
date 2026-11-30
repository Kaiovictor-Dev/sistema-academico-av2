"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";

const FICHAS = 11;
const cores = { ficha: "#f7f5ef", linha: "#121212", destaque: "#2b3cff" };

// Pilha de fichas de registro em leque, remete aos arrays de objetos da API
function Pilha() {
  const grupo = useRef();
  useFrame((state) => {
    const { x, y } = state.pointer;
    grupo.current.rotation.y = THREE.MathUtils.lerp(
      grupo.current.rotation.y,
      -0.7 + x * 0.5 + state.clock.elapsedTime * 0.12,
      0.06
    );
    grupo.current.rotation.x = THREE.MathUtils.lerp(grupo.current.rotation.x, 0.45 - y * 0.25, 0.06);
  });

  return (
    <group ref={grupo}>
      {Array.from({ length: FICHAS }).map((_, i) => (
        <mesh key={i} position={[0, (i - FICHAS / 2) * 0.34, 0]} rotation={[0, i * 0.11, 0]}>
          <boxGeometry args={[3.2, 0.06, 2.1]} />
          <meshStandardMaterial color={i === 7 ? cores.destaque : cores.ficha} roughness={0.9} />
          <Edges color={cores.linha} threshold={15} />
        </mesh>
      ))}
    </group>
  );
}

export default function Cena3D() {
  return (
    <Canvas camera={{ position: [0, 1.2, 8], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.6} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <Pilha />
    </Canvas>
  );
}
