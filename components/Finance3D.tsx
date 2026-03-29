'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text3D, Center, Environment } from '@react-three/drei';
import * as THREE from 'three';

function RupeeSymbol() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={0.5}
    >
      <Center>
        <Text3D
          ref={meshRef}
          font="/fonts/inter_bold.json"
          size={2}
          height={0.4}
          curveSegments={12}
          bevelEnabled
          bevelThickness={0.05}
          bevelSize={0.02}
          bevelOffset={0}
          bevelSegments={5}
        >
          ₹
          <meshStandardMaterial 
            color="#16a34a" 
            metalness={0.8}
            roughness={0.2}
          />
        </Text3D>
      </Center>
    </Float>
  );
}

function Coin({ position, scale = 1, delay = 0 }: { position: [number, number, number]; scale?: number; delay?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.8 + delay;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.2;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
      <meshStandardMaterial 
        color="#fbbf24" 
        metalness={0.9}
        roughness={0.1}
      />
    </mesh>
  );
}

function FloatingCoins() {
  return (
    <group>
      <Coin position={[-2, 0.5, 0]} scale={0.8} delay={0} />
      <Coin position={[2, -0.3, 0.5]} scale={0.6} delay={1} />
      <Coin position={[0, 1, -1]} scale={0.5} delay={2} />
      <Coin position={[-1.5, -0.8, 0.3]} scale={0.4} delay={3} />
      <Coin position={[1.5, 0.8, -0.5]} scale={0.7} delay={4} />
    </group>
  );
}

function GrowthChart() {
  const groupRef = useRef<THREE.Group>(null);
  const bars = [0.5, 0.8, 0.6, 1.2, 1.0, 1.5, 1.8];

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <group ref={groupRef}>
        {bars.map((height, i) => (
          <mesh key={i} position={[i * 0.4 - 1.2, height / 2 - 0.5, 0]}>
            <boxGeometry args={[0.3, height, 0.3]} />
            <meshStandardMaterial
              color={i === bars.length - 1 ? '#16a34a' : '#22c55e'}
              metalness={0.5}
              roughness={0.3}
              transparent
              opacity={0.8 + (i * 0.03)}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function TaxSavings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.4}>
      <group ref={groupRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[i * 0.8 - 0.8, 0, 0]}>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial
              color={['#fbbf24', '#f59e0b', '#d97706'][i]}
              metalness={0.8}
              roughness={0.2}
              emissive={['#fbbf24', '#f59e0b', '#d97706'][i]}
              emissiveIntensity={0.3}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function InvestmentPortfolio() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
    }
  });

  const colors = ['#16a34a', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.3}>
      <group ref={groupRef}>
        {colors.map((color, i) => (
          <mesh key={i} position={[Math.cos(i * Math.PI * 2 / 5) * 1.2, Math.sin(i * Math.PI * 2 / 5) * 1.2, 0]}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial
              color={color}
              metalness={0.6}
              roughness={0.3}
              emissive={color}
              emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function FireGoal() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group ref={groupRef}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, i * 0.6 - 0.6, 0]}>
            <coneGeometry args={[0.3, 0.5, 32]} />
            <meshStandardMaterial
              color={['#ff4444', '#ff6b35', '#ffad42'][i]}
              metalness={0.3}
              roughness={0.4}
              emissive={['#ff4444', '#ff6b35', '#ffad42'][i]}
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Scene({ variant = 'rupee' }: { variant?: 'rupee' | 'coins' | 'chart' | 'tax' | 'investment' | 'fire' }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#16a34a" />
      
      {variant === 'rupee' && <RupeeSymbol />}
      {variant === 'coins' && <FloatingCoins />}
      {variant === 'chart' && <GrowthChart />}
      {variant === 'tax' && <TaxSavings />}
      {variant === 'investment' && <InvestmentPortfolio />}
      {variant === 'fire' && <FireGoal />}
      
      <Environment preset="city" />
    </>
  );
}

interface Finance3DProps {
  variant?: 'rupee' | 'coins' | 'chart' | 'tax' | 'investment' | 'fire';
  className?: string;
}

export function Finance3D({ variant = 'rupee', className = '' }: Finance3DProps) {
  return (
    <div className={`relative ${className}`}>
      <Suspense fallback={
        <div className="flex items-center justify-center h-full">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <Scene variant={variant} />
        </Canvas>
      </Suspense>
    </div>
  );
}

export default Finance3D;
