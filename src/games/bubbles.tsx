import { useEffect, useRef, useState } from 'react';
import type { Nav } from '../App';
import { GameFrame } from '../components/GameFrame';
import { burst, rnd } from '../lib/fx';
import { sfx } from '../lib/sfx';

interface Bub { id: number; x: number; size: number; hue: number; dur: number; delay?: number }
let uid = 0;

/** Magic bubbles: free play, tap to pop. Bubbles keep floating up forever. */
export function BubblesGame({ nav }: { nav: Nav }) {
  const [bubs, setBubs] = useState<Bub[]>([]);
  const [pops, setPops] = useState(0);
  const refs = useRef<Record<number, HTMLButtonElement | null>>({});
  useEffect(() => {
    const add = (first = false) => setBubs((b) => { const dur = 7 + rnd(5); return b.length > 12 ? b : [...b, { id: ++uid, x: 80 + rnd(1450), size: 130 + rnd(130), hue: rnd(360), dur, delay: first ? -rnd(dur * 700) / 1000 : 0 }]; });
    for (let i = 0; i < 6; i++) add(true);
    const t = setInterval(() => add(), 900);
    return () => clearInterval(t);
  }, []);
  const pop = (b: Bub) => {
    sfx.pop(); burst(refs.current[b.id], ['✨', '💦', '🫧'], 7);
    setBubs((l) => l.filter((x) => x.id !== b.id)); setPops((p) => p + 1);
  };
  return (
    <GameFrame nav={nav} prompt={{ vi: 'Chạm để vỡ bong bóng', en: 'Pop the bubbles' }}>
      <div className="popcount">🫧 {pops}</div>
      {bubs.map((b) => (
        <button key={b.id} ref={(e) => { refs.current[b.id] = e; }} className="bub" onAnimationEnd={() => setBubs((l) => l.filter((x) => x.id !== b.id))} onPointerDown={() => pop(b)}
          style={{ left: b.x, width: b.size, height: b.size, animationDuration: `${b.dur}s`, animationDelay: `${b.delay ?? 0}s`, background: `radial-gradient(circle at 30% 28%,#fff 0,#fff8 12%,hsla(${b.hue},90%,75%,.35) 45%,hsla(${b.hue},90%,65%,.6) 100%)` }} />
      ))}
    </GameFrame>
  );
}
