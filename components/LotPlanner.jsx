'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { ADDITIONS } from '@/data/additions';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The lot on the Room Additions page (owner, December 23 2026: "high end luxurious quality"): an architect's model at dusk with the new room
// lit up inside. Two radio groups (which room, which side of the house) choose one of twelve pictures; the next one comes up like a light
// once it has loaded. Once the visitor has picked something, the button carries it to the free consultation steps (EstimateStepper reads
// ?addition=). Pictures: scripts/room-additions/.
const L = ADDITIONS.lot;
const pic = (id) => ({ src: `/images/room-additions/lot-${id}-light.webp`, srcSet: `/images/room-additions/lot-${id}-light-s.webp 800w, /images/room-additions/lot-${id}-light.webp 1440w`, sizes: '(min-width: 1320px) 1240px, 110vw' });

export default function LotPlanner() {
  const [room, setRoom] = useState(L.rooms[0]);
  const [place, setPlace] = useState(L.places[0]);
  const [touched, setTouched] = useState(false);
  const id = `${room.id}-${place.id}`;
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
      // the pictures one tap away
      L.rooms.forEach((r) => load(`${r.id}-${place.id}`));
      L.places.forEach((p) => load(`${room.id}-${p.id}`));
    });
  }, [id, touched, room, place]);
  const query = new URLSearchParams({ service: 'Room addition', ...(touched ? { addition: `${room.name}, ${place.name.toLowerCase()} of the house` } : {}) });
  const options = (name, list, value, set) => list.map((o, i) => (
    <label key={o.id} className={`al-${o.id}`} style={{ '--i': i }}>
      <input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} />
      <span>{o.name}</span>
    </label>
  ));
  return (
    <section className="planner lot" aria-labelledby="lot-title">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{L.badge}</p>
            <h2 className="h2" id="lot-title"><Accent text={L.title} accent={L.accent} /></h2>
          </div>
          <p className="lot-text">{L.text}</p>
        </div>
        <InView className="al-stage" amount={0.35}>
          <div className="al-model" aria-hidden="true">
            <div>{shown.map((k, i) => <RawImg key={k} {...pic(k)} alt="Architect’s model of a house and lot with the new room lit up" loading="lazy" decoding="async" className={i ? 'al-next' : undefined} />)}</div>
          </div>
          <fieldset className="al-places">
            <legend>{L.placeLabel}</legend>
            {options('lot-place', L.places, place, setPlace)}
          </fieldset>
        </InView>
        <div className="al-controls">
          <fieldset className="lot-set">
            <legend>{L.roomLabel}</legend>
            <div>{options('lot-room', L.rooms, room, setRoom)}</div>
          </fieldset>
          <p aria-live="polite">{room.text} {place.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{touched ? L.buttonPicked : L.button}</ArrowButton></div>
    </section>
  );
}
