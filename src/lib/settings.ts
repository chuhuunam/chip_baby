import { useSyncExternalStore } from 'react';

export type Lang = 'vi' | 'en' | 'both';
export interface Settings {
  lang: Lang;
  voice: boolean;
  sfx: boolean;
  music: boolean;
  volume: number; // 0..1
  difficulty: 'auto' | 'easy' | 'medium' | 'hard';
  countMax: 10 | 20;
}

const KEY = 'chipbaby.settings.v1';
const defaults: Settings = { lang: 'both', voice: true, sfx: true, music: true, volume: 1, difficulty: 'auto', countMax: 10 };

function load(): Settings {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return defaults;
  }
}

let state = load();
const subs = new Set<() => void>();

export const getSettings = () => state;
export function setSettings(patch: Partial<Settings>) {
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
  subs.forEach((f) => f());
}
export function subscribeSettings(f: () => void) { subs.add(f); return () => subs.delete(f); }
export function useSettings(): Settings {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, getSettings);
}

/** Clears progress and saved drawings, keeps settings. */
export function resetProgress() {
  Object.keys(localStorage).filter((k) => k.startsWith('chipbaby.') && k !== KEY).forEach((k) => localStorage.removeItem(k));
  indexedDB.deleteDatabase('chipbaby-art');
}
