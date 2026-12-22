'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { SOLAR } from '@/data/solar';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Solar Panels page's planner: the roof from above with north at the top and the sun's path to the south; the panels keep clear of a
// tree's shade or a chimney. Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?solar=).
const P = SOLAR.planner;

const grid = (xs, ys, w, h) => ys.flatMap((y) => xs.map((x) => ({ x, y, w, h })));
const ROWS = [142, 170, 198, 226, 254, 282, 310];
const LAYOUT = {
  south: { panels: grid(ROWS, [128, 158], 25, 27), tree: [366, 190], chimney: [212, 142] },
  north: { panels: grid(ROWS, [56, 86], 25, 27), tree: [366, 66], chimney: [212, 70] },
  eastwest: { panels: grid([138, 169, 200, 252, 283, 314], [57, 89, 121, 153], 28, 29), tree: [366, 180], chimney: [276, 100] },
};
LAYOUT.unsure = LAYOUT.south;

function Roof({ face, on, age }) {
  const { panels, tree, chimney } = LAYOUT[face];
  const upright = face === 'eastwest';
  const free = panels.filter(({ x, y, w, h }) => {
    if (on === 'tree') return Math.hypot(x + w / 2 - tree[0], y + h / 2 - tree[1]) > 74;
    if (on === 'chimney') return x + w < chimney[0] || x > chimney[0] + 30 || y + h < chimney[1] || y > chimney[1] + 26;
    return true;
  });
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <path fill="#54694d" d="M0 0H480V300H0Z" />
      <path fill={age === 'older' ? '#7a736b' : '#565c61'} d="M128 48H352V192H128Z" />
      <path stroke="rgb(255 255 255 / 9%)" strokeWidth="2" d={upright ? 'M146 48V192M164 48V192M182 48V192M200 48V192M218 48V192M262 48V192M280 48V192M298 48V192M316 48V192M334 48V192' : 'M128 60H352M128 72H352M128 84H352M128 96H352M128 108H352M128 132H352M128 144H352M128 156H352M128 168H352M128 180H352'} />
      {age === 'older' ? <path fill="#59524a" d="M134 176H156V188H134ZM322 52H346V62H322ZM232 180H252V190H232ZM150 50H168V58H150Z" /> : null}
      <path stroke="#e9e2d2" strokeWidth="5" d={upright ? 'M240 48V192' : 'M128 120H352'} />
      {free.map(({ x, y, w, h }) => <g key={`${x} ${y}`} opacity={face === 'north' ? 0.72 : 1}><rect x={x} y={y} width={w} height={h} fill={face === 'unsure' ? 'none' : '#16294a'} stroke={face === 'unsure' ? '#fff' : '#6f8fc0'} strokeWidth="2" strokeDasharray={face === 'unsure' ? '5 4' : undefined} /></g>)}
      {on === 'chimney' ? <><path fill="#a5553c" stroke="#fff" strokeWidth="3" d={`M${chimney[0] + 3} ${chimney[1]}h24v22h-24Z`} /><circle cx={chimney[0] + 15} cy={chimney[1] + 11} r="5" fill="#3b2219" /></> : null}
      {on === 'tree' ? <><circle cx={tree[0]} cy={tree[1]} r="58" fill="#1f2a1b" fillOpacity=".32" /><g fill="#86a878"><circle cx={tree[0] + 16} cy={tree[1] - 8} r="32" /><circle cx={tree[0] + 34} cy={tree[1] + 18} r="26" /><circle cx={tree[0] + 4} cy={tree[1] + 20} r="24" /></g></> : null}
      <path stroke="#e6c26a" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" d="M452 176Q240 340 28 176" />
      <circle cx="240" cy="258" r="19" fill="#e6c26a" />
      <g transform="translate(46 56)"><circle r="25" fill="#3c3c3b" /><path fill="#e6c26a" d="M0 -20L7 2H-7Z" /><text y="17">N</text></g>
    </svg>
  );
}

export default function SolarPlanner() {
  const [face, setFace] = useState(P.faces[0]);
  const [on, setOn] = useState(P.on[0]);
  const [age, setAge] = useState(P.ages[0]);
  const [touched, setTouched] = useState(false);
  const note = [
    face.id === 'unsure' ? 'not sure which way the roof faces' : `roof faces ${face.name.toLowerCase()}`,
    on.id === 'clear' ? 'nothing on it' : on.name.toLowerCase(),
    age.id === 'unsure' ? 'roof age not known' : `${age.name.toLowerCase()} roof`,
  ].join('; ');
  const query = new URLSearchParams({ service: 'Solar panels', ...(touched ? { solar: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="sl-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="sl-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('sl-face', P.faceLabel, P.faces, face, setFace)}
          {group('sl-on', P.onLabel, P.on, on, setOn)}
          {group('sl-age', P.ageLabel, P.ages, age, setAge)}
        </div>
        <div className="lot-plan sl-roof">
          <Roof face={face.id} on={on.id} age={age.id} />
          <p aria-live="polite">{face.text} {on.text} {P.note}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
