'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { ROOFING } from '@/data/roofing';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause } from './pavers/Scene';

// The Roofing page's planner: one house in shingles or clay tile and the four things we do, live in 3D (components/roof/roofcheck.js). Once something is picked the button
// carries it to the estimate steps (EstimateStepper reads ?roof=). It opens on clay tile so all four show; lift & relay is only for tile.
const P = ROOFING.planner;
export default function RoofPlanner() {
  const [roof, setRoof] = useState(P.roofs[1]); const [need, setNeed] = useState(P.needs[3]); const [touched, setTouched] = useState(false); const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const needs = P.needs.filter((n) => !n.only || n.only === roof.id);
  const query = new URLSearchParams({ service: 'Roofing', ...(touched ? { roof: `${roof.name.toLowerCase()}; ${need.name.toLowerCase()}` } : {}) });
  const touch = () => { setTouched(true); setHeld(false); };
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>{options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); touch(); }} /><span>{o.name}</span></label>)}</div>
    </fieldset>
  );
  return (
    <section className="planner lot pv3-planner" aria-labelledby="rf-planner">
      <div className="container">
        <div className="pv3-deck sd3-deck">
          <PaverScene dir="roofing/3d" name="roofcheck" pic={`roofcheck-${roof.id}-${need.id}`} state={{ roof: roof.id, need: need.id }} dissolve={`${roof.id}-${need.id}`} held={held} onLive={setMoving}>
            {moving ? <Pause held={held} what="the roof" onClick={() => setHeld(!held)} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="rf-planner"><Accent text={P.title} accent={P.accent} /></h2>
            <p className="lot-text">{P.text}</p>
            {group('rf-roof', P.roofLabel, P.roofs, roof, (r) => { setRoof(r); if (need.only && need.only !== r.id) setNeed(P.needs[2]); })}
            {group('rf-need', P.needLabel, needs, need, setNeed)}
            <p className="pv3-say" aria-live="polite">{need[roof.id]}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
