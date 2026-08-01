'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import SocialHUD from '@/components/ui/SocialHUD';
import { generateNameFromPTN, magicalRunes } from '@/lib/nameGenerator';
import { SocketProvider } from '@/lib/SocketContext';

const Scene = dynamic(() => import('@/components/canvas/Scene'), { ssr: false });

export default function Home() {
  const [isAwakened, setIsAwakened] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [setupStep, setSetupStep] = useState(0); // 0 = Codes, 1 = Profile
  const [code, setCode] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [ptn, setPtn] = useState('');
  const [selectedRune, setSelectedRune] = useState(magicalRunes[0]);
  const [generatedName, setGeneratedName] = useState('');

  const handleVerifyCode = () => {
    if (code.trim().length > 3) {
      const finalPtn = code.trim().toUpperCase();
      setPtn(finalPtn);
      setGeneratedName(generateNameFromPTN(finalPtn));
      setSetupStep(1);
    }
  };

  const handleEnterRealm = () => {
    setIsAwakened(true);
  };

  return (
    <SocketProvider isAwakened={isAwakened} ptn={ptn} name={generatedName} rune={selectedRune}>
      <main style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', backgroundColor: '#050505' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          <Scene isAwakened={isAwakened} ptn={ptn} />
        </div>
        
        {/* Cinematic Title UI */}
        {!isAwakened && !showAuth && (
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1, textAlign: 'center', width: '100%', animation: 'fadeOut 1s' }}>
            <h1 style={{ fontSize: '5rem', letterSpacing: '0.2em', margin: 0, textShadow: '0 0 30px rgba(0,240,255,0.8)', fontWeight: 300, color: '#fff' }}>
              TALES OF ENKÄNTÖ
            </h1>
            <p style={{ fontSize: '1.2rem', letterSpacing: '0.4em', marginTop: '1.5rem', color: '#cccccc', textTransform: 'uppercase' }}>
              Every Soul Has A Destiny
            </p>
            <div style={{ marginTop: '5rem' }}>
              <button style={{
                background: 'transparent', border: '1px solid rgba(0,240,255,0.5)', color: '#00F0FF',
                padding: '1rem 3rem', fontSize: '1rem', letterSpacing: '0.2em', textTransform: 'uppercase',
                cursor: 'pointer', boxShadow: '0 0 15px rgba(0,240,255,0.2) inset, 0 0 20px rgba(0,240,255,0.2)',
                transition: 'all 0.3s ease', backdropFilter: 'blur(4px)'
              }}
              onClick={() => setShowAuth(true)}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(0,240,255,0.1)';
                e.currentTarget.style.boxShadow = '0 0 25px rgba(0,240,255,0.4) inset, 0 0 30px rgba(0,240,255,0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(0,240,255,0.2) inset, 0 0 20px rgba(0,240,255,0.2)';
              }}
              >
                Enter The Realm
              </button>
            </div>
          </div>
        )}

        {/* Setup Overlay */}
        {showAuth && !isAwakened && (
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            backgroundColor: 'rgba(5,5,5,0.8)', backdropFilter: 'blur(10px)', zIndex: 10, color: 'white', fontFamily: 'sans-serif'
          }}>
            {setupStep === 0 && (
              <div style={{ textAlign: 'center', animation: 'fadeIn 1s ease-out' }}>
                <p style={{ letterSpacing: '0.2em', color: 'rgba(255,255,255,0.7)', marginBottom: '3rem' }}>
                  ENTER YOUR CODES
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', marginBottom: '2rem' }}>
                  <input 
                    type="text" 
                    value={code} 
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="BOOK SCRATCH CODE"
                    style={{
                      padding: '1rem 2rem', fontSize: '1.2rem', textAlign: 'center', backgroundColor: 'transparent',
                      border: '1px solid rgba(255,255,255,0.2)', color: 'white', letterSpacing: '0.2em',
                      borderRadius: '30px', outline: 'none', width: '350px'
                    }}
                  />
                  <input 
                    type="text" 
                    value={referralCode} 
                    onChange={(e) => setReferralCode(e.target.value)}
                    placeholder="REFERRAL CODE (OPTIONAL)"
                    style={{
                      padding: '1rem 2rem', fontSize: '1.2rem', textAlign: 'center', backgroundColor: 'transparent',
                      border: '1px solid rgba(255,255,255,0.2)', color: 'white', letterSpacing: '0.2em',
                      borderRadius: '30px', outline: 'none', width: '350px'
                    }}
                  />
                </div>
                <button 
                  onClick={handleVerifyCode}
                  style={{
                    padding: '1rem 3rem', fontSize: '1rem', letterSpacing: '0.2em', backgroundColor: 'white', color: 'black',
                    border: 'none', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold'
                  }}
                >
                  VERIFY
                </button>
              </div>
            )}

            {setupStep === 1 && (
              <div style={{ textAlign: 'center', animation: 'fadeIn 1s ease-out' }}>
                <p style={{ letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', marginBottom: '0.5rem' }}>YOUR DESTINED NAME</p>
                <h2 style={{ fontSize: '2.5rem', letterSpacing: '0.1em', marginBottom: '2rem', color: '#00F0FF' }}>{generatedName}</h2>
                
                <p style={{ letterSpacing: '0.2em', color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>CHOOSE YOUR RUNE</p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '3rem' }}>
                  {magicalRunes.map(r => (
                    <button
                      key={r}
                      onClick={() => setSelectedRune(r)}
                      style={{
                        width: '60px', height: '60px', fontSize: '2rem',
                        backgroundColor: selectedRune === r ? 'rgba(0,240,255,0.2)' : 'transparent',
                        border: `2px solid ${selectedRune === r ? '#00F0FF' : 'rgba(255,255,255,0.2)'}`,
                        borderRadius: '50%', color: 'white', cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>

                <button 
                  onClick={handleEnterRealm}
                  style={{
                    padding: '1rem 3rem', fontSize: '1rem', letterSpacing: '0.2em', backgroundColor: 'white', color: 'black',
                    border: 'none', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold'
                  }}
                >
                  ENTER THE REALM
                </button>
              </div>
            )}
          </div>
        )}

        {/* Screen flash on awaken */}
        {isAwakened && (
          <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
            backgroundColor: '#fff', zIndex: 5, pointerEvents: 'none',
            animation: 'flash 3s ease-out forwards'
          }}>
            <style>{`
              @keyframes flash {
                0% { opacity: 0; }
                10% { opacity: 1; }
                100% { opacity: 0; }
              }
              @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
              }
            `}</style>
          </div>
        )}

        {/* Social Network HUD */}
        {isAwakened && (
          <SocialHUD ptn={ptn} name={generatedName} rune={selectedRune} />
        )}
      </main>
    </SocketProvider>
  );
}
