let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.06,
  delay = 0
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  } catch {
    // Ignore audio synthesis errors on restricted browsers
  }
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'sine', 0.06, 0);
  playTone(659.25, 0.22, 'sine', 0.065, 0.08);
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(290, 0.16, 'triangle', 0.06, 0);
  playTone(220, 0.24, 'triangle', 0.055, 0.11);
}

export function playCompleteSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.16, 'sine', 0.055, 0);
  playTone(659.25, 0.16, 'sine', 0.055, 0.1);
  playTone(783.99, 0.28, 'sine', 0.065, 0.2);
}
