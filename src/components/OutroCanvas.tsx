"use client";

import React, { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function RotatingDumbbell() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Slow continuous rotation
    meshRef.current.rotation.y = t * 0.15;
    meshRef.current.rotation.x = Math.sin(t * 0.2) * 0.3;
    
    // Gentle floating translation
    meshRef.current.position.y = Math.sin(t * 0.8) * 0.12;
  });

  return (
    <group ref={meshRef}>
      {/* Central Handle */}
      <mesh castShadow>
        <cylinderGeometry args={[0.1, 0.1, 2.2, 32]} />
        <meshStandardMaterial metalness={1.0} roughness={0.15} color="#d1d5db" />
      </mesh>

      {/* Left Plates */}
      <group position={[0, 1.1, 0]}>
        <mesh castShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.18, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.15} color="#1f2937" />
        </mesh>
        <mesh castShadow position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.14, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.15} color="#111827" />
        </mesh>
        <mesh castShadow position={[0, 0.32, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
          <meshStandardMaterial metalness={1.0} roughness={0.2} color="#e5e7eb" />
        </mesh>
      </group>

      {/* Right Plates */}
      <group position={[0, -1.1, 0]}>
        <mesh castShadow position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.65, 0.65, 0.18, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.15} color="#1f2937" />
        </mesh>
        <mesh castShadow position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.55, 0.55, 0.14, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.15} color="#111827" />
        </mesh>
        <mesh castShadow position={[0, -0.32, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
          <meshStandardMaterial metalness={1.0} roughness={0.2} color="#e5e7eb" />
        </mesh>
      </group>
    </group>
  );
}

function OrbitingFragments() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.1;
    groupRef.current.rotation.x = t * 0.05;
  });

  return (
    <group ref={groupRef}>
      {/* Fragment 1 (Red Cone) */}
      <mesh position={[2.5, 1.2, -1.5]}>
        <coneGeometry args={[0.18, 0.35, 4]} />
        <meshStandardMaterial color="#E8000E" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Fragment 2 (Lighter Red Box) */}
      <mesh position={[-2.8, -0.8, 1.8]} rotation={[0.4, 0.5, 0.1]}>
        <boxGeometry args={[0.22, 0.22, 0.22]} />
        <meshStandardMaterial color="#FF4444" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Fragment 3 (Gold Diamond) */}
      <mesh position={[1.5, -1.8, -2.5]}>
        <octahedronGeometry args={[0.2]} />
        <meshStandardMaterial color="#C9A84C" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Fragment 4 (Grey Box) */}
      <mesh position={[-1.8, 2.0, -1.2]}>
        <boxGeometry args={[0.15, 0.15, 0.15]} />
        <meshStandardMaterial color="#71717a" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function GodRays() {
  const raysRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!raysRef.current) return;
    const t = clock.getElapsedTime();
    raysRef.current.children.forEach((child, i) => {
      // Sync scaling and dynamic color pulse
      child.scale.x = 1 + Math.sin(t * 1.8 + i) * 0.08;
      const mat = (child as THREE.Mesh).material as THREE.MeshBasicMaterial;
      mat.opacity = 0.04 + Math.sin(t * 1.2 + i) * 0.02;
    });
  });

  return (
    <group ref={raysRef}>
      {Array.from({ length: 5 }).map((_, i) => {
        const xOffset = (i - 2) * 1.4;
        const tilt = (i - 2) * 0.05;
        return (
          <mesh key={i} position={[xOffset, 0, -2.5]} rotation={[0, 0, tilt]}>
            <cylinderGeometry args={[0.02, 0.7, 8, 16]} />
            <meshBasicMaterial
              color="#E8000E"
              transparent
              opacity={0.06}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function SmokeParticles({ count = 100 }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8; // X
      pos[i * 3 + 1] = Math.random() * 6 - 3; // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6; // Z
      sp[i] = 0.003 + Math.random() * 0.006; // Slow smoke rise
    }
    return [pos, sp];
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const array = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      array[i * 3 + 1] += speeds[i];
      if (array[i * 3 + 1] > 3) {
        array[i * 3 + 1] = -3;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        color="#8c92ac"
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function OutroCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 3.6], fov: 60 }} gl={{ antialias: true }}>
        <ambientLight intensity={0.15} />
        <directionalLight position={[0, 4, 3]} intensity={2.0} />
        <directionalLight position={[-4, -2, -3]} intensity={0.5} color="#E8000E" />

        <color attach="background" args={["#040404"]} />
        <fogExp2 attach="fog" args={["#040404", 0.14]} />

        <RotatingDumbbell />
        <OrbitingFragments />
        <GodRays />
        <SmokeParticles count={120} />
      </Canvas>
    </div>
  );
}
