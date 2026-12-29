import { getSettings } from './settings';

let ac: AudioContext | null = null;
function ctx() {
  if (!ac) { try { ac = new AudioContext(); } catch { return null; } }
  if (ac.state === 'suspended') void ac.resume();
  return ac;
}

function tone(f: number, dur = 0.15, type: OscillatorType = 'sine', vol = 0.25, delay = 0, to = 0) {
  const s = getSettings();
  if (!s.sfx) return;
  const a = ctx(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + delay;
  o.type = type; o.frequency.setValueAtTime(f, t0);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * s.volume), t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.05);
}

export const sfx = {
  tap: () => tone(660, 0.08, 'triangle', 0.18),
  pop: () => tone(500 + Math.random() * 300, 0.12, 'sine', 0.3, 0, 160),
  ding: () => { tone(880, 0.18, 'sine', 0.25); tone(1318, 0.25, 'sine', 0.22, 0.1); },
  oops: () => tone(420, 0.22, 'sine', 0.1, 0, 330),
  cheer: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.25, i * 0.1))
};
