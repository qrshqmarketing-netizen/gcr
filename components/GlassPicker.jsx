'use client';

import { useState } from 'react';
import { WINDOWS } from '@/data/windows';

// A window cut through and seen edge on: heat and noise come from the left, and the picked glass decides how much is left on the right. The
// widths show the idea only; no ratings are given.
const G = WINDOWS.glass;
const PANES = { single: [250], double: [228, 272], triple: [206, 250, 294], laminated: [242, 256] };
const LEFT = { single: [11, 5], double: [5, 4], triple: [3, 2], laminated: [8, 2] }; // [heat line width, noise arcs] that get through

export default function GlassPicker() {
  const [type, setType] = useState(G.types[1]);
  const panes = PANES[type.id];
  const [heat, sound] = LEFT[type.id];
  const first = panes[0] - 8;
  const last = panes[panes.length - 1] + 8;
  return (
    <div className="wr-glass">
      <svg viewBox="0 0 500 330" fill="none" aria-hidden="true">
        <path fill="#4c5b64" d={`M0 0H${first}V330H0Z`} /><path fill="#55514a" d={`M${last} 0H500V330H${last}Z`} />
        {type.id === 'double' || type.id === 'triple' ? <path fill="#8fb7c9" fillOpacity=".34" d={`M${first} 0H${last}V330H${first}Z`} /> : null}
        {type.id === 'laminated' ? <path fill="#e6c26a" d="M246 0H252V330H246Z" /> : null}
        {panes.map((x) => <path key={x} fill="#dcecf3" d={`M${x - 5} 0H${x + 5}V330H${x - 5}Z`} />)}
        <path stroke="#e58a52" strokeWidth="13" d={`M40 110H${first - 26}`} /><path fill="#e58a52" d={`M${first - 30} 92L${first - 6} 110L${first - 30} 128Z`} />
        <path stroke="#e58a52" strokeWidth={heat} d={`M${last + 10} 110H430`} /><path fill="#e58a52" d={`M430 ${110 - heat - 5}L${440 + heat} 110L430 ${110 + heat + 5}Z`} />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} stroke="#cfe3ec" strokeWidth="4" strokeLinecap="round" d={`M${50 + i * 21} ${224 - i * 5}Q${62 + i * 21} 246 ${50 + i * 21} ${268 + i * 5}`} />)}
        {Array.from({ length: sound }, (_, i) => <path key={i} stroke="#cfe3ec" strokeWidth={sound > 3 ? 4 : 2.5} strokeLinecap="round" d={`M${last + 28 + i * 24} 228Q${last + 38 + i * 24} 246 ${last + 28 + i * 24} 264`} />)}
        <text x="40" y="36">{G.outside}</text><text x="460" y="36" textAnchor="end">{G.inside}</text>
        <text x="40" y="84">{G.heat}</text><text x="40" y="204">{G.sound}</text>
      </svg>
      <fieldset className="lot-set">
        <legend>{G.label}</legend>
        <div>
          {G.types.map((o) => <label key={o.id}><input type="radio" name="wr-glass" className="sr-only" checked={type.id === o.id} onChange={() => setType(o)} /><span>{o.name}</span></label>)}
        </div>
        <p aria-live="polite">{type.text}</p>
        <a href={G.link.href}>{G.link.label}</a>
      </fieldset>
    </div>
  );
}
