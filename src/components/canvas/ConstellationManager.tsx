import { Float } from '@react-three/drei';
import AvatarMesh from './AvatarMesh';
import { useSocket } from '@/lib/SocketContext';

export default function ConstellationManager({ ptn, isAwakened }: { ptn: string, isAwakened: boolean }) {
  const { players } = useSocket();

  // Render a constellation of other players' souls
  const playerList = Object.values(players).filter(p => p.ptn);
  
  return (
    <group>
      {playerList.map((player, index) => {
        // Calculate a majestic orbital position based on index
        const angle = (index / playerList.length) * Math.PI * 2;
        const radius = 8 + (index % 3) * 2; // Stagger radii between 8, 10, 12
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(index) * 3; // Stagger height

        return (
          <Float key={player.id} position={[x, y, z]} speed={0.5} rotationIntensity={0.2} floatIntensity={0.5}>
            {/* We scale other players down slightly to keep the focus on the local player */}
            <group scale={0.7}>
              <AvatarMesh ptn={player.ptn} />
            </group>
          </Float>
        );
      })}
    </group>
  );
}
