'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { RETROFIT } from '@/data/retrofit';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Earthquake Retrofitting page's planner: age and what is under the floor redraw a cut through the house, with gold rings on the places
// we look at first. Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?retrofit=).
const P = RETROFIT.planner;

function Cut({ age, base }) {
  const slab = base === 'slab';
  const floor = slab ? 200 : 140;
  const joint = slab ? 200 : 196;
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <path fill="#5a4c3a" d="M0 232H480V300H0Z" /><path stroke="#8a7657" strokeWidth="3" d="M0 232H480" />
      <path className="eq-wall" d={`M90 78V${floor}H390V78M70 86L240 18L410 86`} />
      <path className="eq-wall" d={`M212 ${floor}V${floor - 56}H250V${floor}M126 ${floor - 54}H172V${floor - 20}H126ZM300 ${floor - 54}H346V${floor - 20}H300Z`} />
      {slab ? <path fill="#b9b9b5" d="M76 200H404V262H366V226H114V262H76Z" /> : null}
      {base === 'raised' ? (
        <>
          <path fill="#c99d62" d="M84 140H396V152H84ZM90 152H108V196H90ZM372 152H390V196H372ZM196 152H212V214H196ZM268 152H284V214H268Z" />
          <path fill="#b9b9b5" d="M78 196H120V264H78ZM360 196H402V264H360ZM186 214H222L230 240H178ZM258 214H294L302 240H250Z" />
        </>
      ) : null}
      {base === 'unsure' ? <><path className="eq-dash" d="M84 140H396V262H84Z" /><text x="240" y="216">?</text></> : null}
      {base !== 'unsure' ? [99, 381].map((x) => (
        <g key={x}>
          <path className={age === 'new' ? 'eq-bolt' : 'eq-bolt none'} d={`M${x} ${joint - 14}V${joint + 26}M${x - 8} ${joint - 14}H${x + 8}`} />
          <circle className="eq-ring" cx={x} cy={joint} r="27" />
        </g>
      )) : null}
      {base === 'raised' ? <><circle className="eq-ring thin" cx="204" cy="156" r="20" /><circle className="eq-ring thin" cx="276" cy="156" r="20" /></> : null}
    </svg>
  );
}

export default function HouseCheck() {
  const [age, setAge] = useState(P.ages[0]);
  const [base, setBase] = useState(P.bases[0]);
  const [touched, setTouched] = useState(false);
  const note = `${age.id === 'unsure' ? 'not sure when it was built' : `built ${age.name.replace('Before', 'before').replace('1985 or', 'in 1985 or')}`}; ${base.id === 'unsure' ? 'not sure what’s under the floor' : base.name.replace('A ', '')}`;
  const query = new URLSearchParams({ service: 'Foundation retrofitting', ...(touched ? { retrofit: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="eq-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="eq-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('eq-age', P.ageLabel, P.ages, age, setAge)}
          {group('eq-base', P.baseLabel, P.bases, base, setBase)}
        </div>
        <div className="lot-plan eq-plan">
          <Cut age={age.id} base={base.id} />
          <p aria-live="polite">{age.text} {base.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
