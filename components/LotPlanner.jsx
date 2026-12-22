'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { ADDITIONS } from '@/data/additions';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The lot on the Room Additions page: two radio groups (which room, which side of the house) move a drawn room around the house. Once the
// visitor has picked something, the button carries it to the free estimate steps (EstimateStepper reads ?addition=).
const L = ADDITIONS.lot;
const HOUSE = { x: 150, y: 128, w: 180, h: 112 };

// Where the new room sits: its width runs along the house wall, its depth into the yard
function spot([w, d], place) {
  const midX = HOUSE.x + HOUSE.w / 2;
  if (place === 'back') return { x: midX - w / 2 - 20, y: HOUSE.y - d, width: w, height: d };
  if (place === 'front') return { x: midX - w / 2 - 34, y: HOUSE.y + HOUSE.h, width: w, height: d };
  return { x: HOUSE.x + HOUSE.w, y: HOUSE.y + (HOUSE.h - w) / 2, width: d, height: w };
}

export default function LotPlanner() {
  const [room, setRoom] = useState(L.rooms[0]);
  const [place, setPlace] = useState(L.places[0]);
  const [touched, setTouched] = useState(false);
  const box = spot(room.size, place.id);
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  const query = new URLSearchParams({ service: 'Room addition', ...(touched ? { addition: `${room.name}, ${place.name.toLowerCase()} of the house` } : {}) });
  const pick = (set, value) => {
    set(value);
    setTouched(true);
  };
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => pick(set, o)} />
            <span>{o.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="lot-title">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{L.badge}</p>
          <h2 className="h2" id="lot-title"><Accent text={L.title} accent={L.accent} /></h2>
          <p className="lot-text">{L.text}</p>
          {group('lot-room', L.roomLabel, L.rooms, room, setRoom)}
          {group('lot-place', L.placeLabel, L.places, place, setPlace)}
        </div>
        <div className="lot-plan">
          <svg viewBox="0 0 480 372" fill="none" aria-hidden="true">
            <rect className="lot-line" x="8" y="8" width="464" height="326" />
            <rect className="lot-setback" x="40" y="36" width="400" height="286" />
            <path className="lot-soft" d="M214 240V334M242 240V334M8 344H472M8 366H472" />
            <path className="lot-dash" d="M20 355H460" />
            <g className="lot-tree"><circle cx="80" cy="106" r="24" /><circle cx="108" cy="88" r="14" /><circle cx="404" cy="70" r="20" /><circle cx="76" cy="284" r="19" /><circle cx="400" cy="290" r="16" /></g>
            <path className="lot-house" d="M150 128H330V240H150Z" />
            <path className="lot-soft" d="M150 128L206 184M330 128L274 184M150 240L206 184M330 240L274 184M206 184H274" />
            <rect className="lot-new" x={box.x} y={box.y} width={box.width} height={box.height} style={{ x: box.x, y: box.y, width: box.width, height: box.height }} />
            <text className="lot-new-text" style={{ transform: `translate(${cx}px, ${cy}px)${box.width < 60 ? ' rotate(-90deg)' : ''}` }} dy="4">{room.short}</text>
            <text x="240" y="216">Your house</text>
            <text x="98" y="26">Property line</text>
            <text x="92" y="54" className="lot-hint">How close you can build</text>
          </svg>
          <p aria-live="polite">{room.text} {place.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{touched ? L.buttonPicked : L.button}</ArrowButton></div>
    </section>
  );
}
