export type AdhanSoundMode = 'chime' | 'hijaz';

let audioCtx: AudioContext | null = null;
let stopTimer: number | null = null;
let activeOscillators: OscillatorNode[] = [];
let activeGain: GainNode | null = null;
let playing = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isAdhanPlaying(): boolean {
  return playing;
}

export function stopAdhanAudio(): void {
  if (stopTimer !== null) {
    window.clearTimeout(stopTimer);
    stopTimer = null;
  }
  for (const osc of activeOscillators) {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Oscillator already stopped
    }
  }
  activeOscillators = [];
  if (activeGain) {
    try {
      activeGain.disconnect();
    } catch {
      // Already disconnected
    }
    activeGain = null;
  }
  playing = false;
}

/**
 * Plays a serene, self-contained synthesized Adhan alert using Web Audio API.
 * Uses zero external audio files.
 * - 'hijaz': gentle melodic call phrase inspired by Hijaz maqam intervals
 * - 'chime': calm warm harmonic sanctuary bell
 */
export function playAdhanAudio(
  mode: AdhanSoundMode = 'hijaz',
  volume = 0.7,
  onEnded?: () => void
): boolean {
  const ctx = getAudioContext();
  if (!ctx) return false;

  stopAdhanAudio();
  playing = true;

  const master = ctx.createGain();
  const safeVol = Math.max(0.05, Math.min(1, volume)) * 0.28;
  master.gain.setValueAtTime(safeVol, ctx.currentTime);
  master.connect(ctx.destination);
  activeGain = master;

  const now = ctx.currentTime + 0.05;

  // Frequencies based on Hijaz maqam (D4, Eb4, F#4, G4, A4)
  const notes =
    mode === 'hijaz'
      ? [
          { freq: 293.66, start: 0.0, dur: 1.4 }, // D4
          { freq: 369.99, start: 1.15, dur: 1.6 }, // F#4
          { freq: 392.0, start: 2.55, dur: 1.8 }, // G4
          { freq: 440.0, start: 4.1, dur: 1.9 }, // A4
          { freq: 392.0, start: 5.75, dur: 1.4 }, // G4
          { freq: 369.99, start: 6.9, dur: 1.4 }, // F#4
          { freq: 311.13, start: 8.1, dur: 1.2 }, // Eb4
          { freq: 293.66, start: 9.1, dur: 2.6 }, // D4 resolution
        ]
      : [
          { freq: 293.66, start: 0.0, dur: 2.6 },
          { freq: 440.0, start: 0.35, dur: 2.8 },
          { freq: 587.33, start: 0.7, dur: 3.0 },
        ];

  let totalDuration = 0;

  notes.forEach(({ freq, start, dur }) => {
    const t0 = now + start;
    const t1 = t0 + dur;
    totalDuration = Math.max(totalDuration, start + dur + 0.4);

    // Warm fundamental tone (sine) + gentle harmonic overtone (triangle)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t0);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, t0);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, t0);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, t0);

    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(0.85, t0 + 0.25);
    env.gain.exponentialRampToValueAtTime(0.55, t0 + dur * 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, t1);

    osc1.connect(filter);
    osc2.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(env);
    env.connect(master);

    osc1.start(t0);
    osc2.start(t0);
    osc1.stop(t1 + 0.05);
    osc2.stop(t1 + 0.05);

    activeOscillators.push(osc1, osc2);
  });

  stopTimer = window.setTimeout(() => {
    stopAdhanAudio();
    onEnded?.();
  }, Math.ceil(totalDuration * 1000));

  return true;
}

export function playTasbeehTick(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

  gain.gain.setValueAtTime(0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.06);
}
