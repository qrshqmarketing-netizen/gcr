'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause } from './pavers/Scene';

// The Commercial Exterior Painting page's planner: the picked building and the people who need its door, live in 3D (components/building/who.js). Once something is picked the
// button carries it to the estimate steps (EstimateStepper reads ?building=).
const P = COMMERCIAL_PAINT.planner;
export default function BuildingPlanner() {
  const [type, setType] = useState(P.types[0]);
  const [who, setWho] = useState(P.who[0]);
  const [touched, setTouched] = useState(false);
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const note = `${type.name.toLowerCase()}; ${who.id === 'empty' ? 'empty' : `used by ${who.id === 'staff' ? 'staff' : who.name.toLowerCase()}`}; exterior painting`;
  const query = new URLSearchParams({ service: 'Commercial project', ...(touched ? { building: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); setHeld(false); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot pv3-planner" aria-labelledby="cx-planner">
      <div className="container">
        <div className="pv3-deck sd3-deck">
          <PaverScene dir="commercial-exterior-services/3d" name="who" pic={`who-${type.id}-${who.id}`} state={{ type: type.id, who: who.id }} dissolve={`${type.id}-${who.id}`} held={held} onLive={setMoving}>
            {moving ? <Pause held={held} what="the building" onClick={() => setHeld(!held)} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="cx-planner"><Accent text={P.title} accent={P.accent} /></h2>
            <p className="lot-text">{P.text}</p>
            {group('cx-type', P.typeLabel, P.types, type, setType)}
            {group('cx-who', P.whoLabel, P.who, who, setWho)}
            <p className="pv3-say" aria-live="polite">{who.text}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
