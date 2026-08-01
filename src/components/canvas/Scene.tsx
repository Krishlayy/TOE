'use client';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useEffect, useState } from 'react';
import { Stars, OrbitControls } from '@react-three/drei';
import Portal from './Portal';
import CameraController from './CameraController';
import AvatarMesh from './AvatarMesh';
import { startMagicalAudio } from '@/lib/magicalAudio';
import ConstellationManager from './ConstellationManager';

export default function Scene({ isAwakened, ptn }: { isAwakened: boolean, ptn: string }) {
  const [showWorld, setShowWorld] = useState(false);

  useEffect(() => {
    let stopAudio: (() => void) | undefined;
    
    if (isAwakened) {
      stopAudio = startMagicalAudio();
      const timer = setTimeout(() => {
        setShowWorld(true);
      }, 2500);
      
      return () => {
        clearTimeout(timer);
        if (stopAudio) stopAudio();
      };
    }
  }, [isAwakened]);

  return (
    <>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        
        <Suspense fallback={null}>
          {!showWorld && (
            <>
              <Stars radius={50} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
              <Portal isAwakened={isAwakened} />
              <CameraController isAwakened={isAwakened} />
            </>
          )}
          
          {showWorld && (
            <>
              <Stars radius={50} depth={50} count={5000} factor={4} saturation={0} fade speed={0.5} />
              <group position={[0, 0, 0]}>
                <AvatarMesh ptn={ptn} />
              </group>
              <ConstellationManager ptn={ptn} isAwakened={isAwakened} />
              <OrbitControls 
                makeDefault 
                minPolarAngle={Math.PI / 4} 
                maxPolarAngle={Math.PI / 1.5}
                minDistance={5}
                maxDistance={15}
                autoRotate
                autoRotateSpeed={0.8}
                enablePan={false}
              />
            </>
          )}
        </Suspense>
        
        <EffectComposer disableNormalPass>
          <Bloom 
            luminanceThreshold={0.2} 
            luminanceSmoothing={0.9} 
            intensity={2} 
            mipmapBlur 
          />
        </EffectComposer>
      </Canvas>
    </>
  );
}
