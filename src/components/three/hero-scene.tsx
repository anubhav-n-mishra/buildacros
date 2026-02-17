"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";
import { Suspense } from "react";

function Cube({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002;
      meshRef.current.rotation.y += 0.003;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#0066FF"
          transparent
          opacity={0.15}
          wireframe={false}
        />
        {/* Wireframe overlay */}
        <mesh scale={1.001}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="#0066FF" wireframe transparent opacity={0.4} />
        </mesh>
      </mesh>
    </Float>
  );
}

function ConnectionLines({ cubePositions }: { cubePositions: [number, number, number][] }) {
  const connections = useMemo(() => {
    const lines: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < cubePositions.length; i++) {
      for (let j = i + 1; j < cubePositions.length; j++) {
        const dist = new THREE.Vector3(...cubePositions[i]).distanceTo(
          new THREE.Vector3(...cubePositions[j])
        );
        if (dist < 5) {
          lines.push([
            new THREE.Vector3(...cubePositions[i]),
            new THREE.Vector3(...cubePositions[j]),
          ]);
        }
      }
    }
    return lines;
  }, [cubePositions]);

  return (
    <>
      {connections.map((points, i) => (
        <Line
          key={i}
          points={[points[0], points[1]]}
          color="#0066FF"
          lineWidth={0.5}
          transparent
          opacity={0.15}
        />
      ))}
    </>
  );
}

function MouseParallax() {
  const { camera } = useThree();

  useFrame((state) => {
    const x = state.pointer.x * 0.5;
    const y = state.pointer.y * 0.3;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, x, 0.05);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, y + 1, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function GridFloor() {
  return (
    <gridHelper
      args={[30, 30, "#111111", "#111111"]}
      position={[0, -3, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

function Scene() {
  const cubePositions: [number, number, number][] = useMemo(
    () => [
      [-3, 1.5, -1],
      [2.5, 0.5, -2],
      [-1.5, -0.5, 1],
      [1, 2, 0.5],
      [3.5, -1, -0.5],
      [-2, 0, -2.5],
      [0, 1, -1.5],
      [-0.5, -1.5, 0.5],
      [2, -0.5, 1.5],
      [-3.5, -1, 1],
    ],
    []
  );

  return (
    <>
      <fog attach="fog" args={["#0A0A0A", 5, 20]} />
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#0066FF" />
      <pointLight position={[-5, -3, 3]} intensity={0.3} color="#0044CC" />

      {cubePositions.map((pos, i) => (
        <Cube key={i} position={pos} scale={0.3 + Math.random() * 0.4} />
      ))}

      <ConnectionLines cubePositions={cubePositions} />
      <GridFloor />
      <MouseParallax />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 1, 8], fov: 50 }}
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
