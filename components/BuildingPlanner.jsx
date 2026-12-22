'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Commercial Exterior Painting page's planner: the kind of building and who uses it, drawn from the street. Once something is picked
// the button carries it to the estimate steps (EstimateStepper reads ?building=).
const P = COMMERCIAL_PAINT.planner;

const Person = ({ x, y = 244, c }) => <g transform={`translate(${x} ${y})`}><circle cy="-40" r="7" fill="#f1d3b3" /><path fill={c} d="M-8 -31H8L10 -10H5V2H-5V-10H-10Z" /></g>;
const Car = ({ x, c }) => <g transform={`translate(${x} 250)`}><path fill={c} d="M0 14Q0 2 12 0L22 -14H54L66 0Q80 2 80 14V20H0Z" /><path fill="#cfe0e6" d="M26 -9H37V0H20ZM41 -9H51L58 0H41Z" /><circle cx="18" cy="20" r="8" fill="#26282a" /><circle cx="62" cy="20" r="8" fill="#26282a" /></g>;

const BUILDING = {
  office: <><path fill="#ddd2bc" d="M90 40H390V244H90Z" />{[58, 108, 158].map((y) => <path key={y} fill="#5d7f92" d={`M108 ${y}H372V${y + 30}H108Z`} />)}<path stroke="#ddd2bc" strokeWidth="6" d="M160 50V190M212 50V190M268 50V190M320 50V190" /><path fill="#3c5164" d="M208 202H272V244H208Z" /><path stroke="#fff" strokeWidth="3" d="M240 202V244" /></>,
  shop: <><path fill="#e2c9a0" d="M70 104H410V244H70Z" /><path fill="#8a5a33" d="M60 92H420V108H60Z" /><path fill="#5d7f92" d="M92 164H206V236H92ZM274 164H388V236H274Z" /><path fill="#3c5164" d="M216 160H264V244H216Z" />{Array.from({ length: 10 }, (_, i) => <path key={i} fill={i % 2 ? '#fff' : '#b9694a'} d={`M${80 + i * 32} 132h32l-3 26h-32Z`} />)}</>,
  industrial: <><path fill="#c8cdcb" d="M50 116L130 72V116L210 72V116L290 72V116H430V244H50Z" /><path stroke="#aeb5b3" strokeWidth="3" d="M80 122V244M110 122V244M140 122V244M170 122V244M200 122V244M400 122V244" /><path fill="#7d868a" d="M222 160H296V244H222ZM310 160H384V244H310Z" /><path stroke="#a9b2b6" strokeWidth="3" d="M222 176H296M222 192H296M222 208H296M222 224H296M310 176H384M310 192H384M310 208H384M310 224H384" /><path fill="#3c5164" d="M150 186H184V244H150Z" /></>,
  apartments: <><path fill="#d8bfa2" d="M80 28H400V244H80Z" />{[44, 96, 148].map((y) => [100, 176, 252, 328].map((x) => <g key={`${x}${y}`}><path fill="#5d7f92" d={`M${x} ${y}h52v34h-52Z`} /><path stroke="#3c3c3b" strokeWidth="3" d={`M${x - 4} ${y + 24}h60v14h-60ZM${x + 8} ${y + 24}v14M${x + 20} ${y + 24}v14M${x + 32} ${y + 24}v14M${x + 44} ${y + 24}v14`} /></g>))}<path fill="#3c5164" d="M216 200H264V244H216Z" /></>,
};

const WHO = {
  customers: <><Person x={226} c="#b9694a" /><Person x={250} c="#4c7f8a" /><Person x={300} y={262} c="#8a6a35" /><Person x={174} y={260} c="#6b5b84" /></>,
  tenants: <><Person x={240} c="#4c7f8a" /><path fill="#b9694a" d="M296 244H322V264H296ZM322 252H334V264H322Z" /><g fill="#7fa06b"><circle cx="124" cy="240" r="13" /><circle cx="362" cy="240" r="13" /></g><path fill="#a5553c" d="M114 246H134L131 262H117ZM352 246H372L369 262H355Z" /></>,
  staff: <><Car x={76} c="#c9961a" /><Car x={324} c="#eef2f3" /><Person x={238} c="#3f7a63" /></>,
  empty: <g><path stroke="#fff" strokeWidth="5" d="M296 226V272M364 226V272" /><path fill="#fff" d="M282 196H378V234H282Z" /><text x="330" y="221">{P.lease}</text></g>,
};

export default function BuildingPlanner() {
  const [type, setType] = useState(P.types[0]);
  const [who, setWho] = useState(P.who[0]);
  const [touched, setTouched] = useState(false);
  const note = `${type.name.toLowerCase()}; ${who.id === 'empty' ? 'empty' : `used by ${who.id === 'staff' ? 'staff' : who.name.toLowerCase()}`}; exterior painting`;
  const query = new URLSearchParams({ service: 'Commercial project', ...(touched ? { building: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="cx-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="cx-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('cx-type', P.typeLabel, P.types, type, setType)}
          {group('cx-who', P.whoLabel, P.who, who, setWho)}
        </div>
        <div className="lot-plan cx-building">
          <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
            <path fill="#7f9fae" d="M0 0H480V300H0Z" /><path fill="#8b8f8d" d="M0 244H480V300H0Z" /><path fill="#b5b8b4" d="M0 244H480V252H0Z" />
            {BUILDING[type.id]}{WHO[who.id]}
          </svg>
          <p aria-live="polite">{who.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
