'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { KITCHEN } from '@/data/kitchen';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The kitchen page's planner: one layout (radio) and any number of annoyances (checkboxes). Each layout is an architect's model of the same
// kitchen, with the walk between fridge, sink and range drawn on its floor in gold light (owner, December 23 2026: "high end luxurious
// quality"). Once something is picked the button carries it to the estimate steps (EstimateStepper reads ?kitchen=). Pictures:
// scripts/kitchen-remodeling/; the points below are pixels on them (window.project in scenes.js), so work them out again if a picture changes.
const K = KITCHEN.layout;
const pic = (id) => ({ src: `/images/kitchen-remodeling/layout-${id}-light.webp`, srcSet: `/images/kitchen-remodeling/layout-${id}-light-s.webp 800w, /images/kitchen-remodeling/layout-${id}-light.webp 1440w`, sizes: '(min-width: 1320px) 1240px, 110vw' });
const WALK = {
  galley: { d: 'M386 545L720 440L825 545Z', at: [[317, 455], [720, 262], [838, 640]] },
  l: { d: 'M916 395L674 392L445 610Z', at: [[937, 128], [673, 330], [333, 585]] },
  u: { d: 'M985 626L720 392L452 577Z', at: [[1132, 430], [720, 330], [342, 565]] },
  island: { d: 'M429 392L720 428L851 392Z', at: [[398, 128], [720, 555], [855, 330]] },
};

export default function KitchenPlanner() {
  const [layout, setLayout] = useState(K.layouts[3]);
  const [bugs, setBugs] = useState([]);
  const [touched, setTouched] = useState(false);
  const id = layout.id;
  const [shown, setShown] = useState([id]); // the picture on top is the last one
  const want = useRef(id);
  const cache = useRef({});
  const load = (key) => {
    if (!cache.current[key]) cache.current[key] = Object.assign(new window.Image(), pic(key));
    return cache.current[key].decode().catch(() => {});
  };
  useEffect(() => {
    want.current = id;
    if (!touched) return;
    load(id).then(() => {
      if (want.current !== id) return;
      setShown((s) => (s.at(-1) === id ? s : [s.at(-1), id]));
      K.layouts.forEach((o) => load(o.id));
    });
  }, [id, touched]);
  const picked = K.bugs.filter((b) => bugs.includes(b.id));
  const last = K.bugs.find((b) => b.id === bugs[bugs.length - 1]);
  const note = [`${layout.name} layout`, picked.map((b) => b.name.toLowerCase()).join(', ')].filter(Boolean).join('; ');
  const query = new URLSearchParams({ service: 'Kitchen remodeling', ...(touched ? { kitchen: note } : {}) });
  const toggle = (key) => {
    setBugs((x) => (x.includes(key) ? x.filter((b) => b !== key) : [...x, key]));
    setTouched(true);
  };
  const top = shown.at(-1);
  const walk = WALK[top];
  return (
    <section className="planner lot" aria-labelledby="kt-planner">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{K.badge}</p>
            <h2 className="h2" id="kt-planner"><Accent text={K.title} accent={K.accent} /></h2>
          </div>
          <p className="lot-text">{K.text}</p>
        </div>
        <InView className="al-stage kx-plan" amount={0.35}>
          <div className="al-model" aria-hidden="true">
            <div>
              {shown.map((k, i) => <RawImg key={k} {...pic(k)} alt="Architect’s model of the kitchen layout you picked, seen from above" loading="lazy" decoding="async" className={i ? 'al-next' : undefined} />)}
              <svg key={top} viewBox="0 0 1440 900" fill="none"><path className="kx-walk" d={walk.d} pathLength="1" /><path className="kx-step" d={walk.d} pathLength="100" /></svg>
              <div key={`${top}-names`} className="kx-names">{K.spots.map((t, i) => <span key={t} style={{ left: `${walk.at[i][0] / 14.4}%`, top: `${walk.at[i][1] / 9}%` }}>{t}</span>)}</div>
            </div>
          </div>
        </InView>
        <div className="kx-controls">
          <fieldset className="lot-set">
            <legend>{K.layoutLabel}</legend>
            <div>
              {K.layouts.map((o) => (
                <label key={o.id}>
                  <input type="radio" name="kt-layout" className="sr-only" checked={layout.id === o.id} onChange={() => { setLayout(o); setTouched(true); }} />
                  <span>{o.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="lot-set">
            <legend>{K.bugLabel}</legend>
            <div>
              {K.bugs.map((o) => (
                <label key={o.id}>
                  <input type="checkbox" className="sr-only" checked={bugs.includes(o.id)} onChange={() => toggle(o.id)} />
                  <span>{o.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite">{layout.text} {last ? last.text : K.path}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{K.button}</ArrowButton></div>
    </section>
  );
}
