'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { KITCHEN } from '@/data/kitchen';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The kitchen page's planner: one layout (radio) and any number of annoyances (checkboxes). The plan is redrawn for each layout. Once
// something is picked the button carries it to the estimate steps (EstimateStepper reads ?kitchen=).
const K = KITCHEN.layout;

// Seen from above: the room, the counters, where the fridge, sink and range sit, and the walk between them
const PLANS = {
  galley: { room: [30, 74, 420, 192], counters: ['M30 74H450V122H30Z', 'M30 218H450V266H30Z'], fridge: [36, 218, 56, 48], sink: [212, 80, 60, 34], range: [330, 220, 58, 44], walk: 'M64 206L242 134L359 206Z' },
  l: { room: [30, 24, 420, 292], counters: ['M30 24H400V72H78V256H30Z'], fridge: [344, 24, 56, 48], sink: [178, 30, 60, 34], range: [32, 156, 44, 58], walk: 'M372 84L208 84L90 185Z' },
  u: { room: [30, 24, 420, 292], counters: ['M30 24H450V270H402V72H78V270H30Z'], fridge: [402, 214, 48, 56], sink: [210, 30, 60, 34], range: [32, 140, 44, 58], walk: 'M390 242L240 84L90 169Z' },
  island: { room: [30, 24, 420, 292], counters: ['M30 24H450V72H30Z', 'M130 184H350V240H130Z'], fridge: [36, 24, 56, 48], sink: [210, 192, 60, 34], range: [296, 26, 58, 44], walk: 'M64 84L240 172L325 84Z' },
};

function Plan({ id }) {
  const p = PLANS[id];
  const [rx, ry, rw, rh] = p.room;
  const [fx, fy, fw, fh] = p.fridge;
  const [sx, sy, sw, sh] = p.sink;
  const [gx, gy, gw, gh] = p.range;
  return (
    <svg viewBox="0 0 480 340" fill="none" aria-hidden="true">
      <rect className="kt-room" x={rx} y={ry} width={rw} height={rh} />
      {p.counters.map((d) => <path key={d} className="kt-counter" d={d} />)}
      {id === 'island' ? <g className="kt-stool">{[170, 215, 260, 305].map((x) => <circle key={x} cx={x} cy="258" r="11" />)}</g> : null}
      {id === 'l' ? <g className="kt-stool"><circle cx="290" cy="212" r="46" /><circle cx="290" cy="146" r="12" /><circle cx="290" cy="278" r="12" /><circle cx="224" cy="212" r="12" /><circle cx="356" cy="212" r="12" /></g> : null}
      <path className="kt-walk" d={p.walk} />
      <g className="kt-spot">
        <rect x={fx} y={fy} width={fw} height={fh} /><text x={fx + fw / 2} y={fy + fh / 2 + 5}>Fridge</text>
        <rect x={sx} y={sy} width={sw} height={sh} rx="8" /><text x={sx + sw / 2} y={sy + sh / 2 + 5}>Sink</text>
        <rect x={gx} y={gy} width={gw} height={gh} /><text x={gx + gw / 2} y={gy + gh / 2 + 5}>Range</text>
      </g>
    </svg>
  );
}

export default function KitchenPlanner() {
  const [layout, setLayout] = useState(K.layouts[3]);
  const [bugs, setBugs] = useState([]);
  const [touched, setTouched] = useState(false);
  const picked = K.bugs.filter((b) => bugs.includes(b.id));
  const last = K.bugs.find((b) => b.id === bugs[bugs.length - 1]);
  const note = [`${layout.name} layout`, picked.map((b) => b.name.toLowerCase()).join(', ')].filter(Boolean).join('; ');
  const query = new URLSearchParams({ service: 'Kitchen remodeling', ...(touched ? { kitchen: note } : {}) });
  const toggle = (id) => {
    setBugs((x) => (x.includes(id) ? x.filter((b) => b !== id) : [...x, id]));
    setTouched(true);
  };
  return (
    <section className="planner lot" aria-labelledby="kt-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{K.badge}</p>
          <h2 className="h2" id="kt-planner"><Accent text={K.title} accent={K.accent} /></h2>
          <p className="lot-text">{K.text}</p>
          <fieldset className="lot-set">
            <legend>{K.layoutLabel}</legend>
            <div>
              {K.layouts.map((o) => (
                <label key={o.id}>
                  <input type="radio" name="kt-layout" className="sr-only" checked={layout.id === o.id} onChange={() => { setLayout(o); setTouched(true); }} />
                  <span>{o.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="lot-set">
            <legend>{K.bugLabel}</legend>
            <div>
              {K.bugs.map((o) => (
                <label key={o.id}>
                  <input type="checkbox" className="sr-only" checked={bugs.includes(o.id)} onChange={() => toggle(o.id)} />
                  <span>{o.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="lot-plan kt-plan">
          <Plan id={layout.id} />
          <p aria-live="polite">{layout.text} {last ? last.text : K.path}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{K.button}</ArrowButton></div>
    </section>
  );
}
