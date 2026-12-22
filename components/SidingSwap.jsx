'use client';

import { useState } from 'react';
import { SIDING } from '@/data/siding';

// One house, two materials: the slider moves the line between vinyl (left) and stucco (right)
const S = SIDING.swap;
const DOTS = Array.from({ length: 260 }, (_, i) => [80 + ((i * i * 31 + i * 17) % 800), 92 + ((i * 5) % 310)]);
const WALLS = 'M100 220H860V400H100ZM100 220L250 96L400 220Z';

export default function SidingSwap() {
  const [at, setAt] = useState(50);
  const x = 60 + at * 8.4;
  return (
    <div className="sd-swap">
      <svg viewBox="0 0 960 460" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="sd-walls"><path d={WALLS} /></clipPath>
          <clipPath id="sd-left"><path d={`M0 0H${x}V460H0Z`} /></clipPath><clipPath id="sd-right"><path d={`M${x} 0H960V460H${x}Z`} /></clipPath>
        </defs>
        <path fill="#cfe0e6" d="M0 0H960V460H0Z" /><path fill="#8fa77f" d="M0 400H960V460H0Z" />
        <path fill="#565c61" d="M352 132H820L892 226H400Z" />
        <g clipPath="url(#sd-walls)">
          <g clipPath="url(#sd-left)"><path fill="#a9c0c4" d="M0 0H960V460H0Z" />{Array.from({ length: 16 }, (_, i) => <path key={i} fill="#7f9ba1" d={`M0 ${96 + i * 20}H960V${100 + i * 20}H0Z`} />)}</g>
          <g clipPath="url(#sd-right)"><path fill="#ecdcb9" d="M0 0H960V460H0Z" />{DOTS.map(([cx, cy]) => <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="2.4" fill="#d3c096" />)}</g>
        </g>
        <path stroke="#fff" strokeWidth="14" strokeLinejoin="round" d="M80 236L250 96L420 236" />
        {[[190, 262, 120, 90], [470, 262, 110, 90], [720, 262, 100, 90]].map(([a, b, w, h]) => <g key={a}><path fill="#fff" d={`M${a - 10} ${b - 10}h${w + 20}v${h + 20}h-${w + 20}Z`} /><path fill="#3c5164" d={`M${a} ${b}h${w / 2 - 4}v${h}h-${w / 2 - 4}ZM${a + w / 2 + 4} ${b}h${w / 2 - 4}v${h}h-${w / 2 - 4}Z`} /></g>)}
        <circle cx="250" cy="184" r="24" fill="#3c5164" stroke="#fff" strokeWidth="9" />
        <path fill="#fff" d="M612 252H686V400H612Z" /><path fill="#8a5a33" d="M622 262H676V400H622Z" /><circle cx="666" cy="336" r="5" fill="#e6c26a" />
        <path stroke="#c9961a" strokeWidth="5" d={`M${x} 40V430`} /><circle cx={x} cy="40" r="12" fill="#c9961a" />
        {at > 14 ? <text x={x - 24} y="48" textAnchor="end">{S.heads[0]}</text> : null}
        {at < 86 ? <text x={x + 24} y="48">{S.heads[1]}</text> : null}
      </svg>
      <label className="pt-range sd-range">
        <span className="sr-only">{S.label}</span>
        <input type="range" min="0" max="100" value={at} aria-valuetext={`${at}% vinyl, ${100 - at}% stucco`} onChange={(e) => setAt(Number(e.target.value))} />
        <span className="pt-ends" aria-hidden="true"><span>All stucco</span><span>All vinyl</span></span>
      </label>
    </div>
  );
}
