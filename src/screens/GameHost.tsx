import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { CatalogGame } from '../games/catalog';
import { CountingGame } from '../games/counting';
import { BodyGame } from '../games/body';
import { PairsGame } from '../games/pairs';
import { CompareGame } from '../games/compare';
import { PositionGame } from '../games/position';
import { PuzzleGame } from '../games/puzzle';
import { BubblesGame } from '../games/bubbles';
import { ColoringGame } from '../games/coloring';
import { WeatherGame } from '../games/weather';
import { MusicGame } from '../games/music';
import { HabitsGame } from '../games/habits';

/** Maps game id to its engine. `play` on the feelings game means the question mode. */
export function GameHost({ nav, gameId, mode }: { nav: Nav; gameId: number; mode: Mode }) {
  const k = `${gameId}-${mode}`;
  switch (gameId) {
    case 1: case 2: case 3: case 4: case 7: case 8: return <CatalogGame key={k} nav={nav} gameId={gameId} mode={mode} />;
    case 12: return <CatalogGame key={k} nav={nav} gameId={12} mode={mode === 'learn' ? 'learn' : 'practice'} />;
    case 5: return <CountingGame key={k} nav={nav} mode={mode} />;
    case 6: return <BodyGame key={k} nav={nav} mode={mode} />;
    case 9: return <BubblesGame key={k} nav={nav} />;
    case 10: return <ColoringGame key={k} nav={nav} />;
    case 11: return <WeatherGame key={k} nav={nav} mode={mode} />;
    case 13: return <MusicGame key={k} nav={nav} />;
    case 14: return <HabitsGame key={k} nav={nav} />;
    case 15: return <PairsGame key={k} nav={nav} mode={mode} />;
    case 16: return <CompareGame key={k} nav={nav} mode={mode} />;
    case 17: return <PositionGame key={k} nav={nav} mode={mode} />;
    default: return <PuzzleGame key={k} nav={nav} mode={mode} />;
  }
}
