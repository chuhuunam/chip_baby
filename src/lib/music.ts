import { getSettings, subscribeSettings } from './settings';

/** Background music loop (public/audio/bgm.mp3). Starts after the first tap (browser rule), obeys the settings switch. */
let el: HTMLAudioElement | null = null;
let unlocked = false;
let inGame = false;

/** Music plays on menu screens only; it stops inside games so the voice is easy to hear. */
export function setMusicInGame(v: boolean) { inGame = v; sync(); }

function sync() {
  const s = getSettings();
  if (!unlocked) return;
  if (!el) { el = new Audio(`${import.meta.env.BASE_URL}audio/bgm.mp3`); el.loop = true; }
  el.volume = Math.min(1, 0.3 * s.volume);
  if (s.music && !inGame && !document.hidden) void el.play().catch(() => { /* no file or blocked */ });
  else el.pause();
}

export function initMusic() {
  addEventListener('pointerdown', () => { unlocked = true; sync(); }, { once: true });
  subscribeSettings(sync);
  document.addEventListener('visibilitychange', sync);
}
