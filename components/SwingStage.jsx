'use client';

import { useState } from 'react';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';

// The lift moves along the building: the parts behind it are painted, the parts ahead are still faded, and the way in is marked in green.
// On phones the drawing is wider than the screen; --cx picks the crop so the lift and the door in use both show
const S = COMMERCIAL_PAINT.stage;
const PARTS = [0, 1, 2, 3];

export default function SwingStage() {
  const [n, setN] = useState(0);
  const stop = S.stops[n];
  const side = n === 2;
  return (
    <div className="cx-stage" style={{ '--cx': [0.6, 1.2, 3, 3, 3][n] }}>
      <svg viewBox="0 0 1080 400" fill="none" aria-hidden="true">
        <path fill="#7f9fae" d="M0 0H1080V400H0Z" /><path fill="#8b8f8d" d="M0 330H1080V400H0Z" /><path fill="#b9bcb8" d="M0 330H1080V340H0Z" />
        {PARTS.map((p) => (
          <g key={p} transform={`translate(${90 + p * 225} 0)`}>
            <path fill={p < n ? '#e8d7b2' : p === n ? '#d8cfbb' : '#bdb7a9'} d="M0 60H225V330H0Z" />
            {p === n ? <path fill="#e8d7b2" d="M0 60H225V150L190 156L160 146L120 158L70 148L30 157L0 150Z" /> : null}
            {[84, 164].map((y) => [30, 130].map((x) => <path key={`${x}${y}`} fill="#4e7385" stroke="#fff" strokeWidth="6" d={`M${x} ${y}h64v48h-64Z`} />))}
            {p === 2 ? <path fill="#3c5164" stroke="#fff" strokeWidth="6" d="M76 254H148V330H76Z" /> : <path fill="#4e7385" stroke="#fff" strokeWidth="6" d="M30 250h164v44h-164Z" />}
          </g>
        ))}
        <path fill="#5b6266" d="M80 46H1000V62H80Z" />
        {/* the side door at the far end, and the way in */}
        <path fill="#aaa494" d="M990 90L1040 108V330H990Z" /><path fill="#3c5164" stroke="#fff" strokeWidth="4" d="M1002 262L1028 266V330H1002Z" />
        <g transform={side ? 'translate(1015 0)' : 'translate(652 0)'}><path stroke="#58c07a" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" d="M0 388V350M-14 363L0 348L14 363" /></g>
        {n < 4 ? (
          <g className="cx-lift" style={{ transform: `translateX(${n * 225}px)` }}>
            <path stroke="#e39a2d" strokeWidth="13" strokeLinejoin="round" d="M250 338L160 262L236 196" /><path fill="#e39a2d" d="M206 326H292V352H206Z" /><circle cx="224" cy="354" r="13" fill="#26282a" /><circle cx="274" cy="354" r="13" fill="#26282a" />
            <circle cx="208" cy="128" r="10" fill="#f4c430" /><path fill="#e8662c" d="M196 140H220L223 176H193Z" /><path stroke="#e8662c" strokeWidth="7" strokeLinecap="round" d="M218 146L240 130" /><path fill="#fff" d="M236 118H256V130H236Z" />
            <path stroke="#e39a2d" strokeWidth="6" d="M172 164H258V200H172ZM200 164V200M230 164V200" />
            {[112, 306].map((x) => <g key={x}><path fill="#e8662c" d={`M${x} 324L${x + 11} 360H${x - 11}Z`} /><path fill="#fff" d={`M${x - 5} 340h10l2 7h-14Z`} /></g>)}
          </g>
        ) : null}
      </svg>
      <div className="cx-under">
        <p aria-live="polite"><b>{stop.name}</b> {stop.text}</p>
        <label className="pt-range">
          <span className="sr-only">{S.label}</span>
          <input type="range" min="0" max="4" value={n} aria-valuetext={stop.name} onChange={(e) => setN(Number(e.target.value))} />
          <span className="pt-ends" aria-hidden="true"><span>{S.from}</span><span>{S.to}</span></span>
        </label>
      </div>
      <p className="pt-note">{S.note}</p>
    </div>
  );
}
