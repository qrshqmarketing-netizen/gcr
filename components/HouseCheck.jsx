'use client';

import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { RETROFIT } from '@/data/retrofit';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The Earthquake Retrofitting page's planner: age and what is under the floor pick a picture of one house cut open at dusk (SCENES.house in
// scripts/earthquake-retrofitting/), with gold rings on the places we look at first (pixels on the pictures: measure again if they change).
// Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?retrofit=).
const P = RETROFIT.planner;
const RINGS = { raised: [[242, 613], [1213, 627], [544, 583], [902, 587]], slab: [[242, 652], [1213, 668]], closed: [[418, 617], [1018, 625]] };
const view = (age, base) => (base === 'unsure' ? 'closed' : `${base}-${age === 'new' ? 'new' : 'old'}`);
const pic = (id) => ({ src: `/images/earthquake-retrofitting/house-${id}.webp`, srcSet: `/images/earthquake-retrofitting/house-${id}-s.webp 800w, /images/earthquake-retrofitting/house-${id}.webp 1440w`, sizes: '(min-width: 1200px) 820px, 100vw' });

export default function HouseCheck() {
  const [age, setAge] = useState(P.ages[0]);
  const [base, setBase] = useState(P.bases[0]);
  const [touched, setTouched] = useState(false);
  const id = view(age.id, base.id);
  const [shown, setShown] = useState([id]); // the picture on top is the last one
  const want = useRef(id);
  useEffect(() => {
    want.current = id;
    Object.assign(new window.Image(), pic(id)).decode().catch(() => {}).then(() => {
      if (want.current === id) setShown((s) => (s.at(-1) === id ? s : [s.at(-1), id]));
    });
  }, [id]);
  const top = shown.at(-1);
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
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="eq-planner"><Accent text={P.title} accent={P.accent} /></h2>
          </div>
          <p className="lot-text">{P.text}</p>
        </div>
        <div className="ww-plan">
          <InView className="eq-cut" amount={0.4} aria-hidden="true">
            {shown.map((k, i) => <img key={k} {...pic(k)} alt="" loading="lazy" decoding="async" className={i ? 'eq-next' : undefined} />)}
            <svg viewBox="0 0 1440 900" fill="none" key={top}>
              {RINGS[top.split('-')[0]].map(([x, y], i) => <g key={x} style={{ '--i': i }}><circle className="eq-halo" cx={x} cy={y} r="46" /><circle className="eq-ring" cx={x} cy={y} r="46" pathLength="100" /></g>)}
            </svg>
          </InView>
          <div className="ww-controls">
            {group('eq-age', P.ageLabel, P.ages, age, setAge)}
            {group('eq-base', P.baseLabel, P.bases, base, setBase)}
            <p aria-live="polite">{age.text} {base.text}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
