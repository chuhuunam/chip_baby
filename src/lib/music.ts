import { getSettings, subscribeSettings } from './settings';

/** Background music loop (public/audio/bgm.mp3). Starts after the first tap (browser rule), obeys the settings switch. */
let el: HTMLAudioElement | null = null;
let unlocked = false;

function sync() {
  const s = getSettings();
  if (!unlocked) return;
  if (!el) { el = new Audio(`${import.meta.env.BASE_URL}audio/bgm.mp3`); el.loop = true; }
  el.volume = Math.min(1, 0.3 * s.volume);
  if (s.music && !document.hidden) void el.play().catch(() => { /* no file or blocked */ });
  else el.pause();
}

export function initMusic() {
  addEventListener('pointerdown', () => { unlocked = true; sync(); }, { once: true });
  subscribeSettings(sync);
  document.addEventListener('visibilitychange', sync);
}
