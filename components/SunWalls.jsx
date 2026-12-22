'use client';

import { useState } from 'react';
import { PAINT } from '@/data/paint';

// The house from above with the sun going round it, east to south to west. The slider runs from morning (0) to evening (12); each wall's
// glow follows the angle the sun reaches it at.
const S = PAINT.sun;

export default function SunWalls() {
  const [t, setT] = useState(10);
  const a = ((t + 0.5) / 13) * Math.PI;
  const sun = [Math.round(300 + 235 * Math.cos(a)), Math.round(190 + 150 * Math.sin(a))];
  const lit = { n: 0, e: Math.max(0, Math.cos(a)), s: Math.sin(a), w: Math.max(0, -Math.cos(a)) };
  const time = S.times.find((x) => t <= x.until);
  const glow = (id) => ({ opacity: Number(lit[id].toFixed(2)) });
  return (
    <div className="pt-sun">
      <svg viewBox="0 0 600 400" fill="none" aria-hidden="true">
        <path className="pt-path" d="M535 190A235 150 0 0 1 65 190" />
        <path className="pt-top" d="M190 110H410V270H190ZM190 110L255 190H345L410 110M190 270L255 190M345 190L410 270" />
        <path className="pt-side" d="M182 102H418V278H182Z" />
        <path className="pt-lit" style={glow('e')} d="M418 98V282" /><path className="pt-lit" style={glow('s')} d="M178 278H422" /><path className="pt-lit" style={glow('w')} d="M182 98V282" />
        <text x="300" y="86">{S.walls.n}</text><text x="300" y="308">{S.walls.s}</text><text x="454" y="195">{S.walls.e}</text><text x="146" y="195">{S.walls.w}</text>
        <g className="pt-disc" transform={`translate(${sun[0]} ${sun[1]})`}><circle r="20" /><path d="M0-30V-38M0 30V38M-30 0H-38M30 0H38M21-21L27-27M-21-21L-27-27M21 21L27 27M-21 21L-27 27" /></g>
      </svg>
      <div>
        <p className="pt-time" aria-live="polite"><b>{time.name}</b><span>{time.text}</span></p>
        <label className="pt-range">
          <span className="sr-only">{S.label}</span>
          <input type="range" min="0" max="12" value={t} aria-valuetext={time.name} onChange={(e) => setT(Number(e.target.value))} />
          <span className="pt-ends" aria-hidden="true"><span>{S.from}</span><span>{S.to}</span></span>
        </label>
        <p className="pt-note">{S.note}</p>
      </div>
    </div>
  );
}
