import { useEffect } from 'react';
import type { Nav } from '../App';
import { AREAS, type AreaId } from '../data/games';
import { Label } from '../components/Bi';
import { RoundButton } from '../components/RoundButton';
import { T } from '../lib/i18n';
import { speak } from '../lib/voice';
import { sfx } from '../lib/sfx';

const B = import.meta.env.BASE_URL;
const CARDS: { id: AreaId; card: string; art: string; x: number; y: number; w: number; h: number; grad: string; bg: string; bd: string }[] = [
  { id: 'know', card: 'card_learn.png', art: 'art_learn.png', x: 97, y: 343, w: 481, h: 465, grad: 'linear-gradient(180deg,#43C04F,#2FA24A)', bg: '#DDF6CC', bd: '#B6DDA0' },
  { id: 'explore', card: 'card_explore.png', art: 'art_explore.png', x: 603, y: 337, w: 475, h: 471, grad: 'linear-gradient(180deg,#FF9A2E,#F07A0E)', bg: '#FDF1C8', bd: '#EBCF86' },
  { id: 'think', card: 'card_think.png', art: 'art_think.png', x: 1103, y: 345, w: 475, h: 463, grad: 'linear-gradient(180deg,#9A6BE8,#7B3FD6)', bg: '#E8DAFB', bd: '#C2A8F0' }
];

export function Home({ nav }: { nav: Nav }) {
  useEffect(() => { void speak(T.welcome); }, []);
  return (
    <div className="screen" style={{ backgroundImage: `url(${B}art/cleanbg.jpg)` }}>
      <img className="abs" src={`${B}art/sun.png`} style={{ left: 115, top: 10, width: 220, height: 190 }} alt="" />
      <img className="abs float" src={`${B}art/mascot.png`} style={{ left: 215, top: 60, width: 330, height: 296, zIndex: 3 }} alt="" />
      <img className="abs" src={`${B}art/logo.png`} style={{ left: 550, top: 30, width: 720, height: 300 }} alt="ChipBaby" />
      {CARDS.map((c) => (
        <button key={c.id} className="areacard" aria-label={AREAS[c.id].vi}
          style={{ left: c.x, top: c.y, width: c.w, height: c.h }}
          onClick={() => { sfx.tap(); nav.go({ name: 'list', area: c.id }); }}>
          <div className="abs cardbg" style={{ inset: 0, background: c.bg, borderColor: c.bd }} />
          <img className="abs" src={`${B}art/${c.art}`} style={{ left: 20, top: 20, width: c.w - 40, height: 'auto' }} alt="" draggable={false} />
          <div className="areaname" style={{ background: c.grad, top: c.h - 140 }}>
            <div className="n"><Label t={{ vi: AREAS[c.id].vi, en: AREAS[c.id].en }} /></div>
            <div className="s">{AREAS[c.id].subVi}</div>
          </div>
        </button>
      ))}
      <RoundButton src="art/btn_settings.png" label="Settings" onClick={() => nav.go({ name: 'gate' })} style={{ left: 1400, top: 30, width: 130, height: 120 }} />
      <RoundButton src="art/btn_sound.png" label="Sound" onClick={() => void speak(T.welcome)} style={{ left: 1530, top: 30, width: 120, height: 120 }} />
    </div>
  );
}
