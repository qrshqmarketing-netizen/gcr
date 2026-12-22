'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { WINDOWS } from '@/data/windows';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Window Replacement page's planner: the picked style is drawn open on a wall, with a row of small windows for the count. Once something
// is picked the button carries it to the estimate steps (EstimateStepper reads ?windows=).
const P = WINDOWS.planner;

function Opening({ id }) {
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <defs><clipPath id="wr-hole"><path d="M110 30H370V240H110Z" /></clipPath></defs>
      <g clipPath="url(#wr-hole)">
        <path fill="#5d7f90" d="M110 30H370V240H110Z" /><circle cx="318" cy="80" r="22" fill="#f3cf6b" />
        <path fill="#7f9b7c" d="M100 206Q170 140 246 190T390 168V250H100Z" /><path fill="#5f7d5e" d="M100 228Q200 196 380 222V250H100Z" />
        <path stroke="#4f3f2d" strokeWidth="6" d="M172 226V176" /><circle cx="172" cy="158" r="28" fill="#55754f" />
      </g>
      <path className="wr-frame" d="M110 30H370V240H110Z" /><path className="wr-sill" d="M92 248H388" />
      {id === 'casement' ? <><path className="wr-bar" d="M240 30V240" /><path className="wr-sash" d="M370 30L298 52V262L370 240Z" /><path className="wr-move" d="M282 128Q268 150 282 172M274 164L282 172L290 163" /></> : null}
      {id === 'slider' ? <><path className="wr-sash" d="M110 30H246V240H110Z" /><path className="wr-sash" d="M196 38H332V232H196Z" /><path className="wr-move" d="M350 135H292M302 125L292 135L302 145" /></> : null}
      {id === 'hung' ? <><path className="wr-sash" d="M110 30H370V138H110Z" /><path className="wr-sash" d="M118 92H362V200H118Z" /><path className="wr-move" d="M240 232V168M230 178L240 168L250 178" /></> : null}
      {id === 'picture' ? <path className="wr-shine" d="M140 120L212 48M140 156L248 48" /> : null}
    </svg>
  );
}

export default function WindowPlanner() {
  const [style, setStyle] = useState(P.styles[0]);
  const [count, setCount] = useState(P.counts[1]);
  const [touched, setTouched] = useState(false);
  const note = `${style.name.toLowerCase()}; ${count.id === 'unsure' ? 'not sure how many' : `${count.name} windows`}`;
  const query = new URLSearchParams({ service: 'Windows', ...(touched ? { windows: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="wr-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="wr-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('wr-style', P.styleLabel, P.styles, style, setStyle)}
          {group('wr-count', P.countLabel, P.counts, count, setCount)}
        </div>
        <div className="lot-plan">
          <Opening id={style.id} />
          <div className="wr-count" aria-hidden="true">{Array.from({ length: count.n }, (_, i) => <i key={i} />)}{count.n ? null : <b>?</b>}</div>
          <p aria-live="polite">{style.text} {count.id === 'unsure' ? P.noteUnsure : P.note}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
