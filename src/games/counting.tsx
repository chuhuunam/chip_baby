import { useRef, useState } from 'react';
import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { GameFrame } from '../components/GameFrame';
import { Done } from '../components/Done';
import { Quiz, type Round } from '../components/Quiz';
import { burst, rnd, shuffle } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak } from '../lib/voice';
import { getSettings } from '../lib/settings';
import { finished } from '../lib/progress';
import { num } from '../lib/words';

const OBJ = ['⭐', '🍎', '🐥', '🎈', '🐟', '🚗', '🌸', '🍪'];

function Grid({ n, emoji, onTap, tapped }: { n: number; emoji: string; onTap?: (i: number, el: HTMLElement) => void; tapped?: number }) {
  const cols = n > 10 ? 7 : 5;
  const size = n > 10 ? 120 : 170;
  return (
    <div className="cgrid" style={{ gridTemplateColumns: `repeat(${cols},${size + 14}px)` }}>
      {Array.from({ length: n }, (_, i) => (
        <button key={i} className={`cobj ${tapped !== undefined && i < tapped ? 'cnt' : ''}`} style={{ fontSize: size, width: size + 14, height: size + 14 }} onClick={(ev) => onTap?.(i, ev.currentTarget)} disabled={!onTap}>
          {emoji}{tapped !== undefined && i < tapped && <b className="cn">{i + 1}</b>}
        </button>
      ))}
    </div>
  );
}

/** Học vẹt có hiểu: tap each object, hear the number as it is counted, last number = total. */
function CountLearn({ nav }: { nav: Nav }) {
  const max = Math.min(getSettings().countMax, 10);
  const [n] = useState(() => 3 + rnd(max - 2));
  const [emoji] = useState(() => OBJ[rnd(OBJ.length)]);
  const [t, setT] = useState(0);
  const [done, setDone] = useState(false);
  const [rounds, setRounds] = useState(0);
  const key = useRef(0);
  if (done) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { key.current++; setT(0); setDone(false); setRounds((r) => r + 1); }} /></GameFrame>;
  return (
    <GameFrame nav={nav} key={rounds} prompt={{ vi: 'Chạm từng vật để đếm nhé', en: 'Tap each one to count' }}>
      <div className="sandbox" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Grid n={n} emoji={emoji} tapped={t} onTap={(i, el) => {
          if (i !== t) return;
          sfx.pop(); burst(el, undefined, 5); void speak(num(i + 1)); setT(i + 1);
          if (i + 1 === n) setTimeout(() => { void speak({ key: 'total', vi: `Có ${n} vật. ${n}!`, en: `That is ${n}!` }); }, 900), setTimeout(() => { finished(5); setDone(true); }, 3200);
        }} />
      </div>
    </GameFrame>
  );
}

export function CountingGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  if (mode === 'learn') return <CountLearn nav={nav} />;
  const make = (level: number): Round => {
    const cap = Math.min(getSettings().countMax, [5, 8, 20][level]);
    const n = 1 + rnd(cap);
    const emoji = OBJ[rnd(OBJ.length)];
    const wrong = shuffle(Array.from({ length: Math.min(cap + 2, 12) }, (_, i) => i + 1).filter((x) => x !== n));
    const opts = shuffle([n, ...wrong.slice(0, 1 + Math.min(level + 1, 2))]);
    return {
      prompt: { key: 'howmany', vi: 'Có bao nhiêu vật nhỉ?', en: 'How many are there?' }, answer: String(n),
      scene: <div style={{ transform: n > 10 ? 'scale(.6)' : n > 5 ? 'scale(.8)' : 'scale(1)' }}><Grid n={n} emoji={emoji} /></div>,
      options: opts.map((v) => ({ id: String(v), node: <span className="bignum">{v}</span> }))
    };
  };
  return <Quiz nav={nav} gameId={5} make={make} />;
}
