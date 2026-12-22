'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { PAVERS } from '@/data/pavers';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Pavers and Cement page's planner: the picked pattern and color laid in a driveway, a walkway or a patio seen from above. Once something
// is picked the button carries it to the estimate steps (EstimateStepper reads ?pavers=).
const P = PAVERS.planner;
const U = 20; // one unit; a brick is 2 by 1
const COLS = 24;
const ROWS = 15;

// Every stone as [x, y, width, height] in units, covering the whole drawing
const STONES = {
  herringbone: (() => {
    const out = [];
    for (let i = -20; i < 40; i += 1) {
      for (let j = -14; j < 14; j += 1) {
        const [x, y] = [i - 2 * j, i + 2 * j];
        out.push([x, y, 2, 1], [x, y + 1, 1, 2]);
      }
    }
    return out.filter(([x, y]) => x > -3 && x < COLS && y > -3 && y < ROWS);
  })(),
  running: Array.from({ length: ROWS }, (_, y) => Array.from({ length: 13 }, (__, c) => [c * 2 - (y % 2), y, 2, 1])).flat(),
  basket: Array.from({ length: 8 }, (_, r) => Array.from({ length: 12 }, (__, c) => ((r + c) % 2
    ? [[c * 2, r * 2, 2, 1], [c * 2, r * 2 + 1, 2, 1]]
    : [[c * 2, r * 2, 1, 2], [c * 2 + 1, r * 2, 1, 2]]))).flat(2),
  squares: Array.from({ length: 5 }, (_, r) => Array.from({ length: 8 }, (__, c) => [c * 3, r * 3, 3, 3])).flat(),
  concrete: Array.from({ length: 2 }, (_, r) => Array.from({ length: 3 }, (__, c) => [c * 8, r * 8, 8, 8])).flat(),
};

const SHAPE = {
  driveway: 'M130 62H350V300H130Z',
  walkway: 'M196 62H284C284 130 380 160 380 300H284C284 190 196 160 196 62Z',
  patio: 'M60 62H420V252H60Z',
};

function Ground({ place, pattern, color }) {
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <defs><clipPath id="pv-shape"><path d={SHAPE[place]} /></clipPath></defs>
      <path fill="#5c7358" d="M0 0H480V300H0Z" />
      {[[34, 104], [444, 96], [30, 214], [452, 232]].map(([x, y]) => <g key={y} fill="#46603f"><circle cx={x} cy={y} r="18" /><circle cx={x + 12} cy={y + 14} r="13" /></g>)}
      <g clipPath="url(#pv-shape)">
        <path fill="#e9dfc6" d="M0 0H480V300H0Z" />
        {STONES[pattern].map(([x, y, w, h]) => <rect key={`${x} ${y} ${w}`} x={x * U + 1} y={y * U + 1} width={w * U - 2} height={h * U - 2} fill={color.tones[pattern === 'concrete' ? 0 : (((x * 7 + y * 13 + w) % 3) + 3) % 3]} />)}
      </g>
      <path stroke="#3c4246" strokeWidth="9" d={SHAPE[place]} />
      <path fill="#f3efe4" d="M0 0H480V62H0Z" /><path fill="#a5553c" d="M0 0H480V30H0Z" />
      {place === 'driveway' ? <><path fill="#8b5a33" d="M150 36H330V62H150Z" /><path stroke="#6f4526" strokeWidth="2" d="M195 36V62M240 36V62M285 36V62" /></> : null}
      {place === 'walkway' ? <path fill="#3c5164" d="M216 36H264V62H216Z" /> : null}
      {place === 'patio' ? <><path fill="#9fc0ce" stroke="#3c5164" strokeWidth="4" d="M170 38H310V60H170ZM240 38V60" /><circle cx="330" cy="160" r="28" fill="#c99d62" />{[[330, 112], [330, 208], [282, 160], [378, 160]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 11} y={y - 11} width="22" height="22" rx="4" fill="#fff" stroke="#3c5164" strokeWidth="3" />)}</> : null}
    </svg>
  );
}

export default function PaverPlanner() {
  const [place, setPlace] = useState(P.places[0]);
  const [pattern, setPattern] = useState(P.patterns[0]);
  const [color, setColor] = useState(P.colors[0]);
  const [touched, setTouched] = useState(false);
  const note = `${place.name.toLowerCase()}; ${pattern.name.toLowerCase()}; ${color.name.toLowerCase()}`;
  const query = new URLSearchParams({ service: 'Pavers and cement', ...(touched ? { pavers: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className={name === 'pv-color' ? 'lot-set ep-colors' : 'lot-set'}>
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.tones ? <i style={{ background: o.tones[0] }} aria-hidden="true" /> : null}{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="pv-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="pv-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('pv-place', P.placeLabel, P.places, place, setPlace)}
          {group('pv-pattern', P.patternLabel, P.patterns, pattern, setPattern)}
          {group('pv-color', P.colorLabel, P.colors, color, setColor)}
        </div>
        <div className="lot-plan">
          <Ground place={place.id} pattern={pattern.id} color={color} />
          <p aria-live="polite">{pattern.text} {P.note}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
