'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { ADU } from '@/data/adu';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// Two questions on the ADU page: which space could be used and who is moving in. The space picks one of the four kinds of ADU and lights it
// up on an architect's model of the property at dusk (owner, December 23 2026: "high end luxurious quality"). Once something is picked the
// button carries it to the estimate steps (EstimateStepper reads ?adu=). Pictures: scripts/adu-garage-conversions/.
const F = ADU.finder;
const pic = (id) => ({ src: `/images/adu-garage-conversions/lot-${id}-light.webp`, srcSet: `/images/adu-garage-conversions/lot-${id}-light-s.webp 800w, /images/adu-garage-conversions/lot-${id}-light.webp 1440w`, sizes: '(min-width: 1320px) 1240px, 110vw' });

export default function AduFinder() {
  const [who, setWho] = useState(F.who[0]);
  const [space, setSpace] = useState(F.spaces[0]);
  const [touched, setTouched] = useState(false);
  const id = space.id;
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
      F.spaces.forEach((o) => load(o.id));
    });
  }, [id, touched]);
  const query = new URLSearchParams({ service: 'ADU or garage conversion', ...(touched ? { adu: `${space.type} ${who.short}` } : {}) });
  const options = (name, list, value, set) => list.map((o) => (
    <label key={o.id} className={`ag-${o.id}`}>
      <input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} />
      <span>{o.name}</span>
    </label>
  ));
  return (
    <section className="planner lot adu-finder" aria-labelledby="adu-finder">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{F.badge}</p>
            <h2 className="h2" id="adu-finder"><Accent text={F.title} accent={F.accent} /></h2>
          </div>
          <p className="lot-text">{F.text}</p>
        </div>
        <InView className="al-stage" amount={0.35}>
          <div className="al-model" aria-hidden="true">
            <div>{shown.map((k, i) => <RawImg key={k} {...pic(k)} alt="Architect’s model of a property with the space for the ADU lit up" loading="lazy" decoding="async" className={i ? 'al-next' : undefined} />)}</div>
          </div>
          <fieldset className="al-places">
            <legend>{F.spaceLabel}</legend>
            {options('adu-space', F.spaces, space, setSpace)}
          </fieldset>
        </InView>
        <div className="al-controls">
          <fieldset className="lot-set">
            <legend>{F.whoLabel}</legend>
            <div>{options('adu-who', F.who, who, setWho)}</div>
          </fieldset>
          <div className="adu-pick" aria-live="polite">
            <p>{F.startLabel}</p>
            <h3 key={space.id}>{space.type}</h3>
            <p>{space.text} {who.text}</p>
          </div>
        </div>
        <p className="al-note adu-rule">{F.note}</p>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{F.button}</ArrowButton></div>
    </section>
  );
}
