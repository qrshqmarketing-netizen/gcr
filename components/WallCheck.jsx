'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { PAINT } from '@/data/paint';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Lifetime Paint page's planner: what the walls are and what the owner has noticed show up on a drawn house front. Once something is
// picked the button carries it to the estimate steps (EstimateStepper reads ?walls=).
const P = PAINT.planner;
const WALL = 'M70 130H410V290H70Z';

function House({ wall, signs }) {
  const has = (id) => signs.includes(id);
  return (
    <svg viewBox="0 0 480 330" fill="none" aria-hidden="true">
      <defs>
        <pattern id="pt-stucco" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M3 4h1M11 2h1M7 9h1M14 11h1M2 14h1" stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" /></pattern>
        <pattern id="pt-wood" width="40" height="16" patternUnits="userSpaceOnUse"><path d="M0 15.5H40" stroke="#fff" strokeOpacity=".32" /></pattern>
        <pattern id="pt-brick" width="36" height="24" patternUnits="userSpaceOnUse"><path d="M0 .5H36M0 12.5H36M9 0V12M27 12V24" stroke="#fff" strokeOpacity=".28" /></pattern>
        <linearGradient id="pt-fade"><stop offset=".3" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".5" /></linearGradient>
      </defs>
      <path className="pt-wall" d={WALL} />
      {wall === 'unsure' ? null : <path d={WALL} fill={`url(#pt-${wall})`} />}
      {has('faded') ? <path d={WALL} fill="url(#pt-fade)" /> : null}
      <path className="pt-roof" d="M44 130L112 56H368L436 130Z" />
      <path className="pt-open" d="M212 290V190H268V290M104 176H172V236H104ZM138 176V236M308 176H376V236H308ZM342 176V236" />
      <path className="pt-ground" d="M10 290H470" />
      {has('cracks') ? <path className="pt-sign" d="M172 176L184 164L181 154L192 142M104 236L94 248L98 260L86 274M268 190L280 178L277 166" /> : null}
      {has('peel') ? <path className="pt-sign pt-flake" d="M206 131L214 150L228 142L238 154L250 131ZM286 131L292 143L304 139L310 131Z" /> : null}
      {has('chalk') ? <><path className="pt-sign pt-flake" d="M184 268V250Q184 246 187 246Q190 246 190 250V244Q190 240 193 240Q196 240 196 244V242Q196 238 199 238Q202 238 202 242V262Q202 274 193 274Q187 274 184 268Z" /><path className="pt-dust" d="M178 280h1M186 283h1M196 281h1M205 278h1M176 270h1M207 268h1" /></> : null}
      {has('hot') ? <path className="pt-sign" d="M322 226Q314 216 322 206T322 186M342 226Q334 216 342 206T342 186M362 226Q354 216 362 206T362 186" /> : null}
    </svg>
  );
}

export default function WallCheck() {
  const [wall, setWall] = useState(P.walls[0]);
  const [signs, setSigns] = useState([]);
  const [touched, setTouched] = useState(false);
  const last = P.signs.find((s) => s.id === signs[signs.length - 1]);
  const names = P.signs.filter((s) => signs.includes(s.id)).map((s) => s.name.toLowerCase()).join(', ');
  const query = new URLSearchParams({ service: 'Painting', ...(touched ? { walls: `${wall.id === 'unsure' ? 'Not sure what they are' : wall.name}${names ? `; ${names}` : ''} (Cool Life)` } : {}) });
  const toggle = (id) => { setSigns((x) => (x.includes(id) ? x.filter((s) => s !== id) : [...x, id])); setTouched(true); };
  return (
    <section className="planner lot" aria-labelledby="pt-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="pt-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          <fieldset className="lot-set">
            <legend>{P.wallLabel}</legend>
            <div>
              {P.walls.map((o) => (
                <label key={o.id}><input type="radio" name="pt-wall" className="sr-only" checked={wall.id === o.id} onChange={() => { setWall(o); setTouched(true); }} /><span>{o.name}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset className="lot-set">
            <legend>{P.signLabel}</legend>
            <div>
              {P.signs.map((o) => (
                <label key={o.id}><input type="checkbox" className="sr-only" checked={signs.includes(o.id)} onChange={() => toggle(o.id)} /><span>{o.name}</span></label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="lot-plan">
          <House wall={wall.id} signs={signs} />
          <p aria-live="polite">{wall.text} {last ? last.text : ''}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
