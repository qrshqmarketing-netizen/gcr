'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { ADU } from '@/data/adu';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// Two questions on the ADU page: who is moving in and which space could be used. The space picks one of the four kinds of ADU and lights it
// up on a drawing of the property. Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?adu=).
const F = ADU.finder;

// The drawing is isometric: x runs along the street, y toward it, z up
const pt = (x, y, z = 0) => `${(300 + (x - y) * 17).toFixed(1)} ${(104 + (x + y) * 9.8 - z * 19).toFixed(1)}`;
const face = (...p) => `M${p.map((a) => pt(...a)).join('L')}Z`;

// A small building with a gable roof whose ridge runs along x
function Building({ x, y, w, d, h, r, className, children }) {
  const X = x + w;
  const Y = y + d;
  const m = y + d / 2;
  return (
    <g className={className}>
      <path d={face([x, Y], [X, Y], [X, Y, h], [x, Y, h])} />
      <path className="iso-side" d={face([X, y], [X, Y], [X, Y, h], [X, m, h + r], [X, y, h])} />
      <path className="iso-roof" d={face([x, Y, h], [X, Y, h], [X, m, h + r], [x, m, h + r])} />
      {children}
    </g>
  );
}
// A door or window on the wall that faces the street
const Front = ({ x, w, y, z = 0, h, className = 'iso-line' }) => <path className={className} d={face([x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h])} />;

export default function AduFinder() {
  const [who, setWho] = useState(F.who[0]);
  const [space, setSpace] = useState(F.spaces[0]);
  const [touched, setTouched] = useState(false);
  const query = new URLSearchParams({ service: 'ADU or garage conversion', ...(touched ? { adu: `${space.type} ${who.short}` } : {}) });
  const on = (id, idle) => (space.id === id ? 'iso-on' : idle);
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} />
            <span>{o.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot adu-finder" aria-labelledby="adu-finder">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{F.badge}</p>
          <h2 className="h2" id="adu-finder"><Accent text={F.title} accent={F.accent} /></h2>
          <p className="lot-text">{F.text}</p>
          {group('adu-who', F.whoLabel, F.who, who, setWho)}
          {group('adu-space', F.spaceLabel, F.spaces, space, setSpace)}
        </div>
        <div className="lot-plan">
          <svg viewBox="14 96 598 352" fill="none" aria-hidden="true">
            <path className="iso-lot" d={face([0, 0], [18, 0], [18, 15], [0, 15])} />
            <path className="iso-street" d={`M${pt(0, 16.2)}L${pt(18, 16.2)}`} />
            <path className="iso-path" d={face([7.3, 12.6], [8.5, 12.6], [8.5, 15], [7.3, 15])} />
            <path className="iso-path" d={face([12.4, 12.6], [16, 12.6], [16, 15], [12.4, 15])} />
            <Building className={on('yard', 'iso-ghost')} x={12} y={0.8} w={5} d={3.6} h={2.1} r={1}>
              <Front x={12.7} w={0.9} y={4.4} h={1.6} /><Front x={14.2} w={2} y={4.4} z={0.6} h={1} />
            </Building>
            <Building className={on('side', 'iso-ghost')} x={0.7} y={8} w={2.9} d={4} h={2} r={0.9}>
              <Front x={1.7} w={0.9} y={12} h={1.6} />
            </Building>
            <Building className="iso-house" x={3.6} y={6.4} w={8.2} d={6.2} h={2.8} r={2.1}>
              {space.id === 'room' ? <Front className="iso-room" x={3.6} w={2.9} y={12.6} h={2.8} /> : null}
              <Front x={4.6} w={0.95} y={12.6} z={space.id === 'room' ? 0 : 0.9} h={space.id === 'room' ? 1.8 : 1.1} />
              <Front x={7.4} w={1} y={12.6} h={1.9} /><Front x={9.4} w={1.6} y={12.6} z={0.9} h={1.1} />
            </Building>
            <Building className={on('garage', 'iso-house')} x={11.8} y={7.8} w={4.8} d={4.8} h={2.3} r={1.2}>
              {space.id === 'garage'
                ? <><Front x={12.5} w={0.95} y={12.6} h={1.7} /><Front x={14} w={1.9} y={12.6} z={0.6} h={1.1} /></>
                : <><Front x={12.4} w={3.6} y={12.6} h={1.7} /><path className="iso-line" d={`M${pt(12.4, 12.6, 0.57)}L${pt(16, 12.6, 0.57)}M${pt(12.4, 12.6, 1.14)}L${pt(16, 12.6, 1.14)}`} /></>}
            </Building>
          </svg>
          <div className="adu-pick" aria-live="polite">
            <p>{F.startLabel}</p>
            <h3>{space.type}</h3>
            <p>{space.text} {who.text}</p>
          </div>
          <p className="adu-rule">{F.note}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{F.button}</ArrowButton></div>
    </section>
  );
}
