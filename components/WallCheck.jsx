'use client';

import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { PAINT } from '@/data/paint';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The Lifetime Paint page's planner: what the walls are and what the owner has noticed show up on one house front, and the view leans in on
// the last thing picked. Every wall has two pictures, sound and worn (scripts/lifetime-paint/); each sign shows only its own part of the
// worn one, through a mask in app/globals.css (.pw-worn), so any mix works. Once something is picked the button carries it to the estimate
// steps (EstimateStepper reads ?walls=).
const P = PAINT.planner;
const pic = (id) => ({ src: `/images/lifetime-paint/front-${id}.webp`, srcSet: `/images/lifetime-paint/front-${id}-s.webp 800w, /images/lifetime-paint/front-${id}.webp 1440w`, sizes: '(min-width: 1320px) 1240px, 125vw' });

export default function WallCheck() {
  const [wall, setWall] = useState(P.walls[0]);
  const [signs, setSigns] = useState([]);
  const [touched, setTouched] = useState(false);
  const [lean, setLean] = useState('');
  const [shown, setShown] = useState([P.walls[0].id]); // the wall on top is the last one
  const want = useRef(P.walls[0].id);
  const cache = useRef({});
  const load = (key) => {
    if (!cache.current[key]) cache.current[key] = Object.assign(new window.Image(), pic(key));
    return cache.current[key].decode().catch(() => {});
  };
  useEffect(() => {
    want.current = wall.id;
    if (!touched) return;
    Promise.all([load(wall.id), load(`${wall.id}-worn`)]).then(() => {
      if (want.current !== wall.id) return;
      setShown((s) => (s.at(-1) === wall.id ? s : [s.at(-1), wall.id]));
      P.walls.forEach((w) => load(w.id)); // the others are one tap away
    });
  }, [wall.id, touched]);
  const last = P.signs.find((s) => s.id === signs[signs.length - 1]);
  const names = P.signs.filter((s) => signs.includes(s.id)).map((s) => s.name.toLowerCase()).join(', ');
  const query = new URLSearchParams({ service: 'Painting', ...(touched ? { walls: `${wall.id === 'unsure' ? 'Not sure what they are' : wall.name}${names ? `; ${names}` : ''} (Cool Life)` } : {}) });
  const toggle = (id) => {
    const next = signs.includes(id) ? signs.filter((s) => s !== id) : [...signs, id];
    setSigns(next);
    setLean(next.at(-1) || '');
    setTouched(true);
  };
  return (
    <section className="planner lot" aria-labelledby="pt-planner">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="pt-planner"><Accent text={P.title} accent={P.accent} /></h2>
          </div>
          <p className="lot-text">{P.text}</p>
        </div>
        <InView className="al-stage kx-plan pw-front" amount={0.35} data-lean={lean || undefined}>
          <div className="al-model" aria-hidden="true">
            <div>
              {shown.map((k, i) => (
                <div key={k} className={i ? 'al-next' : undefined}>
                  <img {...pic(k)} alt="" loading="lazy" decoding="async" />
                  {touched ? P.signs.map((s) => (s.id === 'hot' ? null : <img key={s.id} {...pic(`${k}-worn`)} alt="" decoding="async" className={`pw-worn pw-${s.id}${signs.includes(s.id) ? ' on' : ''}`} />)) : null}
                </div>
              ))}
              <i className={signs.includes('hot') ? 'pw-hot on' : 'pw-hot'} />
            </div>
          </div>
        </InView>
        <div className="kx-controls pw-controls">
          <fieldset className="lot-set">
            <legend>{P.wallLabel}</legend>
            <div>
              {P.walls.map((o) => (
                <label key={o.id}><input type="radio" name="pt-wall" className="sr-only" checked={wall.id === o.id} onChange={() => { setWall(o); setLean(''); setTouched(true); }} /><span>{o.name}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset className="lot-set">
            <legend>{P.signLabel}</legend>
            <div>
              {P.signs.map((o) => (
                <label key={o.id}><input type="checkbox" className="sr-only" checked={signs.includes(o.id)} onChange={() => toggle(o.id)} /><span>{o.name}</span></label>
              ))}
            </div>
          </fieldset>
          <p aria-live="polite">{wall.text} {last ? last.text : ''}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
