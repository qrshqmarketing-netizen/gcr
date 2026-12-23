'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { REMODEL } from '@/data/remodel';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The house on the Full Home Remodel page (owner, December 23 2026: "high end luxurious quality"): an architect's model at dusk, and every
// room picked turns its lights on. Each room is a checkbox over the model (globals.css, "The house you light up"); its light is a separate
// picture laid over the dark house with `screen`. The button carries the chosen rooms to the free estimate steps (EstimateStepper reads
// ?rooms=); without JavaScript it opens the estimate page. Pictures: scripts/residential-remodeling/.
const R = REMODEL.rooms;
const DIR = '/images/residential-remodeling/house';
const pic = (id = '') => ({ src: `${DIR}${id}.webp`, srcSet: `${DIR}${id}-s.webp 900w, ${DIR}${id}.webp 1600w`, sizes: '(min-width: 1320px) 1240px, 100vw', alt: '', loading: 'lazy', decoding: 'async' });

export default function RoomPicker() {
  const [picked, setPicked] = useState([]);
  const [last, setLast] = useState(null);
  const toggle = (room, on) => {
    setPicked((p) => (on ? [...p, room.id] : p.filter((id) => id !== room.id)));
    setLast(room);
  };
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
        <InView className={last ? 'rl-house' : 'rl-house fresh'} amount={0.35}>
          <div className="rl-model" aria-hidden="true">
            <div>
              <img {...pic()} />
              {R.items.map((r, i) => <img key={r.id} {...pic(`-${r.id}`)} className={picked.includes(r.id) ? 'rl-light on' : 'rl-light'} style={{ '--i': i }} />)}
            </div>
          </div>
          <fieldset>
            <legend className="sr-only">Rooms to remodel</legend>
            {R.items.map((r, i) => (
              <label key={r.id} className={`rl-room rl-${r.id}`} style={{ '--i': i }}>
                <input type="checkbox" className="sr-only" checked={picked.includes(r.id)} onChange={(e) => toggle(r, e.target.checked)} />
                <span><i aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path d="M5 10.5L8.6 14L15 6.5" /></svg></i>{r.name}</span>
              </label>
            ))}
          </fieldset>
        </InView>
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
