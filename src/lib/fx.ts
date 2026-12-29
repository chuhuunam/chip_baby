/** Star burst at an element, positioned inside the scaled stage. */
export function burst(el: Element | null, list = ['⭐', '✨', '💖', '🌟'], n = 9) {
  const stage = document.querySelector('.stage') as HTMLElement | null;
  if (!el || !stage) return;
  const sr = stage.getBoundingClientRect(), r = el.getBoundingClientRect();
  const k = sr.width / 1672;
  const cx = (r.left + r.width / 2 - sr.left) / k, cy = (r.top + r.height / 2 - sr.top) / k;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.className = 'fx'; s.textContent = list[Math.floor(Math.random() * list.length)];
    s.style.left = cx + 'px'; s.style.top = cy + 'px'; stage.appendChild(s);
    const a = Math.random() * Math.PI * 2, d = 110 + Math.random() * 170;
    s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d - 70}px)) scale(1.2)`, opacity: 0 }], { duration: 900, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
export const rnd = (n: number) => Math.floor(Math.random() * n);
export function shuffle<T>(a: T[]): T[] { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; }
export const pick = <T,>(a: T[], n: number): T[] => shuffle(a).slice(0, n);
