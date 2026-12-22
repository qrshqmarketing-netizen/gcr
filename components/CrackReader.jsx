'use client';

import { useState } from 'react';
import { FOUNDATION } from '@/data/foundation';

// Four cracks on the surface each one shows up in, with what we'd say about it
const C = FOUNDATION.cracks;

const BRICKS = Array.from({ length: 6 }, (_, r) => Array.from({ length: 7 }, (_, c) => ({ x: c * 90 - (r % 2 ? 45 : 0), y: r * 54, out: r === 2 && c === 4 }))).flat();

function Surface({ id }) {
  return (
    <svg viewBox="0 0 540 324" fill="none" aria-hidden="true">
      {id === 'hair' || id === 'zig' ? (
        <>
          <path fill="#c4c2bb" d="M0 0H540V324H0Z" />
          {[[60, 70], [150, 250], [232, 40], [330, 280], [420, 90], [486, 220], [96, 170], [400, 190]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#a9a79f" />)}
          {id === 'hair' ? <path stroke="#77756e" strokeWidth="2" d="M300 84L292 116L302 142L295 176L303 204" /> : <path fill="#3b3a37" d="M196 0L214 0L262 70L228 122L300 178L262 236L318 324L290 324L240 240L276 184L202 128L238 74Z" />}
        </>
      ) : null}
      {id === 'brick' ? (
        <>
          <path fill="#d8cdbd" d="M0 0H540V324H0Z" />
          {BRICKS.map((b) => <path key={`${b.x} ${b.y}`} fill={b.out ? '#c0674a' : '#a5553c'} d={`M${b.x + 4} ${b.y + 4}h82v46h-82Z`} />)}
          <path stroke="#26201c" strokeWidth="11" strokeLinejoin="round" d="M90 0V54H135V108H180V162H225V216H270V270H315V324" />
          <path stroke="#fff" strokeWidth="3" d="M364 112H446V158H364Z" /><path fill="#6f3524" d="M446 112L456 120V166H374L364 158H446Z" />
        </>
      ) : null}
      {id === 'inside' ? (
        <>
          <path fill="#ece5d5" d="M0 60L270 110V324H0Z" /><path fill="#ddd3bd" d="M540 60L270 110V324H540Z" /><path fill="#f8f5ee" d="M0 0H540V60L270 110L0 60Z" />
          <path stroke="#4a463e" strokeWidth="7" strokeLinejoin="round" d="M272 110L292 134L280 152L312 180L300 200L338 232L330 254" />
        </>
      ) : null}
    </svg>
  );
}

export default function CrackReader() {
  const [type, setType] = useState(C.types[1]);
  return (
    <div className="fr-reader">
      <div className="fr-surface"><Surface id={type.id} /></div>
      <fieldset className="lot-set">
        <legend>{C.label}</legend>
        <div>{C.types.map((t) => <label key={t.id}><input type="radio" name="fr-crack" className="sr-only" checked={type.id === t.id} onChange={() => setType(t)} /><span>{t.name}</span></label>)}</div>
        <p aria-live="polite"><b className={type.id === 'hair' ? 'ok' : undefined}>{type.verdict}</b>{type.text}</p>
      </fieldset>
    </div>
  );
}
