'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_REMODEL } from '@/data/commercialRemodel';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause } from './pavers/Scene';

// The Commercial Remodeling page's planner: the picked space with the picked problem, then the remodel that solves it, live in 3D (components/business/space.js). Once something
// is picked the button carries it to the estimate steps (EstimateStepper reads ?building=).
const P = COMMERCIAL_REMODEL.planner;
export default function SpacePlanner() {
  const [type, setType] = useState(P.types[0]);
  const [why, setWhy] = useState(P.why[0]);
  const [touched, setTouched] = useState(false);
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const note = `${type.name.toLowerCase()}; ${why.name.toLowerCase()}; remodeling`;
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
    <section className="planner lot pv3-planner" aria-labelledby="cm-planner">
      <div className="container">
        <div className="pv3-deck sd3-deck">
          <PaverScene dir="commercial-remodeling/3d" name="space" pic={`space-${type.id}-${why.id}`} state={{ type: type.id, why: why.id }} dissolve={`${type.id}-${why.id}`} held={held} onLive={setMoving}>
            {moving ? <Pause held={held} what="the space" onClick={() => setHeld(!held)} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="cm-planner"><Accent text={P.title} accent={P.accent} /></h2>
            <p className="lot-text">{P.text}</p>
            {group('cm-type', P.typeLabel, P.types, type, setType)}
            {group('cm-why', P.whyLabel, P.why, why, setWhy)}
            <p className="pv3-say" aria-live="polite">{why.text}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
