import type { Nav } from '../App';
import { GAMES, MODE_LABEL } from '../data/games';
import { Label } from '../components/Bi';
import { RoundButton } from '../components/RoundButton';
import { T } from '../lib/i18n';
import { speak } from '../lib/voice';
import { sfx } from '../lib/sfx';

const B = import.meta.env.BASE_URL;
const BG = { learn: 'linear-gradient(160deg,#ffcf5c,#ff9f1c)', practice: 'linear-gradient(160deg,#b79cff,#7b5cf0)', play: 'linear-gradient(160deg,#7dc2ff,#3d8fff)' };

export function ModePick({ nav, gameId }: { nav: Nav; gameId: number }) {
  const g = GAMES.find((x) => x.id === gameId)!;
  return (
    <div className="screen" style={{ backgroundImage: `url(${B}art/cleanbg.jpg)` }}>
      <RoundButton src="art/l2_back.png" label="Back" onClick={nav.back} style={{ left: 30, top: 30, width: 125, height: 125 }} />
      <RoundButton src="art/l2_home.png" label="Home" onClick={nav.home} style={{ right: 30, top: 30, width: 125, height: 125 }} />
      <div className="sign"><div className="t" style={{ fontSize: 80 }}><Label t={{ vi: g.shortVi, en: g.shortEn }} /></div></div>
      <div className="abs" style={{ left: 0, right: 0, top: 270, textAlign: 'center', fontSize: 56, fontWeight: 800 }}><Label t={T.chooseMode} /></div>
      <div className="modes">
        {g.modes.map((m) => (
          <button key={m} className="modebtn" style={{ background: BG[m] }}
            onClick={() => { sfx.tap(); void speak({ key: `mode_${m}`, vi: MODE_LABEL[m].vi, en: MODE_LABEL[m].en }); nav.go({ name: 'game', game: g.id, mode: m }); }}>
            <div className="e">{MODE_LABEL[m].emoji}</div>
            <div className="l"><Label t={MODE_LABEL[m]} /></div>
          </button>
        ))}
      </div>
    </div>
  );
}
