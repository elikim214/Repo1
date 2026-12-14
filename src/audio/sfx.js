let ctx = null;

function audio() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, { type = 'sine', gain = 0.12 } = {}) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function knock(freq, gain = 0.25) {
  const ac = audio();
  if (!ac) return;
  const t0 = ac.currentTime;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, t0);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.5, t0 + 0.08);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + 0.1);
}

const SOUNDS = {
  move: () => knock(220),
  capture: () => { knock(160, 0.3); tone(90, 0.02, 0.08, { type: 'square', gain: 0.05 }); },
  correct: () => { tone(660, 0, 0.09); tone(880, 0.08, 0.14); },
  wrong: () => { tone(196, 0, 0.16, { type: 'sawtooth', gain: 0.06 }); tone(147, 0.1, 0.22, { type: 'sawtooth', gain: 0.06 }); },
  hint: () => tone(520, 0, 0.12, { type: 'triangle' }),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22)),
  lose: () => [392, 330, 262].forEach((f, i) => tone(f, i * 0.14, 0.26, { type: 'triangle' })),
  trophy: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.07, 0.3, { type: 'triangle' })),
};

export function playSfx(name, enabled = true) {
  if (!enabled) return;
  try {
    SOUNDS[name]?.();
  } catch {
    /* audio is best-effort */
  }
}

/** Browsers only allow sound after a user gesture; call this from one. */
export const unlockAudio = () => audio();
