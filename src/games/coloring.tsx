import { useState } from 'react';
import type { Nav } from '../App';
import { GameFrame } from '../components/GameFrame';
import { sfx } from '../lib/sfx';

const COLORS = ['#ff3b3b', '#ff8a1f', '#ffd21f', '#3ccf5a', '#2f8bff', '#9b59ff', '#ff86b4', '#8b5a2b', '#ffffff'];
interface Pic { id: string; regions: { id: string; el: (fill: string, props: object) => React.JSX.Element }[] }
const PICS: Pic[] = [
  { id: 'flower', regions: [
    { id: 'stem', el: (f, p) => <rect x="190" y="260" width="20" height="200" fill={f} {...p} /> },
    { id: 'leaf', el: (f, p) => <ellipse cx="250" cy="370" rx="55" ry="26" transform="rotate(-25 250 370)" fill={f} {...p} /> },
    ...[0, 72, 144, 216, 288].map((a) => ({ id: `p${a}`, el: (f: string, p: object) => <ellipse cx="200" cy="105" rx="42" ry="62" transform={`rotate(${a} 200 190)`} fill={f} {...p} /> })),
    { id: 'mid', el: (f, p) => <circle cx="200" cy="190" r="48" fill={f} {...p} /> }] },
  { id: 'fish', regions: [
    { id: 'tail', el: (f, p) => <polygon points="300,200 390,130 390,270" fill={f} {...p} /> },
    { id: 'body', el: (f, p) => <ellipse cx="190" cy="200" rx="130" ry="85" fill={f} {...p} /> },
    { id: 'fin', el: (f, p) => <polygon points="160,125 220,125 195,70" fill={f} {...p} /> },
    { id: 'eye', el: (f, p) => <circle cx="110" cy="175" r="18" fill={f} {...p} /> }] },
  { id: 'house', regions: [
    { id: 'wall', el: (f, p) => <rect x="90" y="200" width="220" height="180" fill={f} {...p} /> },
    { id: 'roof', el: (f, p) => <polygon points="70,205 200,90 330,205" fill={f} {...p} /> },
    { id: 'door', el: (f, p) => <rect x="170" y="280" width="60" height="100" fill={f} {...p} /> },
    { id: 'win', el: (f, p) => <rect x="110" y="225" width="46" height="46" fill={f} {...p} /> },
    { id: 'win2', el: (f, p) => <rect x="244" y="225" width="46" height="46" fill={f} {...p} /> }] }
];
const load = (id: string): Record<string, string> => { try { return JSON.parse(localStorage.getItem(`chipbaby.art.${id}`) || '{}'); } catch { return {}; } };

/** Tap a colour, then tap a part of the picture. Drawings are saved automatically. */
export function ColoringGame({ nav }: { nav: Nav }) {
  const [pi, setPi] = useState(0);
  const [col, setCol] = useState(COLORS[0]);
  const [fills, setFills] = useState(() => load(PICS[0].id));
  const pic = PICS[pi];
  const paint = (rid: string) => {
    sfx.pop(); const f = { ...fills, [rid]: col }; setFills(f);
    try { localStorage.setItem(`chipbaby.art.${pic.id}`, JSON.stringify(f)); } catch { /* full */ }
  };
  const go = (i: number) => { sfx.tap(); setPi(i); setFills(load(PICS[i].id)); };
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Chọn màu rồi chạm để tô', en: 'Pick a color and tap to paint' }}>
      <div className="palette">{COLORS.map((c) => <button key={c} className={c === col ? 'sel' : ''} style={{ background: c }} onClick={() => { sfx.tap(); setCol(c); }} aria-label={c} />)}</div>
      <div className="canvasbox"><svg viewBox="0 0 400 480" width="640" height="768" stroke="#3b2f5c" strokeWidth="6" strokeLinejoin="round">
        {pic.regions.map((r) => <g key={r.id}>{r.el(fills[r.id] || '#fff', { onPointerDown: () => paint(r.id), style: { cursor: 'pointer' } })}</g>)}
      </svg></div>
      <div className="picsel">{PICS.map((p, i) => <button key={p.id} className={i === pi ? 'sel' : ''} onClick={() => go(i)}>{['🌸', '🐟', '🏠'][i]}</button>)}</div>
    </GameFrame>
  );
}
