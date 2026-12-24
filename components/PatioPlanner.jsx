'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { PATIO } from '@/data/patio';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import FadePic from './FadePic';
import InView from './InView';

// The Patio Covers page's planner: one back yard at dusk, a picture for every cover with everything that can go under it (SCENES.yard in
// scripts/patio-covers/; "not sure" is the bare frame). Once something is picked the button carries it to the estimate steps
// (EstimateStepper reads ?patio=).
const P = PATIO.planner;

export default function PatioPlanner() {
  const [cover, setCover] = useState(P.covers[0]);
  const [use, setUse] = useState(P.uses[0]);
  const [touched, setTouched] = useState(false);
  const note = `${cover.id === 'unsure' ? 'not sure which cover' : `${cover.name.toLowerCase()} cover`}; for ${use.name.toLowerCase()}`;
  const query = new URLSearchParams({ service: 'Patio covers', ...(touched ? { patio: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="pc-planner">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="pc-planner"><Accent text={P.title} accent={P.accent} /></h2>
          </div>
          <p className="lot-text">{P.text}</p>
        </div>
        <div className="ww-plan">
          <InView className="pc-yard" amount={0.35} aria-hidden="true">
            <FadePic src={`/images/patio-covers/yard-${cover.id}-${use.id}.webp`} width={1440} small={800} sizes="(min-width: 1200px) 820px, 100vw" />
          </InView>
          <div className="ww-controls">
            {group('pc-cover', P.coverLabel, P.covers, cover, setCover)}
            {group('pc-use', P.useLabel, P.uses, use, setUse)}
            <p aria-live="polite">{cover.text} {use.text}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
