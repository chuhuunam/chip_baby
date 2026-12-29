import { useRef, useState } from 'react';
import type { Nav } from '../App';
import { GameFrame } from '../components/GameFrame';
import { Done } from '../components/Done';
import { Label } from '../components/Bi';
import { burst, shuffle } from '../lib/fx';
import { sfx } from '../lib/sfx';
import { speak, type Line } from '../lib/voice';
import { finished, record } from '../lib/progress';
import { praise, TRY_AGAIN } from '../lib/words';

interface Step extends Line { key: string; emoji: string }
export const ROUTINES: { key: string; vi: string; en: string; steps: Step[] }[] = [
  { key: 'wash', vi: 'Rửa tay', en: 'Wash hands', steps: [
    { key: 'wash1', vi: 'Làm ướt tay', en: 'Wet your hands', emoji: '🚿' }, { key: 'wash2', vi: 'Xoa xà phòng', en: 'Rub with soap', emoji: '🧼' }, { key: 'wash3', vi: 'Lau khô tay', en: 'Dry your hands', emoji: '🧻' }] },
  { key: 'teeth', vi: 'Đánh răng', en: 'Brush teeth', steps: [
    { key: 'teeth1', vi: 'Lấy bàn chải', en: 'Get the toothbrush', emoji: '🪥' }, { key: 'teeth2', vi: 'Chải răng', en: 'Brush your teeth', emoji: '😁' }, { key: 'teeth3', vi: 'Súc miệng', en: 'Rinse your mouth', emoji: '💧' }] },
  { key: 'dress', vi: 'Đi giày', en: 'Put on shoes', steps: [
    { key: 'dress1', vi: 'Lấy giày', en: 'Get your shoes', emoji: '👟' }, { key: 'dress2', vi: 'Xỏ chân vào', en: 'Put your feet in', emoji: '🦶' }, { key: 'dress3', vi: 'Dán lại', en: 'Fasten them', emoji: '✅' }] }
];

/** Tap the steps in the right order; wrong taps just wiggle, nothing is lost. */
export function HabitsGame({ nav }: { nav: Nav }) {
  const [r, setR] = useState(0);
  const [round, setRound] = useState(0);
  const [next, setNext] = useState(0);
  const [done, setDone] = useState(false);
  const [bad, setBad] = useState<string | null>(null);
  const missed = useRef(false);
  const routine = ROUTINES[r];
  const order = useRef(shuffle(routine.steps));
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const reset = (nr: number) => { order.current = shuffle(ROUTINES[nr].steps); setNext(0); setR(nr); setRound((x) => x + 1); missed.current = false; };
  if (done) return <GameFrame nav={nav}><Done nav={nav} onAgain={() => { setDone(false); reset((r + 1) % ROUTINES.length); }} /></GameFrame>;
  const tap = (s: Step) => {
    const idx = routine.steps.indexOf(s);
    if (idx < next) return;
    if (idx === next) {
      sfx.ding(); burst(refs.current[s.key], undefined, 6); void speak(s); setNext(next + 1);
      if (next + 1 === routine.steps.length) { record(14, !missed.current); setTimeout(() => { void speak(praise()); finished(14); setTimeout(() => setDone(true), 1400); }, 1400); }
    } else { sfx.oops(); missed.current = true; setBad(s.key); setTimeout(() => setBad(null), 500); void speak(TRY_AGAIN); }
  };
  return (
    <GameFrame key={round} nav={nav} prompt={{ vi: `${routine.vi}: việc nào trước?`, en: `${routine.en}: what comes first?` }} onReplay={() => void speak({ key: `routine_${routine.key}`, vi: routine.vi, en: routine.en })}>
      <div className="steps">
        {order.current.map((s) => {
          const n = routine.steps.indexOf(s);
          return (
            <button key={s.key} ref={(e) => { refs.current[s.key] = e; }} className={`step ${n < next ? 'ok' : ''} ${bad === s.key ? 'shake' : ''}`} onClick={() => tap(s)}>
              <div style={{ fontSize: 190, lineHeight: 1 }}>{s.emoji}</div>
              <div className="nm"><Label t={s} /></div>
              {n < next && <b className="badge">{n + 1}</b>}
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
}
