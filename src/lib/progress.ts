import { getSettings } from './settings';

/** Adaptive difficulty: level 0..2 per game, kept in localStorage. */
const key = (g: number) => `chipbaby.level.${g}`;
interface P { level: number; streak: number; misses: number; plays: number }
const read = (g: number): P => {
  try { return { level: 0, streak: 0, misses: 0, plays: 0, ...JSON.parse(localStorage.getItem(key(g)) || '{}') }; } catch { return { level: 0, streak: 0, misses: 0, plays: 0 }; }
};
const write = (g: number, p: P) => { try { localStorage.setItem(key(g), JSON.stringify(p)); } catch { /* ignore */ } };

export function getLevel(g: number): number {
  const d = getSettings().difficulty;
  if (d === 'easy') return 0;
  if (d === 'medium') return 1;
  if (d === 'hard') return 2;
  return read(g).level;
}

/** Call after each question. firstTry=true when answered right without a miss. */
export function record(g: number, firstTry: boolean) {
  const p = read(g);
  if (firstTry) { p.streak++; p.misses = 0; if (p.streak >= 3 && p.level < 2) { p.level++; p.streak = 0; } }
  else { p.misses++; p.streak = 0; if (p.misses >= 2 && p.level > 0) { p.level--; p.misses = 0; } }
  write(g, p);
}
export function finished(g: number) { const p = read(g); p.plays++; write(g, p); }
