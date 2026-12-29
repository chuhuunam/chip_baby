import { useState } from 'react';
import type { Nav } from '../App';
import { GameFrame } from '../components/GameFrame';
import { getSettings } from '../lib/settings';

const NOTES = [
  { n: 'Đô', f: 523.25, c: '#ff5a5f' }, { n: 'Rê', f: 587.33, c: '#ff9a2e' }, { n: 'Mi', f: 659.25, c: '#ffd21f' }, { n: 'Fa', f: 698.46, c: '#45cf8e' },
  { n: 'Sol', f: 783.99, c: '#2fc4d9' }, { n: 'La', f: 880, c: '#4ea8ff' }, { n: 'Si', f: 987.77, c: '#9b7bff' }, { n: 'Đô', f: 1046.5, c: '#ff7fa6' }
];
let ac: AudioContext | null = null;
function note(f: number, type: OscillatorType = 'triangle', dur = 0.7) {
  const s = getSettings(); if (s.volume === 0) return;
  ac = ac ?? new AudioContext(); void ac.resume();
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35 * s.volume + 0.0002, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.05);
}

export function MusicGame({ nav }: { nav: Nav }) {
  const [on, setOn] = useState<number | null>(null);
  const play = (i: number) => { note(NOTES[i].f); setOn(i); setTimeout(() => setOn((x) => (x === i ? null : x)), 220); };
  const song = () => [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0].forEach((k, j) => setTimeout(() => play(k), j * 420));
  const drum = (f: number) => note(f, 'sine', 0.25);
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Chạm vào phím đàn nhé', en: 'Tap the keys' }}>
      <div className="keys">
        {NOTES.map((k, i) => <button key={i} className={`pkey ${on === i ? 'on' : ''}`} style={{ background: k.c }} onPointerDown={() => play(i)}>{k.n}</button>)}
      </div>
      <div className="drums">
        <button className="pad" style={{ background: '#ff9a2e' }} onPointerDown={() => drum(110)}>🥁</button>
        <button className="pad" style={{ background: '#9b7bff' }} onPointerDown={() => drum(220)}>🪘</button>
        <button className="pad" style={{ background: '#45cf8e' }} onClick={song}>🎵</button>
      </div>
    </GameFrame>
  );
}
