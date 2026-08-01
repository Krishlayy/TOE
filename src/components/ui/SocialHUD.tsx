import { useState, useEffect } from 'react';
import { useSocket } from '@/lib/SocketContext';
import { calculateResonance } from '@/lib/resonanceAlgorithm';

export default function SocialHUD({ ptn, name, rune }: { ptn: string, name: string, rune: string }) {
  const { socket, players } = useSocket();
  const [notifications, setNotifications] = useState<string[]>([]);

  useEffect(() => {
    if (!socket) return;
    
    socket.on('receiveSignal', (data: { from: string, type: 'RESONATE' | 'SEVER' }) => {
      const p = players[data.from];
      const senderName = p ? p.name : 'A distant soul';
      
      if (data.type === 'RESONATE') {
        setNotifications(prev => [...prev, `${senderName} wishes to resonate with you.`]);
      } else {
        setNotifications(prev => [...prev, `${senderName} has severed their connection.`]);
      }
      
      setTimeout(() => {
        setNotifications(prev => prev.slice(1));
      }, 5000);
    });
    
    return () => {
      socket.off('receiveSignal');
    };
  }, [socket, players]);

  const handleSignal = (targetId: string, type: 'RESONATE' | 'SEVER') => {
    if (socket) {
      socket.emit('sendSignal', { targetId, type });
      setNotifications(prev => [...prev, `You sent a ${type.toLowerCase()} signal.`]);
      setTimeout(() => setNotifications(prev => prev.slice(1)), 3000);
    }
  };

  const others = Object.values(players)
    .filter(p => p.ptn)
    .map(p => ({
      ...p,
      resScore: calculateResonance(ptn, p.ptn)
    }))
    .sort((a, b) => b.resScore - a.resScore);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 10 }}>
      {/* Top Left: Local Player Info */}
      <div style={{ position: 'absolute', top: '2rem', left: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', animation: 'fadeIn 2s ease-out 1s both' }}>
        <div style={{ width: '50px', height: '50px', borderRadius: '50%', border: '2px solid #00F0FF', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '1.5rem', backgroundColor: 'rgba(0,240,255,0.1)', color: 'white' }}>
          {rune}
        </div>
        <div>
          <h3 style={{ margin: 0, color: 'white', letterSpacing: '0.1em', fontSize: '1.2rem', textShadow: '0 0 10px #00F0FF' }}>{name}</h3>
          <p style={{ margin: 0, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em', fontSize: '0.8rem' }}>YOUR SOUL</p>
        </div>
      </div>

      {/* Top Right: Network Panel */}
      <div style={{ position: 'absolute', top: '2rem', right: '2rem', width: '350px', pointerEvents: 'auto', animation: 'fadeIn 2s ease-out 2s both' }}>
        <h4 style={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.2em', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>
          THE RESONANCE NETWORK
        </h4>
        
        {others.length === 0 ? (
          <p style={{ color: 'rgba(255,255,255,0.3)', fontStyle: 'italic', fontSize: '0.9rem' }}>Waiting for other souls to join...</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {others.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'rgba(255,255,255,0.05)', padding: '0.8rem', borderRadius: '8px', backdropFilter: 'blur(5px)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ fontSize: '1.5rem', color: 'white', textShadow: '0 0 10px white' }}>{p.rune}</div>
                  <div>
                    <div style={{ color: 'white', fontSize: '0.9rem', fontWeight: 'bold' }}>{p.name}</div>
                    <div style={{ color: '#00F0FF', fontSize: '0.7rem', letterSpacing: '0.1em' }}>RESONANCE: {Math.round(p.resScore * 100)}%</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleSignal(p.id, 'RESONATE')} title="Resonate (Connect)" style={{ background: 'transparent', border: '1px solid #00F0FF', color: '#00F0FF', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    +
                  </button>
                  <button onClick={() => handleSignal(p.id, 'SEVER')} title="Sever (Disconnect)" style={{ background: 'transparent', border: '1px solid #FF4444', color: '#FF4444', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notifications overlay (Bottom Center) */}
      <div style={{ position: 'absolute', bottom: '6rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center', pointerEvents: 'none' }}>
        {notifications.map((note, i) => (
          <div key={i} style={{ backgroundColor: 'rgba(0,240,255,0.1)', border: '1px solid #00F0FF', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '20px', letterSpacing: '0.1em', fontSize: '0.9rem', backdropFilter: 'blur(5px)' }}>
            {note}
          </div>
        ))}
      </div>
    </div>
  );
}
