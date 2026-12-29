import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { Explorer } from '../components/Explorer';
import { Quiz, type Round } from '../components/Quiz';
import { rnd, shuffle } from '../lib/fx';

const E = ['🐘', '🍎', '🐶', '🚗', '🐟', '⭐', '🎈', '🐱'];
interface Concept { key: string; vi: string; en: string; opp: string; kind: 'size' | 'len' | 'amt' }
export const C: Concept[] = [
  { key: 'big', vi: 'to', en: 'big', opp: 'small', kind: 'size' }, { key: 'small', vi: 'nhỏ', en: 'small', opp: 'big', kind: 'size' },
  { key: 'long', vi: 'dài', en: 'long', opp: 'short', kind: 'len' }, { key: 'short', vi: 'ngắn', en: 'short', opp: 'long', kind: 'len' },
  { key: 'more', vi: 'nhiều', en: 'more', opp: 'less', kind: 'amt' }, { key: 'less', vi: 'ít', en: 'less', opp: 'more', kind: 'amt' }
];

function pic(kind: Concept['kind'], bigger: boolean, emoji: string, ratioHi = 1) {
  if (kind === 'size') return <span style={{ fontSize: bigger ? 230 * ratioHi : 100, lineHeight: 1 }}>{emoji}</span>;
  if (kind === 'len') return <div className="lenbar" style={{ width: bigger ? 300 : 110, background: bigger ? '#ff9d4d' : '#ffd08a' }} />;
  const n = bigger ? 6 : 2;
  return <div style={{ display: 'flex', flexWrap: 'wrap', width: 240, justifyContent: 'center', fontSize: 66, lineHeight: 1.05 }}>{Array.from({ length: n }, (_, i) => <span key={i}>{emoji}</span>)}</div>;
}

export function CompareGame({ nav, mode }: { nav: Nav; mode: Mode }) {
  if (mode === 'learn') {
    const e = E[rnd(E.length)];
    const tiles = (['big', 'small', 'long', 'short', 'more', 'less'] as const).map((k) => {
      const c = C.find((x) => x.key === k)!;
      const bigger = ['big', 'long', 'more'].includes(k);
      return { id: k, node: pic(c.kind, bigger, e, 0.6), line: { key: `cmp_${k}`, vi: c.vi, en: c.en } };
    });
    return <Explorer nav={nav} gameId={16} title={{ vi: 'Chạm để học so sánh', en: 'Tap to compare' }} tiles={tiles} cols={3} />;
  }
  const make = (level: number): Round => {
    const pool = level === 0 ? C.filter((c) => c.kind === 'size') : C;
    const c = pool[rnd(pool.length)];
    const e = E[rnd(E.length)];
    const target = ['big', 'long', 'more'].includes(c.key);
    const ids = shuffle(['A', 'B']);
    return {
      prompt: { key: `cmp_find_${c.key}`, vi: c.kind === 'amt' ? `Bên nào ${c.vi} hơn?` : `Cái nào ${c.vi} hơn?`, en: `Which one is ${c.key === 'big' ? 'bigger' : c.key === 'small' ? 'smaller' : c.key === 'long' ? 'longer' : c.key === 'short' ? 'shorter' : c.key}?` },
      answer: ids[0], options: ids.map((id) => ({ id, node: pic(c.kind, id === ids[0] ? target : !target, e) }))
    };
  };
  return <Quiz nav={nav} gameId={16} make={make} />;
}
