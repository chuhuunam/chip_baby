import { useMemo, useRef, useState } from 'react';
import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { GameFrame } from '../components/GameFrame';
import { Done } from '../components/Done';
import { burst, rnd, shuffle } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak } from '../lib/voice';
import { finished, getLevel, record } from '../lib/progress';
import { praise } from '../lib/words';

const B = import.meta.env.BASE_URL;
const PW = 340, PH = 210, Z = 1.9; // source picture size, zoom

/** Drag-and-drop jigsaw cut from the game's illustrations; pieces snap when dropped near their slot. */
export function PuzzleGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const cfg = useMemo(() => {
    const lvl = mode === 'learn' ? 0 : getLevel(18);
    const [cols, rows] = lvl === 0 ? [2, 2] : lvl === 1 ? [3, 2] : [3, 3];
    return { cols, rows, img: `${B}art/l2_art${1 + rnd(8)}.png`, order: shuffle(Array.from({ length: cols * rows }, (_, i) => i)) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, mode]);
  const { cols, rows, img, order } = cfg;
  const w = PW * Z, h = PH * Z, cw = w / cols, ch = h / rows;
  const [placed, setPlaced] = useState<number[]>([]);
  const [pos, setPos] = useState<Record<number, { x: number; y: number }>>({});
  const drag = useRef<{ i: number; sx: number; sy: number; ox: number; oy: number } | null>(null);
  const misses = useRef(0);
  const bx = 90, by = 190; // board origin
  const tcols = cols === 3 && rows === 3 ? 3 : 2;
  const home = (k: number) => ({ x: 870 + (k % tcols) * (cw + 14), y: 190 + Math.floor(k / tcols) * (ch + 14) });
  const target = (i: number) => ({ x: bx + (i % cols) * cw, y: by + Math.floor(i / cols) * ch });
  const scale = () => (document.querySelector('.stage') as HTMLElement).getBoundingClientRect().width / 1672;

  if (done) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { setDone(false); setPlaced([]); setPos({}); setRound((r) => r + 1); }} /></GameFrame>;
  const cur = (i: number, k: number) => pos[i] ?? home(k);

  const onDown = (e: React.PointerEvent, i: number, k: number) => {
    if (placed.includes(i)) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const p = cur(i, k); drag.current = { i, sx: e.clientX, sy: e.clientY, ox: p.x, oy: p.y };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return; const s = scale();
    setPos((p) => ({ ...p, [d.i]: { x: d.ox + (e.clientX - d.sx) / s, y: d.oy + (e.clientY - d.sy) / s } }));
  };
  const onUp = (e: React.PointerEvent, k: number) => {
    const d = drag.current; if (!d) return; drag.current = null;
    const p = cur(d.i, k), t = target(d.i);
    if (Math.abs(p.x - t.x) < 90 && Math.abs(p.y - t.y) < 90) {
      sfx.ding(); setPos((q) => ({ ...q, [d.i]: t }));
      const np = [...placed, d.i]; setPlaced(np); burst(e.currentTarget, undefined, 5);
      if (np.length === cols * rows) {
        record(18, misses.current === 0); misses.current = 0;
        void speak(praise()); setTimeout(() => { finished(18); setDone(true); }, 1800);
      }
    } else { sfx.oops(); misses.current++; setPos((q) => { const n = { ...q }; delete n[d.i]; return n; }); }
  };
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Ghép các mảnh vào đúng chỗ nhé', en: 'Put the pieces in place' }}>
      <div className="pboard" style={{ left: bx, top: by, width: w, height: h, backgroundImage: `url(${img})`, backgroundSize: `${w}px ${h}px` }} />
      {order.map((i, k) => {
        const p = cur(i, k), c = i % cols, r = Math.floor(i / cols);
        return (
          <div key={`${round}-${i}`} className={`ppiece ${placed.includes(i) ? 'in' : ''}`}
            style={{ left: p.x, top: p.y, width: cw, height: ch, backgroundImage: `url(${img})`, backgroundSize: `${w}px ${h}px`, backgroundPosition: `${-c * cw}px ${-r * ch}px`, transition: drag.current?.i === i ? 'none' : 'left .25s,top .25s', zIndex: drag.current?.i === i ? 20 : 10 }}
            onPointerDown={(e) => onDown(e, i, k)} onPointerMove={onMove} onPointerUp={(e) => onUp(e, k)} onPointerCancel={(e) => onUp(e, k)} />
        );
      })}
    </GameFrame>
  );
}
