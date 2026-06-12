"use client";

import React, { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Dumbbell() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    // Continuous slow rotation
    groupRef.current.rotation.y += 0.003;
    groupRef.current.rotation.z += 0.0015;

    // Cursor tracking parallax (20% speed)
    const targetX = (state.pointer.x * Math.PI) / 6;
    const targetY = (state.pointer.y * Math.PI) / 6;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.05);
  });

  return (
    <group ref={groupRef} rotation={[0.4, 0.3, 0.5]}>
      {/* Central Handle */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.07, 0.07, 1.6, 32]} />
        <meshStandardMaterial metalness={1.0} roughness={0.15} color="#d1d5db" />
      </mesh>

      {/* Left Weight Pack */}
      <group position={[0, 0.8, 0]}>
        {/* Weight Plate 1 */}
        <mesh castShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.12, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.1} color="#1f2937" />
        </mesh>
        {/* Weight Plate 2 */}
        <mesh castShadow position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.1, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.1} color="#111827" />
        </mesh>
        {/* Connector Collar */}
        <mesh castShadow position={[0, 0.23, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 16]} />
          <meshStandardMaterial metalness={1.0} roughness={0.2} color="#e5e7eb" />
        </mesh>
      </group>

      {/* Right Weight Pack */}
      <group position={[0, -0.8, 0]}>
        {/* Weight Plate 1 */}
        <mesh castShadow position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.45, 0.45, 0.12, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.1} color="#1f2937" />
        </mesh>
        {/* Weight Plate 2 */}
        <mesh castShadow position={[0, -0.16, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.1, 32]} />
          <meshStandardMaterial metalness={0.9} roughness={0.1} color="#111827" />
        </mesh>
        {/* Connector Collar */}
        <mesh castShadow position={[0, -0.23, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 16]} />
          <meshStandardMaterial metalness={1.0} roughness={0.2} color="#e5e7eb" />
        </mesh>
      </group>
    </group>
  );
}

function OrbitingLights() {
  const lightRef1 = useRef<THREE.PointLight>(null);
  const lightRef2 = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.8;
    
    if (lightRef1.current) {
      lightRef1.current.position.x = Math.sin(t) * 2.5;
      lightRef1.current.position.z = Math.cos(t) * 2.5;
      lightRef1.current.position.y = Math.sin(t * 0.5) * 1.5;
    }
    
    if (lightRef2.current) {
      lightRef2.current.position.x = Math.sin(t + Math.PI) * 2.5;
      lightRef2.current.position.z = Math.cos(t + Math.PI) * 2.5;
      lightRef2.current.position.y = Math.cos(t * 0.5) * 1.5;
    }
  });

  return (
    <>
      <pointLight ref={lightRef1} color="#E8000E" intensity={15} distance={8} decay={1.5} />
      <pointLight ref={lightRef2} color="#FF4444" intensity={8} distance={8} decay={1.5} />
    </>
  );
}

function Particles({ count = 200 }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sp = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 6; // X
      pos[i * 3 + 1] = Math.random() * 6 - 3; // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6; // Z
      sp[i] = 0.005 + Math.random() * 0.01; // Vertical drift speed
    }
    return [pos, sp];
  }, [count]);

  useFrame(() => {
    if (!pointsRef.current) return;
    const array = pointsRef.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      array[i * 3 + 1] += speeds[i]; // Increment Y coordinate
      // Reset if it drifts off the top of the viewport area
      if (array[i * 3 + 1] > 3) {
        array[i * 3 + 1] = -3;
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ffffff"
        transparent
        opacity={0.4}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 60 }}
        gl={{ antialias: true }}
      >
        {/* Soft background lighting */}
        <ambientLight intensity={0.15} />
        
        {/* Highlights */}
        <directionalLight position={[3, 3, 3]} intensity={1.5} />
        <directionalLight position={[-3, -3, -3]} intensity={0.5} color="#E8000E" />
        
        {/* Red Fog */}
        <color attach="background" args={["#080808"]} />
        <fogExp2 attach="fog" args={["#0c0405", 0.16]} />

        <Dumbbell />
        <OrbitingLights />
        <Particles count={200} />
      </Canvas>
    </div>
  );
}
