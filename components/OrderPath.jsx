'use client';

import { useState } from 'react';
import { COMMERCIAL_REMODEL } from '@/data/commercialRemodel';

// A restaurant kitchen from above: the same five stations in an old layout and a new one, and the walk one order takes between them
const O = COMMERCIAL_REMODEL.order;
const AT = {
  old: [[110, 90], [770, 270], [270, 280], [690, 90], [450, 180]],
  new: [[110, 90], [290, 90], [470, 90], [650, 90], [790, 190]],
};
const LINE = { old: 'M110 90L770 270L270 280L690 90L450 180L880 180', new: 'M110 90H650L790 190H880' };
const ICON = [
  <><path fill="#dfe7ea" d="M-46 -36H46V36H-46Z" /><path stroke="#8b969c" strokeWidth="4" d="M0 -36V36M-8 -10V10M8 -10V10" /></>,
  <><path fill="#c99d62" d="M-56 -32H56V32H-56Z" /><path fill="#6f9460" d="M22 -14a10 10 0 1 1 20 0a10 10 0 1 1 -20 0M30 12a8 8 0 1 1 16 0a8 8 0 1 1 -16 0" /></>,
  <><path fill="#2a2d30" d="M-56 -32H56V32H-56Z" />{[-38, 38].map((x) => [-15, 15].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="11" stroke="#e8662c" strokeWidth="4" />))}</>,
  <><path fill="#aeb9be" d="M-56 -32H56V32H-56Z" /><circle cx="38" cy="0" r="14" fill="#fff" /><circle cx="-38" cy="0" r="14" fill="#fff" /></>,
  <><path fill="#8a6a35" d="M-46 -32H46V32H-46Z" /><path fill="#f3ead6" d="M24 -18H38V18H24ZM-38 -18H-24V18H-38Z" /></>,
];

export default function OrderPath() {
  const [layout, setLayout] = useState(O.layouts[0]);
  return (
    <div className="cm-order">
      <svg viewBox="0 0 960 370" fill="none" aria-hidden="true">
        <path fill="#e9e4d8" d="M0 0H960V370H0Z" /><path stroke="#d6cfbe" strokeWidth="2" d="M0 74H960M0 148H960M0 222H960M0 296H960M96 0V370M192 0V370M288 0V370M384 0V370M480 0V370M576 0V370M672 0V370M768 0V370M864 0V370" />
        <path stroke="#3c3c3b" strokeWidth="14" d="M880 140V7H7V363H880V222" />
        {ICON.map((icon, i) => <g key={i} className="cm-st" style={{ transform: `translate(${AT[layout.id][i][0]}px, ${AT[layout.id][i][1]}px)` }}>{icon}</g>)}
        <path key={layout.id} className="cm-walk" pathLength="1" stroke={layout.id === 'old' ? '#b9341f' : '#2f7d4f'} strokeWidth="8" strokeLinejoin="round" d={LINE[layout.id]} />
        <path fill={layout.id === 'old' ? '#b9341f' : '#2f7d4f'} d="M876 160L916 180L876 200Z" />
        {AT[layout.id].map(([x, y], i) => <g key={i} className="cm-st" style={{ transform: `translate(${x}px, ${y}px)` }}><circle r="23" fill="#fff" stroke="#3c5164" strokeWidth="5" /><text y="10">{i + 1}</text></g>)}
      </svg>
      <div className="cx-under cm-under">
        <div>
          <fieldset className="lot-set">
            <legend>{O.label}</legend>
            <div>{O.layouts.map((l) => <label key={l.id}><input type="radio" name="cm-layout" className="sr-only" checked={layout.id === l.id} onChange={() => setLayout(l)} /><span>{l.name}</span></label>)}</div>
          </fieldset>
          <p aria-live="polite">{layout.text}</p>
        </div>
        <ol role="list">{O.stops.map((s, i) => <li key={s}><span aria-hidden="true">{i + 1}</span>{s}</li>)}</ol>
      </div>
      <p className="pt-note">{O.note}</p>
    </div>
  );
}
