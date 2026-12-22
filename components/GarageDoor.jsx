'use client';

import { useState } from 'react';
import { ADU } from '@/data/adu';

// A garage whose door follows a slider; behind it, the small home it could become. It starts partly open, so the idea reads without touching it.
export default function GarageDoor() {
  const [open, setOpen] = useState(55);
  return (
    <figure className="garage">
      <svg viewBox="0 0 560 390" fill="none" aria-hidden="true">
        <defs><clipPath id="garage-opening"><rect x="80" y="142" width="400" height="208" /></clipPath></defs>
        <path className="g-wall" d="M40 350V130L280 34L520 130V350Z" />
        <path className="g-eave" d="M18 140L280 34L542 140" />
        <circle className="g-line" cx="280" cy="94" r="17" />
        <g clipPath="url(#garage-opening)">
          <rect className="g-room" x="80" y="142" width="400" height="208" />
          <path className="g-floor" d="M80 316H480V350H80Z" />
          <rect className="g-glass" x="108" y="176" width="88" height="60" /><path className="g-line" d="M152 176V236M108 206H196" />
          <path className="g-wood" d="M96 268H232V316H96Z" /><path className="g-line" d="M90 268H238M142 268V316M188 268V316M160 268V256Q160 248 168 248H172" />
          <path className="g-soft" d="M252 180H308V316H252Z" /><path className="g-line" d="M298 250V256" />
          <path className="g-bed" d="M334 282H466V306H334Z" /><path className="g-line" d="M334 316V262M466 316V282M334 306H466M340 282Q340 270 352 270H372Q382 270 382 282" />
          <path className="g-line" d="M410 142V180M394 196Q394 180 410 180Q426 180 426 196Z" />
          <g className="g-door" style={{ transform: `translateY(${-open * 2.02}px)` }}>
            <rect x="80" y="142" width="400" height="208" />
            <path d="M80 194H480M80 246H480M80 298H480M180 142V350M280 142V350M380 142V350" />
            <path className="g-handle" d="M262 326H298" />
          </g>
        </g>
        <rect className="g-frame" x="80" y="142" width="400" height="208" />
        <path className="g-ground" d="M0 350H560" />
      </svg>
      <label>
        <span>{ADU.garage.slider}</span>
        <input type="range" min="0" max="100" value={open} onChange={(e) => setOpen(Number(e.target.value))} aria-valuetext={`${open}% open`} style={{ '--v': `${open}%` }} />
      </label>
      <figcaption>{ADU.garage.caption}</figcaption>
    </figure>
  );
}
