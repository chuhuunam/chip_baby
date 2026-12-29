import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Nav } from '../App';
import { GameFrame } from './GameFrame';
import { Done } from './Done';
import { burst } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak, type Line } from '../lib/voice';
import { getLevel, record, finished } from '../lib/progress';
import { praise, TRY_AGAIN } from '../lib/words';

export interface Option { id: string; node: ReactNode; say?: Line }
export interface Round { prompt: Line; options: Option[]; answer: string; scene?: ReactNode }

/** Shared practice engine: one question per round, 2-4 big choices, no penalties, adaptive level. */
export function Quiz({ nav, gameId, rounds = 5, make }: { nav: Nav; gameId: number; rounds?: number; make: (level: number) => Round }) {
  const [n, setN] = useState(0);
  const [round, setRound] = useState<Round>(() => make(getLevel(gameId)));
  const [wrong, setWrong] = useState<string[]>([]);
  const [okId, setOkId] = useState<string | null>(null);
  const [shake, setShake] = useState<string | null>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const timer = useRef(0);

  const ask = useCallback((r: Round) => { void speak(r.prompt); }, []);
  useEffect(() => { ask(round); return () => clearTimeout(timer.current); }, [round, ask]);

  const tap = (o: Option) => {
    if (okId) return;
    if (o.id === round.answer) {
      sfx.ding(); burst(refs.current[o.id]); setOkId(o.id);
      record(gameId, wrong.length === 0);
      void speak(praise());
      timer.current = window.setTimeout(() => {
        setOkId(null); setWrong([]);
        if (n + 1 >= rounds) { finished(gameId); setN(rounds); } else { setN(n + 1); setRound(make(getLevel(gameId))); }
      }, 1700);
    } else {
      sfx.oops(); setShake(o.id); setTimeout(() => setShake(null), 500);
      setWrong((w) => [...w, o.id]); void speak(TRY_AGAIN);
    }
  };

  if (n >= rounds) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { setN(0); setWrong([]); setRound(make(getLevel(gameId))); }} /></GameFrame>;
  const cnt = round.options.length;
  const size = cnt >= 4 ? 300 : 360;
  return (
    <GameFrame nav={nav} prompt={round.prompt} onReplay={() => ask(round)}>
      <div className="dots">{Array.from({ length: rounds }, (_, i) => <i key={i} className={i < n ? 'on' : i === n ? 'cur' : ''} />)}</div>
      {round.scene && <div className="scene">{round.scene}</div>}
      <div className="choices" style={{ top: round.scene ? 520 : 300 }}>
        {round.options.map((o) => (
          <button key={o.id} ref={(e) => { refs.current[o.id] = e; }} disabled={wrong.includes(o.id)}
            className={`choice ${okId === o.id ? 'ok' : ''} ${shake === o.id ? 'shake' : ''} ${wrong.includes(o.id) ? 'miss' : ''}`}
            style={{ width: size, height: round.scene ? 330 : size }} onClick={() => tap(o)}>{o.node}</button>
        ))}
      </div>
    </GameFrame>
  );
}
