'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { PAVERS } from '@/data/pavers';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause } from './pavers/Scene';

// The Pavers and Cement page's planner: the picked pattern and color laid stone by stone in front of a house at dusk, live in 3D
// (components/pavers/planner.js). Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?pavers=).
const P = PAVERS.planner;
export default function PaverPlanner() {
  const [place, setPlace] = useState(P.places[0]);
  const [pattern, setPattern] = useState(P.patterns[0]);
  const [color, setColor] = useState(P.colors[0]);
  const [touched, setTouched] = useState(false);
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const note = `${place.name.toLowerCase()}; ${pattern.name.toLowerCase()}; ${color.name.toLowerCase()}`;
  const query = new URLSearchParams({ service: 'Pavers and cement', ...(touched ? { pavers: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className={name === 'pv-color' ? 'lot-set ep-colors' : 'lot-set'}>
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); setHeld(false); }} /><span>{o.tones ? <i style={{ background: o.tones[0] }} aria-hidden="true" /> : null}{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot pv3-planner" aria-labelledby="pv-planner">
      <div className="container">
        <div className="pv3-deck">
          <PaverScene name="planner" pic={`planner-${place.id}-${pattern.id}-${color.id}`} state={{ place: place.id, pattern: pattern.id, color: color.id }} dissolve={place.id} held={held} onLive={setMoving}>
            {moving ? <Pause held={held} what="the garden" onClick={() => setHeld(!held)} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="pv-planner"><Accent text={P.title} accent={P.accent} /></h2>
            <p className="lot-text">{P.text}</p>
            {group('pv-place', P.placeLabel, P.places, place, setPlace)}
            {group('pv-pattern', P.patternLabel, P.patterns, pattern, setPattern)}
            {group('pv-color', P.colorLabel, P.colors, color, setColor)}
            <p className="pv3-say" aria-live="polite">{pattern.text} {P.note}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
