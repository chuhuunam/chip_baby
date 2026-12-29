import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { Explorer } from '../components/Explorer';
import { Quiz, type Round } from '../components/Quiz';
import { pick, shuffle } from '../lib/fx';

interface Pos { key: string; vi: string; en: string }
export const POS: Pos[] = [{ key: 'on', vi: 'ở trên', en: 'on' }, { key: 'under', vi: 'ở dưới', en: 'under' }, { key: 'in', vi: 'ở trong', en: 'in' }, { key: 'beside', vi: 'ở bên cạnh', en: 'next to' }];

/** Ball and a table/box drawn with CSS so each preposition reads clearly. */
function Scene({ pos, s = 1 }: { pos: string; s?: number }) {
  return (
    <div style={{ position: 'relative', width: 300 * s, height: 220 * s, transform: `scale(${s})`, transformOrigin: '0 0' }}>
      {pos === 'in' ? (
        <>
          <div className="box back" style={{ left: 60, top: 80, width: 180, height: 120 }} />
          <span style={{ position: 'absolute', left: 112, top: 62, fontSize: 80, lineHeight: 1 }}>⚽</span>
          <div className="box front" style={{ left: 60, top: 130, width: 180, height: 70 }} />
        </>
      ) : (
        <>
          <div className="table top" style={{ left: 50, top: pos === 'under' ? 40 : 110, width: 200, height: 22 }} />
          <div className="table leg" style={{ left: 62, top: pos === 'under' ? 62 : 132, height: 82 }} /><div className="table leg" style={{ left: 222, top: pos === 'under' ? 62 : 132, height: 82 }} />
          <span style={{ position: 'absolute', lineHeight: 1, fontSize: 80, left: pos === 'beside' ? 262 : 110, top: pos === 'on' ? 28 : pos === 'under' ? 136 : 142 }}>⚽</span>
        </>
      )}
    </div>
  );
}

export function PositionGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  if (mode === 'learn') return <Explorer nav={nav} gameId={17} title={{ vi: 'Quả bóng ở đâu nhỉ?', en: 'Where is the ball?' }} cols={2}
    tiles={POS.map((p) => ({ id: p.key, node: <div style={{ width: 300, height: 220 }}><Scene pos={p.key} /></div>, line: { key: `pos_${p.key}`, vi: `Quả bóng ${p.vi}`, en: `The ball is ${p.en}` } }))} />;
  const make = (level: number): Round => {
    const opts = pick(POS, 2 + Math.min(level, 1) + (level > 1 ? 1 : 0));
    const a = opts[0];
    return {
      prompt: { key: `pos_find_${a.key}`, vi: `Quả bóng nào ${a.vi}?`, en: `Which ball is ${a.en}?` }, answer: a.key,
      options: shuffle(opts).map((p) => ({ id: p.key, node: <div style={{ width: 300, height: 220 }}><Scene pos={p.key} s={0.95} /></div> }))
    };
  };
  return <Quiz nav={nav} gameId={17} make={make} />;
}
