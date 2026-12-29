import { useRef, useState } from 'react';
import type { Nav } from '../App';
import { Label } from '../components/Bi';
import { RoundButton } from '../components/RoundButton';
import { T } from '../lib/i18n';

const B = import.meta.env.BASE_URL;
const HOLD_MS = 3000;

export function ParentGate({ nav }: { nav: Nav }) {
  const [p, setP] = useState(0);
  const raf = useRef(0);
  const t0 = useRef(0);
  const stop = () => { cancelAnimationFrame(raf.current); setP(0); };
  const start = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    t0.current = performance.now();
    const tick = () => {
      const v = (performance.now() - t0.current) / HOLD_MS;
      if (v >= 1) { setP(1); nav.go({ name: 'settings' }); return; }
      setP(v); raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  const R = 110, C = 2 * Math.PI * R;
  return (
    <div className="screen" style={{ backgroundImage: `url(${B}art/cleanbg.jpg)` }}>
      <RoundButton src="art/l2_back.png" label="Back" onClick={nav.back} style={{ left: 30, top: 30, width: 125, height: 125 }} />
      <div className="gatebox">
        <div className="gt"><Label t={T.parents} /></div>
        <div className="gs"><Label t={T.holdHint} /></div>
        <button className="holdbtn" onPointerDown={start} onPointerUp={stop} onPointerCancel={stop} onPointerLeave={stop} aria-label="Hold">
          <svg width="260" height="260" viewBox="0 0 260 260">
            <circle cx="130" cy="130" r={R} fill="none" stroke="#e8def8" strokeWidth="18" />
            <circle cx="130" cy="130" r={R} fill="none" stroke="#7b3fd6" strokeWidth="18" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 130 130)" />
          </svg>
          <span><Label t={T.holdBtn} /></span>
        </button>
        <div className="gs" style={{ fontSize: 30, opacity: .7 }}><Label t={T.releaseCancel} /></div>
      </div>
    </div>
  );
}
