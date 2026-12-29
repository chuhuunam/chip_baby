import { getSettings } from './settings';

/**
 * Voice: plays pre-generated mp3 at public/audio/<lang>/<key>.mp3 when it exists,
 * otherwise falls back to the browser's Web Speech API.
 */
let token = 0;
let current: HTMLAudioElement | null = null;

export function stopVoice() {
  token++;
  current?.pause();
  current = null;
  try { speechSynthesis.cancel(); } catch { /* unsupported */ }
}

function playMp3(url: string, volume: number): Promise<boolean> {
  return new Promise((resolve) => {
    const el = new Audio(url);
    el.volume = volume;
    current = el;
    el.onended = () => resolve(true);
    el.onerror = () => resolve(false);
    el.play().catch(() => resolve(false));
  });
}

function playTts(text: string, lang: string, volume: number): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = 0.85; u.pitch = 1.2; u.volume = volume;
    const v = speechSynthesis.getVoices().find((x) => x.lang.replace('_', '-').toLowerCase().startsWith(lang.slice(0, 2)));
    if (v) u.voice = v;
    u.onend = u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}

export interface Line { key: string; vi: string; en: string }

/** Speak a line in the configured voice language(s). Resolves when done. */
export async function speak(line: Line): Promise<void> {
  const s = getSettings();
  stopVoice();
  if (!s.voice) return;
  const my = token;
  const langs: ('vi' | 'en')[] = s.lang === 'both' ? ['vi', 'en'] : [s.lang];
  for (const l of langs) {
    if (my !== token) return;
    const ok = await playMp3(`${import.meta.env.BASE_URL}audio/${l}/${line.key}.mp3`, s.volume);
    if (!ok && my === token) await playTts(line[l], l === 'vi' ? 'vi-VN' : 'en-US', s.volume);
  }
}
