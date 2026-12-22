'use client';

import { useState } from 'react';
import { FOUNDATION } from '@/data/foundation';

// A 15-foot floor that drops from 0 to 3 inches with the slider; the marble rolls further the steeper it gets (drawn steeper than real)
const L = FOUNDATION.level;

export default function FloorTilt() {
  const [v, setV] = useState(1.5);
  const state = L.states.find((s) => v <= s.until);
  const drop = v * 22;
  const at = Math.min(1, 0.12 + v * 0.31);
  const x = 60 + 640 * at;
  const inches = `${v} ${v === 1 ? 'inch' : 'inches'}`;
  return (
    <div className="fr-tilt">
      <svg viewBox="0 0 760 200" fill="none" aria-hidden="true">
        <path stroke="#8d8a83" strokeWidth="2" strokeDasharray="7 8" d="M40 92H730" />
        <path fill="#c99d62" d={`M40 92L720 ${92 + drop}V${114 + drop}L40 114Z`} />
        <path stroke="#a87f48" strokeWidth="2" d={[0.2, 0.4, 0.6, 0.8].map((t) => `M${40 + 680 * t} ${92 + drop * t}v22`).join('')} />
        <circle cx={x} cy={92 + drop * ((x - 40) / 680) - 15} r="15" fill="#3c5164" /><circle cx={x - 5} cy={92 + drop * ((x - 40) / 680) - 20} r="4" fill="#fff" />
        {v > 0 ? <path stroke="#8a680d" strokeWidth="3" d={`M738 92V${92 + drop}M730 92H746M730 ${92 + drop}H746`} /> : null}
      </svg>
      <div>
        <p className="fr-inch"><b>{inches}</b> {L.unit}</p>
        <label className="pt-range">
          <span className="sr-only">{L.label}</span>
          <input type="range" min="0" max="3" step="0.5" value={v} aria-valuetext={`${inches}. ${state.text}`} onChange={(e) => setV(Number(e.target.value))} />
        </label>
        <p className="fr-say" aria-live="polite">{state.text}</p>
        <p className="fr-note">{L.note}</p>
      </div>
    </div>
  );
}
