'use client';

import { useState } from 'react';
import { KITCHEN } from '@/data/kitchen';

// Keep the sink and the range on the wall or move them to the island: the drawing (a cut through the kitchen, floor included) shows the
// lines that have to follow, the text what each move involves. It starts with the sink moved, so there is something to see.
const M = KITCHEN.move;

export default function KitchenMove() {
  const [moved, setMoved] = useState({ sink: true, range: false });
  const { sink, range } = moved;
  return (
    <div className="kt-move">
      <svg viewBox="0 0 680 370" fill="none" aria-hidden="true">
        <path className="kt-shell" d="M40 40H660M40 40V262H660V40M40 276H660" />
        <path className="kt-cab" d="M46 178H300V262H46ZM420 178H630V262H420Z" />
        <path className="kt-cab-line" d="M110 186V262M174 186V262M238 186V262M490 186V262M560 186V262" />
        <path className="kt-top" d="M46 178H306M414 178H636" />
        <path className="kt-water" d={sink ? 'M46 304H480V206' : 'M46 304H110V206'} />
        <path className="kt-drain" d={sink ? 'M46 330H498V206' : 'M46 330H128V206'} />
        <path className="kt-power" d={range ? 'M46 290H574V262' : 'M46 290H232V262'} />
        <path className="kt-duct" d={range ? 'M574 78V54H232V14' : 'M232 78V14'} />
        <g className="kt-part" style={{ transform: `translateX(${sink ? 370 : 0}px)` }}>
          <path className="kt-fix" d="M88 178V206H150V178" /><path className="kt-tap" d="M119 178V146Q119 132 132 132Q144 132 144 146V152" />
        </g>
        <g className="kt-part" style={{ transform: `translateX(${range ? 342 : 0}px)` }}>
          <path className="kt-fix" d="M196 172H268V262H196ZM206 200H258V244H206Z" /><path className="kt-tap" d="M206 168H222M242 168H258" />
          <path className="kt-fix" d="M212 78H252L272 112H192Z" />
        </g>
        <text x="360" y="352">Under the floor</text>
      </svg>
      <div>
        {M.parts.map((p) => (
          <fieldset className="lot-set" key={p.id}>
            <legend>{p.name}</legend>
            <div>
              {M.spots.map((name, i) => (
                <label key={name}>
                  <input type="radio" name={`kt-${p.id}`} className="sr-only" checked={moved[p.id] === Boolean(i)} onChange={() => setMoved((x) => ({ ...x, [p.id]: Boolean(i) }))} />
                  <span>{name}</span>
                </label>
              ))}
            </div>
            <p aria-live="polite">{moved[p.id] ? p.move : p.keep}</p>
          </fieldset>
        ))}
        <p className="kt-result" aria-live="polite">{sink || range ? M.result.move : M.result.keep}</p>
      </div>
    </div>
  );
}
