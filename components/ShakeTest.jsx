'use client';

import { useState } from 'react';
import { RETROFIT } from '@/data/retrofit';

// Two houses on the same ground. The slider pushes the ground and concrete sideways; the bolted house goes along, the other stays behind and
// then slips off the edge. Nothing moves on its own.
const S = RETROFIT.shake;

function House({ v, bolted }) {
  const x = v * 7;
  const slip = Math.max(0, v - 5);
  return (
    <svg viewBox="0 0 360 270" fill="none" aria-hidden="true">
      <g transform={`translate(${x} 0)`}>
        <path fill="#5a4c3a" d="M-90 206H400V270H-90Z" /><path stroke="#8a7657" strokeWidth="3" d="M-90 206H400M40 230H64M120 246H150M210 228H240M286 250H310" />
        <path fill="#b9b9b5" d="M62 176H232V230H62Z" />
      </g>
      <g className="eq-house" transform={bolted ? `translate(${x} 0)` : `translate(${Math.min(x, 6)} ${slip * 1.8}) rotate(${slip * -1.5} 232 176)`}>
        <path fill="#c99d62" d="M62 164H232V176H62Z" /><path fill="#eef2f3" d="M70 94H224V164H70Z" /><path fill="#e6c26a" d="M52 98L147 36L242 98Z" />
        <path fill="#3c5164" d="M132 116H162V164H132ZM86 112H116V138H86ZM178 112H208V138H178Z" />
      </g>
      {bolted ? <path className="eq-bolt" transform={`translate(${x} 0)`} d="M84 158V200M76 158H92M210 158V200M202 158H218" /> : null}
    </svg>
  );
}

export default function ShakeTest() {
  const [v, setV] = useState(7);
  const state = S.states.find((s) => v <= s.until);
  return (
    <div className="eq-shake">
      <div className="eq-pair">
        <figure><House v={v} /><figcaption>{S.loose}</figcaption></figure>
        <figure><House v={v} bolted /><figcaption>{S.bolted}</figcaption></figure>
      </div>
      <label className="pt-range">
        <span className="sr-only">{S.label}</span>
        <input type="range" min="0" max="10" value={v} aria-valuetext={state.text} onChange={(e) => setV(Number(e.target.value))} />
        <span className="pt-ends" aria-hidden="true"><span>{S.from}</span><span>{S.to}</span></span>
      </label>
      <p className="eq-say" aria-live="polite">{state.text}</p>
      <p className="eq-note">{S.note}</p>
    </div>
  );
}
