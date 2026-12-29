import { useState } from 'react';
import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { Explorer } from '../components/Explorer';
import { GameFrame } from '../components/GameFrame';
import { sfx } from '../lib/sfx';
import { speak, type Line } from '../lib/voice';

export const W: (Line & { id: string; emoji: string; sky: string; ground: string })[] = [
  { id: 'sunny', key: 'w_sunny', vi: 'Trời nắng', en: 'Sunny', emoji: '☀️', sky: 'linear-gradient(#6fc3ff,#bfe8ff)', ground: '#6ed186' },
  { id: 'cloudy', key: 'w_cloudy', vi: 'Trời nhiều mây', en: 'Cloudy', emoji: '☁️', sky: 'linear-gradient(#a9bccf,#d5dfe9)', ground: '#79c58a' },
  { id: 'rainy', key: 'w_rainy', vi: 'Trời mưa', en: 'Rainy', emoji: '🌧️', sky: 'linear-gradient(#7d8fa8,#aab9cc)', ground: '#5eb376' },
  { id: 'night', key: 'w_night', vi: 'Ban đêm', en: 'Night', emoji: '🌙', sky: 'linear-gradient(#1c2250,#3b4488)', ground: '#2f7a5a' },
  { id: 'snowy', key: 'w_snowy', vi: 'Trời tuyết', en: 'Snowy', emoji: '❄️', sky: 'linear-gradient(#b8c9e0,#e6eef8)', ground: '#f4f8ff' }
];

function Sky({ w, h, children }: { w: typeof W[number]; h: number; children?: React.ReactNode }) {
  const night = w.id === 'night', falls = w.id === 'rainy' || w.id === 'snowy';
  return (
    <div className="sky" style={{ background: w.sky, height: h }}>
      <div className="gnd" style={{ background: w.ground }} />
      <span className="skyobj" style={{ left: night ? 520 : 120, top: night ? 40 : 30 }}>{night ? '🌙' : w.id === 'sunny' ? '☀️' : ''}</span>
      {(w.id === 'cloudy' || falls) && <><span className="skyobj" style={{ left: 120, top: 50, fontSize: 150 }}>☁️</span><span className="skyobj" style={{ left: 380, top: 20, fontSize: 130 }}>☁️</span></>}
      {night && [60, 220, 420, 640, 700].map((x, i) => <span key={x} className="skyobj" style={{ left: x, top: 30 + (i % 3) * 40, fontSize: 36 }}>⭐</span>)}
      {falls && Array.from({ length: 14 }, (_, i) => <span key={i} className="drop" style={{ left: 40 + i * 52, animationDelay: `${(i % 5) * 0.2}s`, animationDuration: w.id === 'snowy' ? '2.4s' : '1s' }}>{w.id === 'snowy' ? '❄️' : '💧'}</span>)}
      <span className="chr">{night ? '😴' : w.id === 'rainy' ? '☂️' : w.id === 'snowy' ? '⛄' : '🧒'}</span>
      {children}
    </div>
  );
}

export function WeatherGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  const [id, setId] = useState('sunny');
  if (mode === 'learn') return <Explorer nav={nav} gameId={11} title={{ vi: 'Chạm để xem thời tiết', en: 'Tap the weather' }} cols={3}
    tiles={W.map((w) => ({ id: w.id, node: <div style={{ fontSize: 150 }}>{w.emoji}</div>, line: w }))} />;
  const w = W.find((x) => x.id === id)!;
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Chạm để đổi thời tiết', en: 'Change the weather' }}>
      <div style={{ position: 'absolute', left: 316, top: 180, width: 1040 }}>
        <Sky w={w} h={470} />
        <div className="wbtns">{W.map((x) => <button key={x.id} className={x.id === id ? 'sel' : ''} onClick={() => { sfx.pop(); setId(x.id); void speak(x); }}>{x.emoji}</button>)}</div>
      </div>
    </GameFrame>
  );
}
