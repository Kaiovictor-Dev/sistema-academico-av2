"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";

// pilha de "fichas", parecida com uma lista de registros
function Pilha() {
  const grupo = useRef();

  useFrame((state) => {
    // gira sozinha e acompanha o mouse
    const mouse = state.pointer;
    grupo.current.rotation.y = -0.7 + mouse.x * 0.5 + state.clock.elapsedTime * 0.12;
    grupo.current.rotation.x = 0.45 - mouse.y * 0.25;
  });

  const fichas = [];
  for (let i = 0; i < 11; i++) {
    fichas.push(
      <mesh key={i} position={[0, (i - 5.5) * 0.34, 0]} rotation={[0, i * 0.11, 0]}>
        <boxGeometry args={[3.2, 0.06, 2.1]} />
        <meshStandardMaterial color={i === 7 ? "#2b3cff" : "#f7f5ef"} roughness={0.9} />
        <Edges color="#121212" />
      </mesh>
    );
  }

  return <group ref={grupo}>{fichas}</group>;
}

export default function Cena3D() {
  return (
    <Canvas camera={{ position: [0, 1.2, 8], fov: 38 }} gl={{ alpha: true }}>
      <ambientLight intensity={1.6} />
      <directionalLight position={[4, 6, 5]} intensity={1.2} />
      <Pilha />
    </Canvas>
  );
}
