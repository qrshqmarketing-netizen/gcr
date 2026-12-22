'use client';

import { useState } from 'react';
import { PATIO } from '@/data/patio';

// The three covers side by side under the same sky: noon sun, rain or night
const W = PATIO.weather;
const SKY = { sun: '#8fb4c4', rain: '#6f8390', night: '#1c2836' };
const GROUND = { sun: '#d8cbae', rain: '#8d8778', night: '#3d3a35' };
const SHADE = { sun: '#7d7461', rain: '#a39b88', night: '#33302c' };
const SLATS = [0, 1, 2, 3, 4, 5, 6];

function Scene({ cover, mode }) {
  const open = cover === 'lattice';
  const lit = cover === 'insulated' && mode !== 'sun';
  return (
    <svg viewBox="0 0 320 260" fill="none" aria-hidden="true">
      <path fill={SKY[mode]} d="M0 0H320V260H0Z" /><path fill={GROUND[mode]} d="M0 214H320V260H0Z" />
      {mode === 'sun' ? <circle cx="160" cy="30" r="17" fill="#f3cf6b" /> : null}
      {mode === 'night' ? <><path fill="#f4ecd2" d="M262 18A20 20 0 1 0 280 46A16 16 0 0 1 262 18Z" />{[[40, 26], [92, 44], [140, 18], [186, 48], [222, 24]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill="#fff" />)}{open ? [[74, 112], [128, 126], [178, 108], [236, 122]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill="#fff" />) : null}</> : null}
      {lit ? <path fill="#ffdf8c" fillOpacity=".3" d="M100 102L46 214H274L220 102Z" /> : null}
      {open && mode === 'sun' ? SLATS.map((i) => <path key={i} fill={SHADE.sun} d={`M${44 + i * 34} 214h17v24h-17Z`} />) : null}
      {!open ? <path fill={SHADE[mode]} d="M38 214H282V238H38Z" /> : null}
      {mode === 'sun' ? <path stroke="#f3cf6b" strokeWidth="4" d={open ? 'M69 96V206M103 96V206M137 96V206M171 96V206M205 96V206M239 96V206M273 96V206' : 'M69 54V72M115 50V72M205 50V72M251 54V72'} /> : null}
      {mode === 'rain' ? <path stroke="#dbe6ec" strokeWidth="3" strokeLinecap="round" d={[14, 48, 86, 126, 168, 208, 250, 300].flatMap((x, i) => [18, 48, ...(open || x < 24 || x > 290 ? [108, 142, 176] : [])].map((y) => `M${x} ${y + (i % 2) * 9}l-4 13`)).join('')} /> : null}
      <path fill="#f5f2ea" d="M40 88H52V214H40ZM268 88H280V214H268Z" />
      {cover === 'solid' ? <><path fill="#c99d62" d="M24 76H296V90H24Z" /><path stroke="#a87f48" strokeWidth="2" d="M34 81H120M150 85H280" /></> : null}
      {cover === 'insulated' ? <><path fill="#fff" d="M24 66H296V92H24Z" /><path stroke="#c9ced1" strokeWidth="2" d="M24 79H296" /><path stroke="#fff" strokeWidth="5" strokeLinecap="round" d="M160 92V108M128 110H192" /><path fill={lit ? '#ffdf8c' : '#eee7d3'} d="M92 92H112L118 102H86ZM208 92H228L234 102H202Z" /></> : null}
      {open ? <><path fill="#b98b50" d="M24 86H296V94H24Z" />{SLATS.map((i) => <path key={i} fill="#dcb47a" d={`M${44 + i * 34} 70h17v16h-17Z`} />)}</> : null}
      <path stroke={mode === 'night' ? '#c5a273' : '#7c5a30'} strokeWidth="7" strokeLinecap="round" d="M118 182H202M134 186V222M186 186V222" />
    </svg>
  );
}

export default function CoverWeather() {
  const [mode, setMode] = useState(W.modes[0]);
  return (
    <div className="pc-weather">
      <fieldset className="lot-set">
        <legend>{W.label}</legend>
        <div>{W.modes.map((m) => <label key={m.id}><input type="radio" name="pc-mode" className="sr-only" checked={mode.id === m.id} onChange={() => setMode(m)} /><span>{m.name}</span></label>)}</div>
      </fieldset>
      <ul aria-live="polite">
        {W.covers.map((c) => <li key={c.id}><Scene cover={c.id} mode={mode.id} /><h3>{c.name}</h3><p>{c[mode.id]}</p></li>)}
      </ul>
    </div>
  );
}
