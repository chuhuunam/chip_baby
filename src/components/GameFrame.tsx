import { useEffect, type ReactNode } from 'react';
import { speak } from '../lib/voice';
import type { Nav } from '../App';
import { RoundButton } from './RoundButton';
import { Label } from './Bi';
import type { Bi } from '../lib/i18n';

const B = import.meta.env.BASE_URL;

/** Shared chrome for every game: background, back/home, optional prompt pill with replay. */
export function GameFrame({ nav, prompt, onReplay, children, bg = 'gamebg.jpg' }: { nav: Nav; prompt?: Bi; onReplay?: () => void; children: ReactNode; bg?: string }) {
  // Games without their own question flow read the prompt aloud once; the pill replays it.
  useEffect(() => { if (prompt && !onReplay) void speak(prompt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="screen" style={{ backgroundImage: `url(${B}art/${bg})` }}>
      <RoundButton src="art/l2_back.png" label="Back" onClick={nav.back} style={{ left: 30, top: 30, width: 110, height: 110 }} />
      <RoundButton src="art/l2_home.png" label="Home" onClick={nav.home} style={{ right: 30, top: 30, width: 110, height: 110 }} />
      {prompt && (
        <button className="promptpill" onClick={onReplay ?? (() => { if (prompt) void speak(prompt); })} aria-label="Replay">
          <span className="sp">🔊</span><span className="pt"><Label t={prompt} /></span>
        </button>
      )}
      {children}
    </div>
  );
}
