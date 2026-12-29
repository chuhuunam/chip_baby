import { useEffect } from 'react';
import type { Nav } from '../App';
import { Label } from './Bi';
import { sfx } from '../lib/sfx';
import { speak } from '../lib/voice';
import { DONE_MSG } from '../lib/words';

export function Done({ nav, onAgain }: { nav: Nav; onAgain: () => void }) {
  useEffect(() => { sfx.cheer(); void speak(DONE_MSG); }, []);
  return (
    <div className="done">
      <div className="big">🌟</div>
      <div className="msg"><Label t={DONE_MSG} /></div>
      <div className="row">
        <button className="dbtn" onClick={() => { sfx.tap(); onAgain(); }} aria-label="Again">🔄</button>
        <button className="dbtn go" onClick={() => { sfx.tap(); nav.back(); }} aria-label="Next">➡️</button>
      </div>
    </div>
  );
}
