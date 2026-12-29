import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { GameFrame } from '../components/GameFrame';
import { Quiz, type Round } from '../components/Quiz';
import { Label } from '../components/Bi';
import { burst, pick, shuffle } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak, type Line } from '../lib/voice';
import { useState } from 'react';
import { Done } from '../components/Done';
import { finished } from '../lib/progress';

interface Part { key: string; vi: string; en: string; emoji: string }
export const PARTS: Part[] = [
  { key: 'eyes', vi: 'đôi mắt', en: 'eyes', emoji: '👀' }, { key: 'nose', vi: 'cái mũi', en: 'nose', emoji: '👃' }, { key: 'mouth', vi: 'cái miệng', en: 'mouth', emoji: '👄' },
  { key: 'ears', vi: 'đôi tai', en: 'ears', emoji: '👂' }, { key: 'hands', vi: 'đôi bàn tay', en: 'hands', emoji: '🖐️' }, { key: 'feet', vi: 'đôi bàn chân', en: 'feet', emoji: '🦶' }
];
const line = (p: Part): Line => ({ key: `body_${p.key}`, vi: p.vi, en: p.en });

/** Simple cartoon child; each part is a tappable hotspot (data-part). */
function Baby({ hl, onPart }: { hl?: string; onPart?: (k: string, el: Element) => void }) {
  const hit = (k: string) => ({ 'data-part': k, className: `bp ${hl === k ? 'hl' : ''}`, onClick: (e: React.MouseEvent) => onPart?.(k, e.currentTarget) });
  return (
    <svg viewBox="0 0 400 560" width="460" height="644" style={{ display: 'block' }}>
      <ellipse cx="200" cy="545" rx="120" ry="12" fill="rgba(0,0,0,.12)" />
      <g stroke="#3b2f5c" strokeWidth="0" >
        <rect x="150" y="360" width="38" height="150" rx="19" fill="#4ea8ff" /><rect x="212" y="360" width="38" height="150" rx="19" fill="#4ea8ff" />
        <ellipse cx="160" cy="515" rx="34" ry="20" fill="#ff7fa6" {...hit('feet')} /><ellipse cx="240" cy="515" rx="34" ry="20" fill="#ff7fa6" {...hit('feet')} />
        <rect x="115" y="260" width="170" height="150" rx="60" fill="#ffd23f" />
        <rect x="55" y="265" width="38" height="120" rx="19" fill="#ffd23f" transform="rotate(12 74 270)" /><rect x="307" y="265" width="38" height="120" rx="19" fill="#ffd23f" transform="rotate(-12 326 270)" />
        <circle cx="48" cy="392" r="28" fill="#ffd9b8" {...hit('hands')} /><circle cx="352" cy="392" r="28" fill="#ffd9b8" {...hit('hands')} />
        <rect x="170" y="235" width="60" height="40" rx="14" fill="#ffd9b8" />
        <circle cx="200" cy="150" r="108" fill="#ffd9b8" />
        <path d="M95 135 C95 40 305 40 305 135 C270 85 130 85 95 135Z" fill="#7a4a2b" />
        <circle cx="94" cy="160" r="22" fill="#ffd9b8" {...hit('ears')} /><circle cx="306" cy="160" r="22" fill="#ffd9b8" {...hit('ears')} />
        <g {...hit('eyes')}><circle cx="160" cy="150" r="17" fill="#3b2f5c" /><circle cx="240" cy="150" r="17" fill="#3b2f5c" /><circle cx="166" cy="144" r="6" fill="#fff" /><circle cx="246" cy="144" r="6" fill="#fff" /></g>
        <circle cx="200" cy="182" r="11" fill="#ffb48a" {...hit('nose')} />
        <path d="M165 208 Q200 245 235 208 Q200 220 165 208Z" fill="#e8445a" {...hit('mouth')} />
        <circle cx="130" cy="195" r="14" fill="#ffadb8" opacity=".7" /><circle cx="270" cy="195" r="14" fill="#ffadb8" opacity=".7" />
      </g>
    </svg>
  );
}

export function BodyGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  const [seen, setSeen] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [cap, setCap] = useState<Part | null>(null);
  if (mode === 'practice') {
    const make = (level: number): Round => {
      const opts = pick(PARTS, 2 + level);
      const a = opts[0];
      return { prompt: { key: `findbody_${a.key}`, vi: `${a.vi[0].toUpperCase()}${a.vi.slice(1)} của bé đâu nhỉ?`, en: `Where are the ${a.en}?` }, answer: a.key, options: shuffle(opts).map((p) => ({ id: p.key, node: <span style={{ fontSize: 200 }}>{p.emoji}</span> })) };
    };
    return <Quiz nav={nav} gameId={6} make={make} />;
  }
  if (done) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { setDone(false); setSeen([]); }} /></GameFrame>;
  const onPart = (k: string, el: Element) => {
    const p = PARTS.find((x) => x.key === k)!;
    sfx.pop(); burst(el, undefined, 6); void speak(line(p)); setCap(p);
    const s = seen.includes(k) ? seen : [...seen, k]; setSeen(s);
    if (s.length === PARTS.length) setTimeout(() => { finished(6); setDone(true); }, 1800);
  };
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Chạm vào cơ thể của bé nhé', en: 'Tap the body parts' }}>
      <div className="abs" style={{ left: 620, top: 190 }}><Baby onPart={onPart} /></div>
      {cap && <div className="bodycap"><div style={{ fontSize: 120 }}>{cap.emoji}</div><Label t={cap} /></div>}
      <div className="bodyseen">{PARTS.map((p) => <span key={p.key} className={seen.includes(p.key) ? 'on' : ''}>{p.emoji}</span>)}</div>
    </GameFrame>
  );
}
