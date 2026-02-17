"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Text, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { Suspense } from "react";

interface LayerProps {
  position: [number, number, number];
  label: string;
  sublabel: string;
  color: string;
  index: number;
}

function Layer({ position, label, sublabel, color, index }: LayerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      const targetScale = hovered ? 1.05 : 1;
      groupRef.current.scale.x = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1);
      groupRef.current.scale.z = THREE.MathUtils.lerp(groupRef.current.scale.z, targetScale, 0.1);
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.05;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <RoundedBox args={[4, 0.15, 2.5]} radius={0.05} smoothness={4}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={hovered ? 0.6 : 0.35}
          roughness={0.3}
          metalness={0.5}
        />
      </RoundedBox>

      {/* Edge glow */}
      <RoundedBox args={[4.02, 0.16, 2.52]} radius={0.05} smoothness={4}>
        <meshBasicMaterial color="#0066FF" wireframe transparent opacity={hovered ? 0.4 : 0.15} />
      </RoundedBox>

      <Text
        position={[0, 0.15, 0]}
        fontSize={0.18}
        color={hovered ? "#0066FF" : "#F5F5F5"}
        anchorX="center"
        anchorY="bottom"
        font="/fonts/inter-medium.woff"
      >
        {label}
      </Text>

      {hovered && (
        <Text
          position={[0, -0.2, 1.4]}
          fontSize={0.1}
          color="#999999"
          anchorX="center"
          anchorY="top"
        >
          {sublabel}
        </Text>
      )}
    </group>
  );
}

function Pillars() {
  const positions: [number, number][] = [
    [-1.5, -0.8],
    [1.5, -0.8],
    [-1.5, 0.8],
    [1.5, 0.8],
  ];

  return (
    <>
      {positions.map(([x, z], i) => (
        <mesh key={i} position={[x, 0, z]}>
          <cylinderGeometry args={[0.02, 0.02, 2.5, 8]} />
          <meshBasicMaterial color="#0066FF" transparent opacity={0.2} />
        </mesh>
      ))}
    </>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.15;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#0066FF" />
      <pointLight position={[-5, -2, 3]} intensity={0.3} color="#FFFFFF" />

      <group ref={groupRef} position={[0, -0.5, 0]} rotation={[0.3, 0.3, 0]}>
        <Layer
          position={[0, -0.8, 0]}
          label="Core Infrastructure"
          sublabel="Cloud, CI/CD, Monitoring, Security"
          color="#1A1A2E"
          index={0}
        />
        <Layer
          position={[0, 0, 0]}
          label="PYFP Execution Engine"
          sublabel="Modular builds, pricing, milestones"
          color="#16213E"
          index={1}
        />
        <Layer
          position={[0, 0.8, 0]}
          label="Venture Studio Layer"
          sublabel="Capital + Equity paths, partnerships"
          color="#0F3460"
          index={2}
        />
        <Pillars />
      </group>
    </>
  );
}

export default function ArchitectureScene() {
  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas
        camera={{ position: [0, 0.5, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
