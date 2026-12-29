/**
 * Lists every sentence the app speaks -> scripts/lines.json  ({vi, en} pairs, de-duplicated).
 * Run: npm run voice:lines   (uses vite-node so the app's own data files are imported directly)
 * Templates below mirror the ones in src/games/*.tsx; if a game gets new spoken text, add it here.
 * In the browser console, "[voice] no mp3" messages show any sentence that is still missing.
 */
import { writeFileSync } from 'node:fs';
import { AREAS, GAMES, MODE_LABEL } from '../src/data/games';
import { CATALOGS } from '../src/games/catalog';
import { PARTS } from '../src/games/body';
import { C as COMPARE } from '../src/games/compare';
import { POS } from '../src/games/position';
import { ROUTINES } from '../src/games/habits';
import { W } from '../src/games/weather';
import { PRAISE, TRY_AGAIN, DONE_MSG, NUM_VI, NUM_EN } from '../src/lib/words';
import { T } from '../src/lib/i18n';

const out = new Map<string, { vi: string; en: string }>();
const add = (vi: string, en: string) => out.set(`${vi}|${en}`, { vi, en });
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

add(T.welcome.vi, T.welcome.en); add(T.comingSoon.vi, T.comingSoon.en);
PRAISE.concat([TRY_AGAIN, DONE_MSG]).forEach((l) => add(l.vi, l.en));
Object.values(AREAS).forEach((a) => add(a.vi, a.en));
Object.values(MODE_LABEL).forEach((m) => add(m.vi, m.en));
GAMES.forEach((g) => { add(g.vi, g.en); add(g.shortVi, g.shortEn); });

for (const cat of Object.values(CATALOGS)) {
  add(cat.titleVi, cat.titleEn);
  for (const i of cat.items) { add(i.vi, i.en); const q = cat.ask(i); add(q.vi, q.en); }
}
// counting
for (let n = 0; n <= 20; n++) add(NUM_VI[n], NUM_EN[n]);
for (let n = 1; n <= 20; n++) add(`Có ${n} vật. ${n}!`, `That is ${n}!`);
add('Có bao nhiêu vật nhỉ?', 'How many are there?');
// body
for (const p of PARTS) { add(p.vi, p.en); add(`${cap(p.vi)} của bé đâu nhỉ?`, `Where are the ${p.en}?`); }
// compare
const ER: Record<string, string> = { big: 'bigger', small: 'smaller', long: 'longer', short: 'shorter', more: 'more', less: 'less' };
for (const c of COMPARE) {
  add(c.vi, c.en);
  add(c.kind === 'amt' ? `Bên nào ${c.vi} hơn?` : `Cái nào ${c.vi} hơn?`, `Which one is ${ER[c.key]}?`);
}
// position, pairs
for (const p of POS) { add(`Quả bóng ${p.vi}`, `The ball is ${p.en}`); add(`Quả bóng nào ${p.vi}?`, `Which ball is ${p.en}?`); }
add('Hình nào giống hình này?', 'Which one is the same?');
// habits
for (const r of ROUTINES) { add(r.vi, r.en); add(`${r.vi}: việc nào trước?`, `${r.en}: what comes first?`); r.steps.forEach((s) => add(s.vi, s.en)); }
// weather
W.forEach((w) => add(w.vi, w.en));
// game prompts read aloud on entry
[['Chạm từng vật để đếm nhé', 'Tap each one to count'], ['Chạm vào cơ thể của bé nhé', 'Tap the body parts'], ['Tìm hai hình giống nhau', 'Find two that are the same'],
  ['Ghép các mảnh vào đúng chỗ nhé', 'Put the pieces in place'], ['Chạm để vỡ bong bóng', 'Pop the bubbles'], ['Chọn màu rồi chạm để tô', 'Pick a color and tap to paint'],
  ['Chạm để đổi thời tiết', 'Change the weather'], ['Chạm vào phím đàn nhé', 'Tap the keys'], ['Chạm để học so sánh', 'Tap to compare'],
  ['Quả bóng ở đâu nhỉ?', 'Where is the ball?'], ['Chạm để xem thời tiết', 'Tap the weather']].forEach(([v, e]) => add(v, e));

const lines = [...out.values()];
writeFileSync(new URL('./lines.json', import.meta.url), JSON.stringify(lines, null, 1));
console.log(`${lines.length} lines -> scripts/lines.json`);
