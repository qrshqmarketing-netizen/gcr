'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { REMODEL } from '@/data/remodel';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The floor plan on the Full Home Remodel page: every room is a checkbox laid out as a plan (globals.css, "Full Home Remodel page"). The
// button carries the chosen rooms to the free estimate steps (EstimateStepper reads ?rooms=); without JavaScript it opens the estimate page.
const R = REMODEL.rooms;

// Furniture seen from above, one drawing per room
const FURNITURE = {
  kitchen: <><path d="M2 2H118V22H22V78H2Z" /><path d="M22 2V22M2 22H22M44 2V22M72 2V22" /><circle cx="51" cy="8" r="3" /><circle cx="64" cy="8" r="3" /><circle cx="51" cy="16" r="3" /><circle cx="64" cy="16" r="3" /><rect x="82" y="6" width="22" height="11" rx="2" /><rect x="46" y="44" width="58" height="22" /></>,
  dining: <><rect x="34" y="24" width="52" height="32" rx="3" /><path d="M42 18H54M66 18H78M42 62H54M66 62H78M28 34V46M92 34V46" /></>,
  bathroom: <><rect x="4" y="4" width="66" height="30" rx="4" /><rect x="10" y="9" width="54" height="20" rx="10" /><ellipse cx="100" cy="26" rx="9" ry="12" /><path d="M89 4H111V12H89Z" /><rect x="4" y="54" width="44" height="20" /><ellipse cx="26" cy="64" rx="10" ry="6" /></>,
  living: <><path d="M6 22H18V60H102V22H114V74H6Z" /><path d="M46 60V74M74 60V74" /><rect x="40" y="26" width="40" height="18" rx="2" /><path d="M36 4H84" /></>,
  bedroom: <><rect x="28" y="6" width="64" height="68" rx="3" /><rect x="35" y="11" width="22" height="13" rx="3" /><rect x="63" y="11" width="22" height="13" rx="3" /><path d="M28 34H92M12 6H24V20H12ZM96 6H108V20H96Z" /></>,
  spare: <><rect x="16" y="8" width="88" height="24" /><path d="M46 14H74V24H46Z" /><circle cx="60" cy="48" r="11" /><path d="M50 61A15 15 0 0 0 70 61" /></>,
};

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
      <div className="container rooms-grid">
        <div className="rooms-copy">
          <p className="eyebrow light">{R.badge}</p>
          <h2 className="h2" id="rooms-title"><Accent text={R.title} accent={R.accent} /></h2>
          <p className="rooms-text">{R.text}</p>
          <div className="rooms-note" aria-live="polite">
            {last ? <><h3>{last.name}</h3><p>{last.text}</p></> : <p>We’ll show you what we look at first in each room.</p>}
          </div>
        </div>
        <fieldset className="floor">
          <legend className="sr-only">Rooms to remodel</legend>
          {R.items.map((r) => (
            <label key={r.id} className={`room room-${r.id}`} style={{ gridArea: r.id }}>
              <input type="checkbox" className="sr-only" checked={picked.includes(r.id)} onChange={(e) => toggle(r, e.target.checked)} />
              <span className="room-name">{r.name}</span>
              <svg viewBox="0 0 120 80" fill="none" aria-hidden="true">{FURNITURE[r.id]}</svg>
              <i aria-hidden="true" />
            </label>
          ))}
        </fieldset>
      </div>
      <div className="planner-go">
        <ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">
          {names.length ? `Plan ${names.length === 1 ? 'this room' : `these ${names.length} rooms`}` : R.button}
        </ArrowButton>
      </div>
    </section>
  );
}
