import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import gsap from 'gsap';

export default function CameraController({ isAwakened }: { isAwakened: boolean }) {
  const cameraMoved = useRef(false);

  useFrame((state) => {
    if (isAwakened && !cameraMoved.current) {
      cameraMoved.current = true;
      // Animate camera flying through the portal
      gsap.to(state.camera.position, {
        z: -10,
        duration: 3,
        ease: 'power2.inOut'
      });
      // Add a slight rotation for dynamic feel
      gsap.to(state.camera.rotation, {
        z: Math.PI / 4,
        duration: 3,
        ease: 'power2.inOut'
      });
    }
  });

  return null;
}
