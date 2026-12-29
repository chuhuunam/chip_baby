import { useEffect, useState, type ReactNode } from 'react';

export const W = 1672;
export const H = 941;

/** Fixed 16:9 design canvas scaled to fit the screen (letterboxed). */
export function Stage({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(innerWidth / W, innerHeight / H));
    fit();
    addEventListener('resize', fit);
    return () => removeEventListener('resize', fit);
  }, []);
  return (
    <div className="viewport">
      <div className="stage" style={{ width: W, height: H, transform: `translate(-50%,-50%) scale(${scale})` }}>
        {children}
      </div>
      <div className="rotate"><div className="ph">📱</div><div>Xoay ngang màn hình nhé!<small>Please rotate your device sideways</small></div></div>
    </div>
  );
}
