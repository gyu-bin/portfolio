"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from "three";

function Icosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });

  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += (mouse.current.y * 0.3 - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (mouse.current.x * 0.3 - meshRef.current.rotation.y) * 0.05 + 0.003;
    if (wireRef.current) {
      wireRef.current.rotation.copy(meshRef.current.rotation);
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#7c6fff" transparent opacity={0.15} />
      </mesh>
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.85, 1]} />
        <meshBasicMaterial color="#7c6fff" wireframe />
      </mesh>
      <pointLight position={[3, 3, 3]} intensity={2} color="#7c6fff" />
      <pointLight position={[-3, -2, 2]} intensity={1.5} color="#00c896" />
      <ambientLight intensity={0.2} />
    </group>
  );
}

export function HeroCanvas() {
  const [enabled] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(pointer: coarse)").matches;
  });

  if (!enabled) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <div
          className="h-48 w-48 animate-spin rounded-full border border-[#7c6fff]/40"
          style={{ animationDuration: "12s" }}
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
        <Icosahedron />
      </Canvas>
    </div>
  );
}
