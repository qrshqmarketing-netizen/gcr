'use client';

import { RawImg } from '@/components/Img';
import { useState } from 'react';
import { BATHROOM } from '@/data/bathroom';
import InView from './InView';

// One shower wall in four pictures from the same spot, one behind the other. Picking a layer slides the ones in front of it aside. It opens
// on the finished tile and peels back to the membrane, the one people never see, when it comes on screen.
const L = BATHROOM.layers;
const src = (id, small) => `/images/bathroom-remodeling/layer-${id}${small ? '-s' : ''}.webp`;

export default function TilePeel() {
  const [at, setAt] = useState(1);
  // How far each layer reaches across the wall: narrow in front of the picked one, stepped behind it, the framing always full width
  const width = (i) => (i === L.items.length - 1 ? 100 : i < at ? 9 + i * 8 : 78 + (i - at) * 8);
  return (
    <div className="bx-peel">
      <InView className="bx-stack" amount={0.45} aria-hidden="true">
        {L.items.map((l, i) => (
          <div key={l.id} style={{ '--w': `${width(i)}%`, zIndex: L.items.length - i }}>
            <RawImg src={src(l.id)} srcSet={`${src(l.id, true)} 640w, ${src(l.id)} 1080w`} sizes="(min-width: 1200px) 640px, 100vw" alt={`Shower wall, layer ${i + 1}: ${l.name}`} loading="lazy" decoding="async" />
            {i < L.items.length - 1 ? <i /> : null}
          </div>
        ))}
      </InView>
      <fieldset>
        <legend className="sr-only">{L.label}</legend>
        {L.items.map((l, i) => (
          <label key={l.id}>
            <input type="radio" name="bt-layer" className="sr-only" checked={at === i} onChange={() => setAt(i)} />
            <span className="bx-num" aria-hidden="true">{i + 1}</span>
            <span><b>{l.name}</b><span>{l.text}</span></span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
