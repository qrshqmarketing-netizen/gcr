'use client';

import { useState } from 'react';
import { PAVERS } from '@/data/pavers';

// A cut through the ground that fills up layer by layer with the slider
const L = PAVERS.layers;
const ROCKS = Array.from({ length: 120 }, (_, i) => [((i * 53) % 560) + 2, 202 + ((i * 23) % 49), 6 + ((i * 5) % 6)]);

export default function GroundUp() {
  const [n, setN] = useState(3);
  return (
    <div className="pv-up">
      <svg viewBox="0 0 560 340" fill="none" aria-hidden="true">
        <path fill="#6a5840" d="M0 262H560V340H0Z" /><path stroke="#4f412e" strokeWidth="4" strokeLinecap="round" d="M40 292H78M150 314H196M270 288H300M372 316H420M470 290H512" />
        <path stroke="rgb(255 255 255 / 40%)" strokeWidth="2" strokeDasharray="7 8" d="M0 112H560" />
        {n > 0 ? <><path fill="#8f8a80" d="M0 190H560V262H0Z" />{ROCKS.map(([x, y, r]) => <circle key={`${x} ${y}`} cx={x} cy={y} r={r} fill={r % 2 ? '#a7a298' : '#777268'} />)}</> : null}
        {n > 1 ? <path fill="#e3d09f" d="M0 164H560V190H0Z" /> : null}
        {n > 2 ? Array.from({ length: 7 }, (_, i) => <rect key={i} x={i * 80 + 5} y="112" width="70" height="52" rx="3" fill={['#b9694a', '#a85b3f', '#c67a59'][i % 3]} />) : null}
        {n > 3 ? <path fill="#efe0b6" d={Array.from({ length: 8 }, (_, i) => `M${i * 80 - 5} 114h10v50h-10Z`).join('')} /> : null}
        {n > 3 ? <><path stroke="#c99d62" strokeWidth="8" strokeLinecap="round" d="M470 6L424 84" /><path fill="#e6c26a" d="M398 76L446 104L434 112H384Z" /></> : null}
      </svg>
      <div>
        <ol role="list">{L.items.map((l, i) => <li key={l.name} className={i === n ? 'on' : i < n ? 'done' : undefined}><b>{l.name}</b><span>{l.text}</span></li>)}</ol>
        <label className="pt-range">
          <span className="sr-only">{L.label}</span>
          <input type="range" min="0" max="4" value={n} aria-valuetext={`${L.items[n].name}. ${L.items[n].text}`} onChange={(e) => setN(Number(e.target.value))} />
          <span className="pt-ends" aria-hidden="true"><span>{L.from}</span><span>{L.to}</span></span>
        </label>
        <p className="pt-note">{L.note}</p>
      </div>
    </div>
  );
}
