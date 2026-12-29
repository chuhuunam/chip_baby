import type { Nav } from '../App';
import { AREAS, GAMES, type AreaId } from '../data/games';
import { Label } from '../components/Bi';
import { RoundButton } from '../components/RoundButton';
import { speak } from '../lib/voice';
import { sfx } from '../lib/sfx';

const B = import.meta.env.BASE_URL;
const TINTS = ['#FDD3E1', '#CFE4FA', '#D7F1C2', '#E4D6FA', '#D4F2C4', '#F9D8F0', '#FDE6B8', '#C8F0E2'];

export function GameList({ nav, area }: { nav: Nav; area: AreaId }) {
  const a = AREAS[area];
  const games = GAMES.filter((g) => g.area === area);
  const cols = games.length > 6 ? 4 : 3;
  const rows = Math.ceil(games.length / cols);
  const gx = 40, gy = 36, left = 75, top = 268, totalW = 1672 - 2 * left, totalH = 941 - top - 50;
  const cw = (totalW - gx * (cols - 1)) / cols, ch = (totalH - gy * (rows - 1)) / rows;
  return (
    <div className="screen" style={{ backgroundImage: `url(${B}art/cleanbg.jpg)` }}>
      <RoundButton src="art/l2_back.png" label="Back" onClick={nav.back} style={{ left: 30, top: 30, width: 125, height: 125 }} />
      <RoundButton src="art/l2_home.png" label="Home" onClick={nav.home} style={{ right: 30, top: 30, width: 125, height: 125 }} />
      <img className="abs" src={`${B}art/girl_point.png`} style={{ left: 200, top: 52, width: 310, height: 217, zIndex: 2 }} alt="" />
      <div className="sign" style={{ borderColor: '#b9783a' }}>
        <div className="t" style={{ color: a.color }}><Label t={{ vi: a.vi, en: a.en }} /></div>
      </div>
      {games.map((g, i) => {
        const x = left + (i % cols) * (cw + gx), y = top + Math.floor(i / cols) * (ch + gy);
        return (
          <button key={g.id} className="gamecard" style={{ left: x, top: y, width: cw, height: ch }}
            onClick={() => { sfx.tap(); void speak({ key: `game${g.id}`, vi: g.vi, en: g.en }); nav.go(g.modes.length === 1 ? { name: 'game', game: g.id, mode: g.modes[0] } : { name: 'mode', game: g.id }); }}>
            <div className="inner" style={{ background: TINTS[i % TINTS.length] }}>
              {g.art ? <img src={`${B}${g.art}`} alt="" draggable={false} style={{ height: ch - 120 }} /> : <div className="emoji" style={{ fontSize: ch - 190 }}>{g.emoji}</div>}
            </div>
            <div className="cap"><Label t={{ vi: g.shortVi, en: g.shortEn }} /></div>
          </button>
        );
      })}
    </div>
  );
}
