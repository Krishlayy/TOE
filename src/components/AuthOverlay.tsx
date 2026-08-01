'use client';
import { useState } from 'react';

export default function AuthOverlay({ onAwaken }: { onAwaken: (code: string, ptn: string) => void }) {
  const [code, setCode] = useState('');
  const [ptn, setPtn] = useState('');

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      background: 'rgba(5, 5, 5, 0.6)', backdropFilter: 'blur(15px)',
      padding: '3rem', borderRadius: '1rem', border: '1px solid rgba(0,240,255,0.3)',
      boxShadow: '0 0 40px rgba(0,240,255,0.1), inset 0 0 20px rgba(0,240,255,0.1)',
      animation: 'fadeIn 2s ease-out forwards'
    }}>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '2.5rem', letterSpacing: '0.3em', textShadow: '0 0 15px rgba(255,215,0,0.8)', textTransform: 'uppercase', color: '#FFD700', fontWeight: 300 }}>
        Validate Your Soul
      </h2>
      <input 
        placeholder="Scratch Code (XXXX-XXXX-XXXX)" 
        value={code} 
        onChange={e => setCode(e.target.value)}
        style={{
          background: 'transparent', border: 'none', borderBottom: '1px solid rgba(0,240,255,0.5)',
          color: '#fff', fontSize: '1rem', padding: '0.8rem', marginBottom: '2rem',
          outline: 'none', textAlign: 'center', width: '350px', letterSpacing: '0.1em',
          transition: 'border-bottom 0.3s ease'
        }}
        onFocus={e => e.currentTarget.style.borderBottom = '1px solid #00F0FF'}
        onBlur={e => e.currentTarget.style.borderBottom = '1px solid rgba(0,240,255,0.5)'}
      />
      <input 
        placeholder="PTN (Personal Trait Number)" 
        value={ptn} 
        onChange={e => setPtn(e.target.value)}
        style={{
          background: 'transparent', border: 'none', borderBottom: '1px solid rgba(255,215,0,0.5)',
          color: '#fff', fontSize: '1rem', padding: '0.8rem', marginBottom: '3rem',
          outline: 'none', textAlign: 'center', width: '350px', letterSpacing: '0.1em',
          transition: 'border-bottom 0.3s ease'
        }}
        onFocus={e => e.currentTarget.style.borderBottom = '1px solid #FFD700'}
        onBlur={e => e.currentTarget.style.borderBottom = '1px solid rgba(255,215,0,0.5)'}
      />
      <button 
        onClick={() => onAwaken(code, ptn)}
        style={{
          background: 'transparent', border: '1px solid #00F0FF', color: '#00F0FF',
          padding: '1rem 4rem', fontSize: '1rem', letterSpacing: '0.3em', textTransform: 'uppercase',
          cursor: 'pointer', transition: 'all 0.4s ease', boxShadow: '0 0 15px rgba(0,240,255,0.2) inset'
        }}
        onMouseOver={e => { 
          e.currentTarget.style.background = 'rgba(0, 240, 255, 0.15)'; 
          e.currentTarget.style.boxShadow = '0 0 30px rgba(0,240,255,0.5) inset, 0 0 20px rgba(0,240,255,0.5)';
        }}
        onMouseOut={e => { 
          e.currentTarget.style.background = 'transparent'; 
          e.currentTarget.style.boxShadow = '0 0 15px rgba(0,240,255,0.2) inset';
        }}
      >
        Awaken
      </button>
    </div>
  );
}
