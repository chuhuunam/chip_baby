import { useRef, useState } from 'react';
import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { GameFrame } from '../components/GameFrame';
import { Done } from '../components/Done';
import { Quiz, type Round } from '../components/Quiz';
import { burst, pick, shuffle } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak } from '../lib/voice';
import { finished, getLevel } from '../lib/progress';
import { praise } from '../lib/words';

const POOL = ['🐶', '🐱', '🐔', '🦆', '🐮', '🐷', '🍎', '🍌', '🍊', '🍇', '🚗', '✈️', '⚽', '🌸', '⭐', '🎈'];

function Match({ nav }: { nav: Nav }) {
  const [round, setRound] = useState(0);
  const [cards, setCards] = useState(() => mk());
  const [sel, setSel] = useState<number | null>(null);
  const [gone, setGone] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const refs = useRef<Record<number, HTMLButtonElement | null>>({});
  function mk() { const n = 2 + getLevel(15); return shuffle(pick(POOL, n).flatMap((e) => [e, e])); }
  if (done) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { setDone(false); setRound(0); setGone([]); setSel(null); setCards(mk()); }} /></GameFrame>;
  const cols = cards.length > 4 ? 4 : cards.length;
  const tap = (i: number) => {
    if (gone.includes(i) || i === sel) return;
    sfx.tap();
    if (sel === null) { setSel(i); return; }
    if (cards[sel] === cards[i]) {
      sfx.ding(); burst(refs.current[i]); void speak(praise());
      const g = [...gone, sel, i]; setGone(g); setSel(null);
      if (g.length === cards.length) setTimeout(() => {
        if (round >= 1) { finished(15); setDone(true); } else { setRound(round + 1); setGone([]); setCards(mk()); }
      }, 1300);
    } else { sfx.oops(); setSel(i); }
  };
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Tìm hai hình giống nhau', en: 'Find two that are the same' }}>
      <div className="matchgrid" style={{ gridTemplateColumns: `repeat(${cols},280px)` }}>
        {cards.map((e, i) => (
          <button key={`${round}-${i}`} ref={(el) => { refs.current[i] = el; }} className={`mcard ${sel === i ? 'sel' : ''} ${gone.includes(i) ? 'gone' : ''}`} onClick={() => tap(i)}>{e}</button>
        ))}
      </div>
    </GameFrame>
  );
}

export function PairsGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  if (mode === 'learn') return <Match nav={nav} />;
  const make = (level: number): Round => {
    const n = 2 + level;
    const opts = pick(POOL, n); const a = opts[0];
    return {
      prompt: { key: 'findsame', vi: 'Hình nào giống hình này?', en: 'Which one is the same?' }, answer: a,
      scene: <div style={{ fontSize: 230, lineHeight: 1 }}>{a}</div>,
      options: shuffle(opts).map((e) => ({ id: e, node: <span style={{ fontSize: 170 }}>{e}</span> }))
    };
  };
  return <Quiz nav={nav} gameId={15} make={make} />;
}
