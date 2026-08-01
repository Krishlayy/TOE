import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Sparkles, Float } from '@react-three/drei';
import gsap from 'gsap';

export default function Portal({ isAwakened }: { isAwakened: boolean }) {
  const portalRef = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  
  useEffect(() => {
    if (isAwakened && portalRef.current && ring2Ref.current) {
      // Big Bang Explosion
      gsap.to(portalRef.current.scale, {
        x: 10, y: 10, z: 10,
        duration: 1.5,
        ease: 'power3.in'
      });
      
      const outerMat = (portalRef.current.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
      const innerMat = (ring2Ref.current).material as THREE.MeshStandardMaterial;
      
      gsap.to([outerMat, innerMat], {
        opacity: 0,
        transparent: true,
        duration: 1.5,
        delay: 0.5
      });
    }
  }, [isAwakened]);

  useFrame((state) => {
    if (portalRef.current) {
      portalRef.current.rotation.z = state.clock.getElapsedTime() * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = state.clock.getElapsedTime() * -0.15;
      ring2Ref.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group ref={portalRef}>
          {/* Outer Glowing Ring */}
          <mesh>
            <torusGeometry args={[2.5, 0.05, 16, 100]} />
            <meshStandardMaterial 
              color="#00F0FF" 
              emissive="#00F0FF" 
              emissiveIntensity={2.5} 
              toneMapped={false} 
            />
          </mesh>
          {/* Inner Golden Ring */}
          <mesh ref={ring2Ref} rotation={[0, 0, Math.PI / 2]}>
            <torusGeometry args={[2.1, 0.02, 16, 100]} />
            <meshStandardMaterial 
              color="#FFD700" 
              emissive="#FFD700" 
              emissiveIntensity={2} 
              toneMapped={false} 
            />
          </mesh>
        </group>
      </Float>
      
      {/* Ethereal Dust */}
      <Sparkles 
        count={isAwakened ? 5000 : 800} 
        scale={isAwakened ? 20 : 8} 
        size={isAwakened ? 3 : 1.5} 
        speed={isAwakened ? 2 : 0.4} 
        opacity={0.8}
        color={isAwakened ? "#ffffff" : "#aaddff"}
      />
    </group>
  );
}
