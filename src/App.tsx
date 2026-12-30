import { useEffect, useState } from 'react';
import { Stage } from './components/Stage';
import { Home } from './screens/Home';
import { GameList } from './screens/GameList';
import { ModePick } from './screens/ModePick';
import { GameHost } from './screens/GameHost';
import { ParentGate } from './screens/ParentGate';
import { SettingsScreen } from './screens/Settings';
import { stopVoice } from './lib/voice';
import { setMusicInGame } from './lib/music';
import type { AreaId, Mode } from './data/games';

export type Route =
  | { name: 'home' }
  | { name: 'list'; area: AreaId }
  | { name: 'mode'; game: number }
  | { name: 'game'; game: number; mode: Mode }
  | { name: 'gate' }
  | { name: 'settings' };

export interface Nav { go: (r: Route) => void; back: () => void; home: () => void }

/** Deep link for testing, e.g. #list/know, #mode/1, #settings. Always starts from home underneath. */
function initialStack(): Route[] {
  const [n, arg, arg2] = location.hash.replace('#', '').split('/');
  const base: Route[] = [{ name: 'home' }];
  if (n === 'list' && arg) base.push({ name: 'list', area: arg as AreaId });
  if (n === 'mode' && arg) base.push({ name: 'mode', game: +arg });
  if (n === 'game' && arg) base.push({ name: 'game', game: +arg, mode: (arg2 || 'learn') as Mode });
  if (n === 'gate') base.push({ name: 'gate' });
  if (n === 'settings') base.push({ name: 'settings' });
  return base;
}

export function App() {
  const [stack, setStack] = useState<Route[]>(() => initialStack());
  const route = stack[stack.length - 1];
  const nav: Nav = {
    go: (r) => { stopVoice(); setStack((s) => [...s, r]); },
    back: () => { stopVoice(); setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)); },
    home: () => { stopVoice(); setStack([{ name: 'home' }]); }
  };
  useEffect(() => { setMusicInGame(route.name === 'game'); }, [route.name]);
  useEffect(() => {
    const stop = () => document.hidden && stopVoice();
    document.addEventListener('visibilitychange', stop);
    const noMenu = (e: Event) => e.preventDefault();
    document.addEventListener('contextmenu', noMenu);
    return () => { document.removeEventListener('visibilitychange', stop); document.removeEventListener('contextmenu', noMenu); };
  }, []);

  return (
    <Stage>
      {route.name === 'home' && <Home nav={nav} />}
      {route.name === 'list' && <GameList nav={nav} area={route.area} />}
      {route.name === 'mode' && <ModePick nav={nav} gameId={route.game} />}
      {route.name === 'game' && <GameHost nav={nav} gameId={route.game} mode={route.mode} />}
      {route.name === 'gate' && <ParentGate nav={nav} />}
      {route.name === 'settings' && <SettingsScreen nav={nav} />}
    </Stage>
  );
}
