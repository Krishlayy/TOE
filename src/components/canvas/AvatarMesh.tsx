import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, MeshDistortMaterial, Sparkles, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { parsePTN } from '@/lib/ptnParser';

export default function AvatarMesh({ ptn }: { ptn: string }) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const traits = useMemo(() => ptn ? parsePTN(ptn) : null, [ptn]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      ringRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  if (!traits) return null;

  return (
    <group ref={meshRef}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Core Soul Orb */}
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <MeshDistortMaterial 
            color={traits.color} 
            emissive={traits.color} 
            emissiveIntensity={2} 
            distort={0.4} 
            speed={2} 
            roughness={0.2}
            metalness={0.8}
            toneMapped={false}
          />
        </mesh>
        
        {/* Outer Aura Shell */}
        <mesh>
          <sphereGeometry args={[1.3, 32, 32]} />
          <meshStandardMaterial 
            color={traits.color}
            transparent 
            opacity={0.3} 
            roughness={0.1}
            metalness={0.1}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Ethereal Rings */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2, 0.02, 16, 100]} />
          <meshStandardMaterial 
            color="#ffffff" 
            emissive={traits.color} 
            emissiveIntensity={4} 
            toneMapped={false} 
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.5, 0.01, 16, 100]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.2} />
        </mesh>

        {/* Dynamic Trait Texts */}
        <Billboard position={[0, -2.5, 0]}>
          <Text fontSize={0.3} color="#ffffff" letterSpacing={0.2} anchorX="center" anchorY="middle">
            {traits.element} • {traits.alignment}
          </Text>
          <Text position={[0, -0.4, 0]} fontSize={0.15} color="rgba(255,255,255,0.6)" letterSpacing={0.1} anchorX="center" anchorY="middle">
            {traits.animal} • {traits.wings}
          </Text>
        </Billboard>

        {/* Associated Magical Dust */}
        <Sparkles count={200} scale={5} size={2} speed={0.4} color={traits.color} opacity={0.8} />
      </Float>
    </group>
  );
}
