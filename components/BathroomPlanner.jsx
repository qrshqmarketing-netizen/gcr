'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { BATHROOM } from '@/data/bathroom';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The bathroom page's planner: how you bathe and who uses the room redraw one wall of the bathroom. Once something is picked the button
// carries it to the estimate steps (EstimateStepper reads ?bathroom=).
const B = BATHROOM.planner;

function Shower({ x, w, access }) {
  const r = x + w;
  return (
    <g className="bt-new">
      <rect className="bt-glass" x={x} y="66" width={w} height="224" />
      <path d={`M${r} 96H${r - 34}V108M${r - 48} 108H${r - 20}`} />
      <path className="bt-drops" d={`M${r - 44} 120V150M${r - 34} 126V162M${r - 24} 120V150`} />
      {access
        ? <path d={`M${x + 22} 200H${x + w - 34}M${r - 14} 140V214M${r - 14} 156L${r - 28} 146`} />
        : <path d={`M${x - 6} 290V278H${r}V290M${x + 12} 168V200`} />}
    </g>
  );
}
function Tub({ x, w, access }) {
  const r = x + w;
  return (
    <g className="bt-new">
      <path className="bt-glass" d={`M${x} 214H${r}Q${r - 2} 284 ${r - 34} 284H${x + 34}Q${x + 2} 284 ${x} 214Z`} />
      <path d={`M${x - 6} 214H${r + 6}M${x + 16} 214V176Q${x + 16} 164 ${x + 28} 164Q${x + 38} 164 ${x + 38} 178`} />
      {access ? <path d={`M${x + 54} 190H${r - 12}M${r - 12} 190V206M${x + 54} 190V206`} /> : null}
    </g>
  );
}

function Wall({ bath, who }) {
  const access = who === 'access';
  const twin = who === 'two' || who === 'kids';
  const sinks = twin ? [76, 146] : [111];
  return (
    <svg viewBox="0 0 480 330" fill="none" aria-hidden="true">
      <path className="bt-tiles" d="M20 80H460M20 122H460M20 164H460M20 206H460M20 248H460M62 38V290M104 38V290M146 38V290M188 38V290M230 38V290M272 38V290M314 38V290M356 38V290M398 38V290M440 38V290" />
      <rect className="bt-room" x="20" y="38" width="440" height="252" />
      <path className="bt-floor" d="M0 290H480" />
      <g className="bt-vanity">
        <rect x="42" y="202" width="138" height="76" /><path d="M34 200H188M111 202V278M42 240H180" />
        {sinks.map((x) => <path key={x} d={`M${x} 198V184Q${x} 176 ${x + 8} 176Q${x + 15} 176 ${x + 15} 185`} />)}
        {sinks.map((x) => <path key={`m${x}`} className="bt-mirror" d={twin ? `M${x - 25} 160V100A25 25 0 0 1 ${x + 25} 100V160Z` : `M${x - 38} 160V106A38 38 0 0 1 ${x + 38} 106V160Z`} />)}
        {who === 'kids' ? <path className="bt-stool" d="M92 290V272H130V290M88 270H134" /> : null}
      </g>
      {bath === 'shower' ? <Shower x={256} w={184} access={access} /> : null}
      {bath === 'tub' ? <><path className="bt-window" d="M280 66H400V146H280ZM340 66V146" /><Tub x={236} w={204} access={access} /></> : null}
      {bath === 'both' ? <><Tub x={214} w={122} access={false} /><Shower x={356} w={92} access={access} /></> : null}
    </svg>
  );
}

export default function BathroomPlanner() {
  const [bath, setBath] = useState(B.baths[0]);
  const [who, setWho] = useState(B.who[0]);
  const [touched, setTouched] = useState(false);
  const query = new URLSearchParams({ service: 'Bathroom remodeling', ...(touched ? { bathroom: `${bath.id === 'both' ? 'Shower and tub' : bath.name} ${who.short}` } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.id}>
            <input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} />
            <span>{o.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="bt-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{B.badge}</p>
          <h2 className="h2" id="bt-planner"><Accent text={B.title} accent={B.accent} /></h2>
          <p className="lot-text">{B.text}</p>
          {group('bt-bath', B.bathLabel, B.baths, bath, setBath)}
          {group('bt-who', B.whoLabel, B.who, who, setWho)}
        </div>
        <div className="lot-plan">
          <Wall bath={bath.id} who={who.id} />
          <p aria-live="polite">{bath.text} {who.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{B.button}</ArrowButton></div>
    </section>
  );
}
