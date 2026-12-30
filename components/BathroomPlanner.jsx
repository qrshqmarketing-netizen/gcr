'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { BATHROOM } from '@/data/bathroom';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The bathroom page's planner: how you bathe and who uses the room. Each pair is a picture of an architect's model of the same bathroom
// (owner, December 23 2026: "high end luxurious quality"); the view leans toward the part that was just changed. Once something is picked
// the button carries it to the estimate steps (EstimateStepper reads ?bathroom=). Pictures: scripts/bathroom-remodeling/.
const B = BATHROOM.planner;
const pic = (id) => ({ src: `/images/bathroom-remodeling/plan-${id}-light.webp`, srcSet: `/images/bathroom-remodeling/plan-${id}-light-s.webp 800w, /images/bathroom-remodeling/plan-${id}-light.webp 1440w`, sizes: '(min-width: 1320px) 1240px, 110vw' });

export default function BathroomPlanner() {
  const [bath, setBath] = useState(B.baths[0]);
  const [who, setWho] = useState(B.who[0]);
  const [lean, setLean] = useState('');
  const id = `${bath.id}-${who.id}`;
  const [shown, setShown] = useState([id]); // the picture on top is the last one
  const want = useRef(id);
  const cache = useRef({});
  const load = (key) => {
    if (!cache.current[key]) cache.current[key] = Object.assign(new window.Image(), pic(key));
    return cache.current[key].decode().catch(() => {});
  };
  useEffect(() => {
    want.current = id;
    if (!lean) return;
    load(id).then(() => {
      if (want.current !== id) return;
      setShown((s) => (s.at(-1) === id ? s : [s.at(-1), id]));
      // Have the pictures one tap away ready
      B.baths.forEach((b) => load(`${b.id}-${who.id}`));
      B.who.forEach((w) => load(`${bath.id}-${w.id}`));
    });
  }, [id, lean, bath.id, who.id]);
  const query = new URLSearchParams({ service: 'Bathroom remodeling', ...(lean ? { bathroom: `${bath.id === 'both' ? 'Shower and tub' : bath.name} ${who.short}` } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={`bt-${name}`} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setLean(name); }} />
            <span>{o.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="bt-planner">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{B.badge}</p>
            <h2 className="h2" id="bt-planner"><Accent text={B.title} accent={B.accent} /></h2>
          </div>
          <p className="lot-text">{B.text}</p>
        </div>
        <InView className="al-stage kx-plan bx-plan" amount={0.35} data-lean={lean || undefined}>
          <div className="al-model" aria-hidden="true">
            <div>{shown.map((k, i) => <RawImg key={k} {...pic(k)} alt="Architect’s model of the bathroom you picked" loading="lazy" decoding="async" className={i ? 'al-next' : undefined} />)}</div>
          </div>
        </InView>
        <div className="kx-controls">
          {group('bath', B.bathLabel, B.baths, bath, setBath)}
          {group('who', B.whoLabel, B.who, who, setWho)}
          <p aria-live="polite">{bath.text} {who.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{B.button}</ArrowButton></div>
    </section>
  );
}
