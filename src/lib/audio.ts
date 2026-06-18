export const createAudioContext = () => {
  return new (window.AudioContext || (window as any).webkitAudioContext)();
};

let audioCtx: AudioContext | null = null;
const getAudioContext = () => {
    if (!audioCtx) {
        audioCtx = createAudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
    return audioCtx;
}

export const playTone = (freq: number, type: OscillatorType, duration: number, vol: number = 0.1) => {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
      console.warn("Audio not supported or permitted yet", e);
  }
};

export const playSuccessSound = () => {
  // A quick happy chime (like duolingo ding)
  playTone(587.33, 'sine', 0.1, 0.1); // D5
  setTimeout(() => playTone(880.00, 'sine', 0.25, 0.15), 100); // A5
};

export const playCelebrateSound = () => {
  // Ta-da!
  playTone(523.25, 'triangle', 0.1, 0.1); 
  setTimeout(() => playTone(659.25, 'triangle', 0.1, 0.1), 100); 
  setTimeout(() => playTone(783.99, 'triangle', 0.1, 0.1), 200); 
  setTimeout(() => playTone(1046.50, 'triangle', 0.5, 0.15), 300); 
};

export const playPopSound = () => {
    playTone(400, 'sine', 0.1, 0.05);
};

export const playErrorSound = () => {
    playTone(300, 'sawtooth', 0.1, 0.1);
    setTimeout(() => playTone(250, 'sawtooth', 0.2, 0.1), 100);
}
