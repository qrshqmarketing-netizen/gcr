'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { SIDING } from '@/data/siding';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause } from './pavers/Scene';

// The Siding Replacement page's check: one wall in vinyl, stucco or half of each, and what has been noticed on it, live in 3D (components/siding/check.js).
// Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?siding=).
const P = SIDING.planner;
export default function SidingPlanner() {
  const [now, setNow] = useState(P.now[0]);
  const [sign, setSign] = useState(P.signs[0]);
  const [touched, setTouched] = useState(false);
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const note = `${now.id === 'unsure' ? 'not sure what it is' : now.name.toLowerCase()}; ${sign.name.toLowerCase()}`;
  const query = new URLSearchParams({ service: 'Windows or siding', ...(touched ? { siding: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); setHeld(false); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot pv3-planner" aria-labelledby="sd-planner">
      <div className="container">
        <div className="pv3-deck sd3-deck">
          <PaverScene dir="siding-replacement/3d" name="check" pic={`check-${now.id}-${sign.id}`} state={{ now: now.id, sign: sign.id }} dissolve={`${now.id}-${sign.id}`} held={held} onLive={setMoving}>
            {moving ? <Pause held={held} what="the wall" onClick={() => setHeld(!held)} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="sd-planner"><Accent text={P.title} accent={P.accent} /></h2>
            <p className="lot-text">{P.text}</p>
            {group('sd-now', P.nowLabel, P.now, now, setNow)}
            {group('sd-sign', P.signLabel, P.signs, sign, setSign)}
            <p className="pv3-say" aria-live="polite">{sign[now.id]}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
