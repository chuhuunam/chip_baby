import { useRef, useState, type ReactNode } from 'react';
import type { Nav } from '../App';
import { GameFrame } from './GameFrame';
import { Done } from './Done';
import { Label } from './Bi';
import { burst } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak, type Line } from '../lib/voice';
import { finished } from '../lib/progress';
import type { Bi } from '../lib/i18n';

export interface Tile { id: string; node: ReactNode; line: Line }

/** Shared learn engine: tap each picture to hear and see its name. Tap them all to finish. */
export function Explorer({ nav, gameId, tiles, title, cols }: { nav: Nav; gameId: number; tiles: Tile[]; title?: Bi; cols?: number }) {
  const [seen, setSeen] = useState<string[]>([]);
  const [wig, setWig] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const c = cols ?? (tiles.length <= 3 ? tiles.length : tiles.length <= 4 ? 4 : tiles.length <= 6 ? 3 : 4);
  const rows = Math.ceil(tiles.length / c);
  const gw = 1672 - 260, gh = 941 - 300;
  const tw = Math.min(360, (gw - 30 * (c - 1)) / c), th = Math.min(400, (gh - 30 * (rows - 1)) / rows);
  if (done) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { setDone(false); setSeen([]); }} /></GameFrame>;
  const tap = (t: Tile) => {
    sfx.pop(); burst(refs.current[t.id], undefined, 6); setWig(t.id); setTimeout(() => setWig(null), 600);
    void speak(t.line);
    const s = seen.includes(t.id) ? seen : [...seen, t.id];
    setSeen(s);
    if (s.length === tiles.length) setTimeout(() => { finished(gameId); setDone(true); }, 1800);
  };
  return (
    <GameFrame nav={nav} prompt={title}>
      <div className="tiles" style={{ gridTemplateColumns: `repeat(${c},${tw}px)`, gridAutoRows: `${th}px`, top: 200 + (gh - rows * th - (rows - 1) * 30) / 2 }}>
        {tiles.map((t) => (
          <button key={t.id} ref={(e) => { refs.current[t.id] = e; }} className={`tile ${wig === t.id ? 'wig' : ''} ${seen.includes(t.id) ? 'seen' : ''}`} onClick={() => tap(t)}>
            <div className="art">{t.node}</div>
            <div className="nm"><Label t={t.line} /></div>
          </button>
        ))}
      </div>
    </GameFrame>
  );
}
