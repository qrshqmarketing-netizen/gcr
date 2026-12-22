'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { EXTERIOR } from '@/data/exterior';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Exterior Painting page's planner: the picked parts of a drawn house take the picked color, the rest stays bare grey. Once something is
// picked the button carries it to the estimate steps (EstimateStepper reads ?paint=).
const P = EXTERIOR.planner;
const BARE = '#77756f';

function House({ parts, color }) {
  const f = (id, c) => ({ fill: parts.includes(id) ? c : BARE });
  return (
    <svg className="ep-house" viewBox="0 0 520 330" fill="none" aria-hidden="true">
      <path className="ep-roof" d="M290 136L330 84H474L506 136Z" />
      <path style={f('walls', color.walls)} d="M304 136H490V290H304Z" />
      <path style={f('walls', color.walls)} d="M84 146L200 58L316 146V290H84Z" />
      <path className="ep-lap" d="M84 166H316M84 186H316M84 206H316M84 226H316M84 246H316M84 266H316M112 126H288M138 106H262M316 156H490M316 176H490" />
      <path style={f('trim', color.trim)} d="M200 36L342 144L332 158L200 58L68 158L58 144Z" />
      <path style={f('trim', color.trim)} d="M100 178H172V244H100ZM206 178H270V290H206ZM330 184H478V290H330ZM304 132H510V144H316Z" />
      <path className="ep-glass" d="M108 186H132V236H108ZM140 186H164V236H140Z" />
      <path style={f('door', color.door)} d="M214 186H262V290H214Z" /><path className="ep-glass" d="M222 194H254V216H222Z" /><circle className="ep-knob" cx="254" cy="244" r="3" />
      <path style={f('garage', color.trim)} d="M340 194H468V290H340Z" /><path className="ep-lap dark" d="M340 218H468M340 242H468M340 266H468M372 194V290M404 194V290M436 194V290" />
      <path style={f('fence', color.walls)} d="M6 290V238L13 230L20 238V290ZM26 290V238L33 230L40 238V290ZM46 290V238L53 230L60 238V290ZM66 290V238L73 230L80 238V290ZM4 248H82V256H4ZM4 274H82V282H4Z" />
      <path className="ep-line" d="M0 290H520" />
    </svg>
  );
}

export default function HousePainter() {
  const [parts, setParts] = useState(['walls', 'trim']);
  const [color, setColor] = useState(P.colors[2]);
  const [touched, setTouched] = useState(false);
  const names = P.parts.filter((p) => parts.includes(p.id)).map((p) => p.name.toLowerCase()).join(', ');
  const tone = color.id === 'unsure' ? 'color not sure yet' : color.name.toLowerCase();
  const query = new URLSearchParams({ service: 'Painting', ...(touched ? { paint: [names, tone].filter(Boolean).join('; ') } : {}) });
  const toggle = (id) => { setParts((x) => (x.includes(id) ? x.filter((p) => p !== id) : [...x, id])); setTouched(true); };
  return (
    <section className="planner lot" aria-labelledby="ep-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="ep-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          <fieldset className="lot-set">
            <legend>{P.partLabel}</legend>
            <div>
              {P.parts.map((o) => <label key={o.id}><input type="checkbox" className="sr-only" checked={parts.includes(o.id)} onChange={() => toggle(o.id)} /><span>{o.name}</span></label>)}
            </div>
          </fieldset>
          <fieldset className="lot-set ep-colors">
            <legend>{P.colorLabel}</legend>
            <div>
              {P.colors.map((o) => (
                <label key={o.id}><input type="radio" name="ep-color" className="sr-only" checked={color.id === o.id} onChange={() => { setColor(o); setTouched(true); }} /><span><i style={{ background: o.walls }} aria-hidden="true" />{o.name}</span></label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="lot-plan">
          <House parts={parts} color={color} />
          <p aria-live="polite">{parts.length ? `${color.text} ${P.note}` : P.none}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
