"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface Zone {
  id: string;
  name: string;
  emoji: string;
  color: string;
  position: [number, number, number];
  size: [number, number, number];
}

interface GymTourCanvasProps {
  scrollProgress: any;
  zones: Zone[];
  activeZoneId: string | null;
  onZoneClick: (zoneId: string) => void;
}

function CameraController({ progress }: { progress: any }) {
  useFrame((state) => {
    // Dolly camera forward as user scrolls: from Z=7 down to Z=2
    const zVal = 7 - progress.get() * 4.5;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, zVal, 0.08);
    
    // Tilt camera slightly to look down at the floor plan
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2.2, 0.08);
    state.camera.lookAt(0, -0.5, 0);
  });
  return null;
}

function GymZone({
  zone,
  isSelected,
  onClick,
}: {
  zone: Zone;
  isSelected: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    // Add a gentle floating animation
    const time = state.clock.getElapsedTime();
    meshRef.current.position.y = zone.position[1] + Math.sin(time + zone.position[0]) * 0.05;
  });

  return (
    <group>
      {/* Clickable Area & Glow Box */}
      <mesh
        ref={meshRef}
        position={zone.position}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <boxGeometry args={zone.size} />
        <meshStandardMaterial
          color={zone.color}
          transparent
          opacity={isSelected ? 0.45 : 0.2}
          wireframe={!isSelected}
        />
        {/* Wireframe box border */}
        <lineSegments>
          <edgesGeometry attach="geometry" args={[new THREE.BoxGeometry(...zone.size)]} />
          <lineBasicMaterial attach="material" color={zone.color} linewidth={2} />
        </lineSegments>
      </mesh>

      {/* Floating Html Label */}
      <Html
        position={[zone.position[0], zone.position[1] + zone.size[1] / 2 + 0.35, zone.position[2]]}
        center
        distanceFactor={6}
        className="pointer-events-none select-none"
      >
        <button
          onClick={onClick}
          className={`px-3 py-1.5 rounded-full border text-[10px] md:text-xs font-body tracking-wider font-bold shadow-lg transition-all duration-300 pointer-events-auto cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
            isSelected
              ? "bg-primary border-primary text-white scale-110 shadow-primary/40"
              : "bg-black/85 border-white/20 text-white/80 hover:border-white hover:text-white"
          }`}
        >
          <span>{zone.emoji}</span>
          <span>{zone.name}</span>
          <span className="opacity-40 text-[9px]">Explore</span>
        </button>
      </Html>
    </group>
  );
}

export default function GymTourCanvas({
  scrollProgress,
  zones,
  activeZoneId,
  onZoneClick,
}: GymTourCanvasProps) {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 2.5, 7], fov: 50 }} gl={{ antialias: true }}>
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} />
        
        {/* Gym Floor Plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} receiveShadow>
          <planeGeometry args={[10, 8]} />
          <meshStandardMaterial color="#111111" roughness={0.7} metalness={0.1} />
        </mesh>

        {/* Floor Border grid lines */}
        <gridHelper args={[10, 10, "#E8000E", "#222222"]} position={[0, -0.59, 0]} />

        {/* Outer Boundary Wall outlines */}
        <mesh position={[0, -0.2, -4]}>
          <boxGeometry args={[10, 0.8, 0.1]} />
          <meshStandardMaterial color="#222222" transparent opacity={0.3} />
        </mesh>
        <mesh position={[0, -0.2, 4]}>
          <boxGeometry args={[10, 0.8, 0.1]} />
          <meshStandardMaterial color="#222222" transparent opacity={0.3} />
        </mesh>
        <mesh position={[-5, -0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[8, 0.8, 0.1]} />
          <meshStandardMaterial color="#222222" transparent opacity={0.3} />
        </mesh>
        <mesh position={[5, -0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[8, 0.8, 0.1]} />
          <meshStandardMaterial color="#222222" transparent opacity={0.3} />
        </mesh>

        {/* Render Zones */}
        {zones.map((zone) => (
          <GymZone
            key={zone.id}
            zone={zone}
            isSelected={activeZoneId === zone.id}
            onClick={() => onZoneClick(zone.id)}
          />
        ))}

        {/* Dolly Camera Sync */}
        <CameraController progress={scrollProgress} />
      </Canvas>
    </div>
  );
}
