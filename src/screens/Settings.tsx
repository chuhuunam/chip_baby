import { useState } from 'react';
import type { Nav } from '../App';
import { Label } from '../components/Bi';
import { RoundButton } from '../components/RoundButton';
import { T, type Bi } from '../lib/i18n';
import { resetProgress, setSettings, useSettings, type Settings } from '../lib/settings';

const B = import.meta.env.BASE_URL;

function Seg<K extends keyof Settings>({ k, opts, value }: { k: K; opts: [Settings[K], Bi][]; value: Settings[K] }) {
  return (
    <div className="seg">
      {opts.map(([v, t]) => (
        <button key={String(v)} className={v === value ? 'sel' : ''} onClick={() => setSettings({ [k]: v } as Partial<Settings>)}><Label t={t} /></button>
      ))}
    </div>
  );
}

export function SettingsScreen({ nav }: { nav: Nav }) {
  const s = useSettings();
  const [done, setDone] = useState(false);
  const onoff: [boolean, Bi][] = [[true, T.on], [false, T.off]];
  return (
    <div className="screen" style={{ backgroundImage: `url(${B}art/cleanbg.jpg)` }}>
      <RoundButton src="art/l2_back.png" label="Back" onClick={nav.home} style={{ left: 30, top: 30, width: 125, height: 125 }} />
      <div className="sign"><div className="t" style={{ fontSize: 80, color: '#7b3fd6' }}><Label t={T.settings} /></div></div>
      <div className="panel">
        <div className="row"><span><Label t={T.voiceLang} /></span><Seg k="lang" value={s.lang} opts={[['vi', T.vi], ['en', T.en], ['both', T.both]]} /></div>
        <div className="row"><span><Label t={T.readAloud} /></span><Seg k="voice" value={s.voice} opts={onoff} /></div>
        <div className="row"><span><Label t={T.sfx} /></span><Seg k="sfx" value={s.sfx} opts={onoff} /></div>
        <div className="row"><span><Label t={T.music} /></span><Seg k="music" value={s.music} opts={onoff} /></div>
        <div className="row"><span><Label t={T.volume} /></span>
          <input type="range" min={0} max={1} step={0.1} value={s.volume} onChange={(e) => setSettings({ volume: +e.target.value })} /></div>
        <div className="row"><span><Label t={T.difficulty} /></span><Seg k="difficulty" value={s.difficulty} opts={[['auto', T.auto], ['easy', T.easy], ['medium', T.medium], ['hard', T.hard]]} /></div>
        <div className="row"><span><Label t={T.countMax} /></span><Seg k="countMax" value={s.countMax} opts={[[10, { vi: '10', en: '10' }], [20, { vi: '20', en: '20' }]]} /></div>
        <div className="row"><span><Label t={T.reset} /></span>
          <div className="seg"><button className={done ? 'sel' : ''} onClick={() => { resetProgress(); setDone(true); }}><Label t={done ? T.resetDone : T.resetBtn} /></button></div></div>
      </div>
    </div>
  );
}
