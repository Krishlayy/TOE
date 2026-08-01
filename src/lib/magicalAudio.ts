/**
 * Procedurally generates a beautiful, ethereal ambient drone using the Web Audio API.
 * Creates an A Major chord with slow LFO volume modulation for a "breathing" magical effect.
 */
export function startMagicalAudio() {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContext) return;
  
  const ctx = new AudioContext();

  const createDrone = (freq: number, type: OscillatorType, pan: number) => {
    const osc = ctx.createOscillator();
    const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createPanner();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = freq;
    
    if (panner instanceof StereoPannerNode) {
      panner.pan.value = pan;
    } else {
      (panner as PannerNode).setPosition(pan, 0, 1 - Math.abs(pan));
    }
    
    // Slow LFO for volume to create a "breathing" effect
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.05 + Math.random() * 0.05; // very slow
    
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.02; // depth of modulation
    
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    
    // Base volume
    gain.gain.value = 0.03;
    
    // Lowpass filter to soften the tone
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(ctx.destination);
    
    osc.start();
    lfo.start();
    
    return { osc, lfo };
  };

  // Generate an A Major ethereal pad
  const nodes = [
    createDrone(220.00, 'sine', -0.5),   // A3
    createDrone(277.18, 'sine', 0.5),    // C#4
    createDrone(329.63, 'triangle', 0),  // E4
    createDrone(440.00, 'sine', -0.2),   // A4
  ];

  return () => {
    nodes.forEach(n => {
      n.osc.stop();
      n.lfo.stop();
    });
    ctx.close();
  };
}
