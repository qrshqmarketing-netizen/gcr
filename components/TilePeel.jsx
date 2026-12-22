'use client';

import { useState } from 'react';
import { BATHROOM } from '@/data/bathroom';

// A shower wall in four layers. Picking a layer slides the ones in front of it aside; it starts at the membrane, the one people never see.
const L = BATHROOM.layers;

export default function TilePeel() {
  const [at, setAt] = useState(1);
  // How far each layer reaches across the wall: narrow in front of the picked one, stepped behind it, the framing always full width
  const width = (i) => (i === L.items.length - 1 ? 100 : i < at ? 9 + i * 8 : 78 + (i - at) * 8);
  return (
    <div className="bt-peel">
      <div className="bt-stack" aria-hidden="true">
        {L.items.map((l, i) => <div key={l.id} className={`bt-layer bt-${l.id}`} style={{ width: `${width(i)}%`, zIndex: L.items.length - i }}>{l.id === 'frame' ? <><i /><i /><b /></> : null}</div>)}
      </div>
      <fieldset>
        <legend className="sr-only">{L.label}</legend>
        {L.items.map((l, i) => (
          <label key={l.id}>
            <input type="radio" name="bt-layer" className="sr-only" checked={at === i} onChange={() => setAt(i)} />
            <span className="bt-num" aria-hidden="true">{i + 1}</span>
            <span><b>{l.name}</b><span>{l.text}</span></span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
