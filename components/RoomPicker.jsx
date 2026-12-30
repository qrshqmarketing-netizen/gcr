'use client';

import { RawImg } from '@/components/Img';
import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { REMODEL } from '@/data/remodel';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause, useTour } from './pavers/Scene';

// The house on the Full Home Remodel page, live in 3D since December 28 2026 (components/remodel/house.js): an open model whose rooms turn from
// tired to remodeled as they are picked. Until the first pick it shows one room after another by itself. Each room is a checkbox at the foot of its
// room; the scene moves the names along (--x, --y), and the numbers here are where they stand without it. The button carries the chosen rooms to the
// free consultation steps (EstimateStepper reads ?rooms=); without JavaScript it opens the estimate page. Without WebGL two pictures do the work: the
// remodeled house is shown inside the outline (`at`) of every picked room.
const R = REMODEL.rooms; const NONE = R.items.length;
const SPOT = {
  kitchen: { pin: [31.2,43.5], at: '19.7% 17.1%, 42.0% 15.8%, 42.6% 44.8%, 19.7% 46.2%' },
  dining: { pin: [50.2,42.3], at: '42.0% 16.3%, 56.7% 15.5%, 57.8% 43.8%, 42.6% 44.8%' },
  bathroom: { pin: [67.2,41.2], at: '56.7% 15.5%, 77.7% 14.3%, 80.4% 37.2%, 58.1% 38.6%' },
  living: { pin: [25.5,79.1], at: '19.7% 46.2%, 54.5% 44.0%, 56.5% 77.2%, 17.2% 80.0%' },
  bedroom: { pin: [60.9,59.1], at: '54.7% 38.8%, 80.4% 37.2%, 83.0% 54.5%, 55.7% 56.4%' },
  spare: { pin: [62.2,76.5], at: '55.7% 56.4%, 83.0% 54.5%, 84.6% 75.2%, 56.5% 77.2%' },
};

export default function RoomPicker() {
  const [picked, setPicked] = useState([]);
  const [last, setLast] = useState(null);
  const t = useTour(NONE + 1, 4600, NONE);
  const toggle = (room, on) => {
    setPicked((p) => (on ? [...p, room.id] : p.filter((id) => id !== room.id)));
    setLast(room); t.pick(NONE);
  };
  const show = R.items[t.now]?.id; const state = last ? { on: picked, last: last.id } : { on: show ? [show] : [], last: show ?? null };
  // In the plan's order, whatever order they were tapped in
  const names = R.items.filter((r) => picked.includes(r.id)).map((r) => r.name);
  const query = new URLSearchParams({ service: 'Full home remodel', ...(names.length ? { rooms: names.join(', ') } : {}) });
  return (
    <section className="planner rooms" aria-labelledby="rooms-title">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{R.badge}</p>
            <h2 className="h2" id="rooms-title"><Accent text={R.title} accent={R.accent} /></h2>
          </div>
          <p className="rooms-text">{R.text}</p>
        </div>
        <div className="rh" ref={t.ref}>
          <PaverScene name="house" pic="house-off" dir="residential-remodeling/3d" state={state} held={t.held} onLive={t.onLive} className="rh-model">
            {picked.map((id) => <picture key={id} className="rh-lit" style={{ clipPath: `polygon(${SPOT[id].at})` }}><source media="(max-width: 1199px)" srcSet="/images/residential-remodeling/3d/house-on-s.webp" /><RawImg src="/images/residential-remodeling/3d/house-on.webp" alt={`Model of the house with the ${R.items.find((r) => r.id === id).name.toLowerCase()} lit up`} loading="lazy" decoding="async" /></picture>)}
            {t.moving ? <Pause held={t.held} what="the house" onClick={t.toggle} /> : null}
          </PaverScene>
          <fieldset>
            <legend className="sr-only">Rooms to remodel</legend>
            {R.items.map((r) => (
              <label key={r.id} data-room={r.id} className="rl-room" style={{ '--x': `${SPOT[r.id].pin[0]}%`, '--y': `${SPOT[r.id].pin[1]}%` }}>
                <input type="checkbox" className="sr-only" checked={picked.includes(r.id)} onChange={(e) => toggle(r, e.target.checked)} />
                <span><i aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="M5 10.5L8.6 14L15 6.5" /></svg></i>{r.name}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="rooms-note" aria-live="polite">
          {last ? <div key={last.id}><h3>{last.name}</h3><p>{last.text}</p></div> : <p>We’ll show you what we look at first in each room.</p>}
        </div>
      </div>
      <div className="planner-go">
        <ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">
          {names.length ? `Plan ${names.length === 1 ? 'this room' : `these ${names.length} rooms`}` : R.button}
        </ArrowButton>
      </div>
    </section>
  );
}
