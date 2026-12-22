'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { SIDING } from '@/data/siding';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Siding Replacement page's planner: a piece of wall in vinyl, stucco or half of each, with what's been noticed drawn on it. Once
// something is picked the button carries it to the estimate steps (EstimateStepper reads ?siding=).
const P = SIDING.planner;
const DOTS = Array.from({ length: 150 }, (_, i) => [(i * i * 31 + i * 17) % 480, (i * 2) % 300 + ((i * 7) % 5)]);

function Wall({ now, sign }) {
  const tired = sign === 'faded';
  const from = { vinyl: 480, stucco: 0, unsure: 240 }[now]; // vinyl fills the wall up to here, stucco the rest
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <defs><clipPath id="sd-v"><path d={`M0 0H${from}V300H0Z`} /></clipPath><clipPath id="sd-s"><path d={`M${from} 0H480V300H${from}Z`} /></clipPath></defs>
      <g clipPath="url(#sd-v)">
        <path fill={tired ? '#b9bfb8' : '#a9c0c4'} d="M0 0H480V300H0Z" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} fill={tired ? '#8d948d' : '#7f9ba1'} d={`M0 ${i * 30 + 25}H480V${i * 30 + 30}H0Z`} />)}
      </g>
      <g clipPath="url(#sd-s)">
        <path fill={tired ? '#c9c1ae' : '#e8d9b8'} d="M0 0H480V300H0Z" />
        {DOTS.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="2.6" fill={tired ? '#ada592' : '#cfbd95'} />)}
      </g>
      {from === 240 ? <path fill="#fff" d="M235 0H245V300H235Z" /> : null}
      <path fill="#fff" d="M176 62H304V198H176Z" /><path fill="#3c5164" d="M188 74H236V186H188ZM244 74H292V186H244Z" /><path fill="#fff" d="M166 196H314V208H166Z" />
      {sign === 'cracks' ? <><path stroke="#4a3a2c" strokeWidth="4" strokeLinejoin="round" d="M304 62L326 44L334 24L356 12L364 0" /><path stroke="#4a3a2c" strokeWidth="4" strokeLinejoin="round" d="M176 206L150 226L146 244L118 258L108 284L92 300" /></> : null}
      {sign === 'missing' ? <><path fill="#7a5a3a" stroke="#4a3a2c" strokeWidth="3" d={now === 'stucco' ? 'M346 210L372 196L418 204L440 230L420 262L376 266L350 246Z' : 'M330 210H456V240H330Z'} /><path stroke="#a9845a" strokeWidth="3" d="M366 214V236M396 214V236M424 214V236" /><path fill="#7a5a3a" stroke="#4a3a2c" strokeWidth="3" d={now === 'stucco' ? 'M50 104L84 96L112 116L98 146L62 144Z' : 'M34 90H128V120H34Z'} /></> : null}
      {sign === 'damp' ? <g fill="#6b5334"><path fillOpacity=".34" d="M168 208H312L306 258Q300 274 292 256L286 236L274 288Q266 300 258 284L250 240L238 262Q230 274 224 258L218 236L204 276Q196 288 190 270Z" /><path fillOpacity=".34" d="M340 0H470L462 60Q454 78 444 58L436 34L424 92Q414 108 406 88L398 36L386 58Q376 74 368 54Z" /></g> : null}
      {tired ? <g fill="#5f5a4c" fillOpacity=".32"><path d="M172 208H182V276L177 292L172 276ZM298 208H308V256L303 276L298 256ZM236 208H242V244L239 258L236 244Z" /><path d="M0 272Q120 256 240 276T480 268V300H0Z" /></g> : null}
    </svg>
  );
}

export default function SidingPlanner() {
  const [now, setNow] = useState(P.now[0]);
  const [sign, setSign] = useState(P.signs[0]);
  const [touched, setTouched] = useState(false);
  const note = `${now.id === 'unsure' ? 'not sure what it is' : now.name.toLowerCase()}; ${sign.name.toLowerCase()}`;
  const query = new URLSearchParams({ service: 'Windows or siding', ...(touched ? { siding: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="sd-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="sd-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('sd-now', P.nowLabel, P.now, now, setNow)}
          {group('sd-sign', P.signLabel, P.signs, sign, setSign)}
        </div>
        <div className="lot-plan">
          <Wall now={now.id} sign={sign.id} />
          <p aria-live="polite">{sign[now.id]}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
