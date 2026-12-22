'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { PATIO } from '@/data/patio';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Patio Covers page's planner: the cover and what goes under it, drawn from the side of the house. Once something is picked the button
// carries it to the estimate steps (EstimateStepper reads ?patio=).
const P = PATIO.planner;

const UNDER = {
  dining: <><path stroke="#c99d62" strokeWidth="8" strokeLinecap="round" d="M216 206H320M236 210V250M300 210V250" /><path stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" d="M192 182V250M192 222H216V250M344 182V250M344 222H320V250" /></>,
  lounge: <><path fill="#eef2f3" d="M196 226H340V244H196ZM196 192H214V244H196ZM326 206H340V244H326ZM214 200H270V226H214ZM272 200H326V226H272Z" /><path stroke="#c99d62" strokeWidth="6" d="M204 244V252M332 244V252" /></>,
  grill: <><path fill="#8c969b" d="M236 196Q236 168 270 168T304 196Z" /><path fill="#59636a" d="M232 198H308V214H232Z" /><path stroke="#8c969b" strokeWidth="6" strokeLinecap="round" d="M244 214L236 250M296 214L304 250M308 204H334" /><path stroke="#fff" strokeOpacity=".7" strokeWidth="4" strokeLinecap="round" d="M258 156Q250 146 258 136M282 156Q274 146 282 136" /></>,
  car: <><path fill="#eef2f3" d="M170 224Q170 208 190 206L216 180H288L318 206Q352 208 354 224V238H170Z" /><path fill="#3c5164" d="M222 186H248V204H206ZM256 186H284L304 204H256Z" /><circle cx="210" cy="238" r="15" fill="#26282a" stroke="#fff" strokeWidth="4" /><circle cx="314" cy="238" r="15" fill="#26282a" stroke="#fff" strokeWidth="4" /></>,
};

function Yard({ cover, use }) {
  const open = cover === 'lattice';
  return (
    <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <circle cx="424" cy="44" r="22" fill="#e6c26a" />
      <path fill="#4f6350" d="M0 252H480V300H0Z" /><path fill="#b9b1a0" d="M118 252H410V264H118Z" />
      {open ? Array.from({ length: 9 }, (_, i) => <path key={i} fill="#4a463e" d={`M${128 + i * 30} 252h15v12h-15Z`} />) : <path fill="#4a463e" fillOpacity={cover === 'unsure' ? 0.35 : 1} d="M118 252H392V264H118Z" />}
      <path fill="#e9e2d2" d="M20 84H118V252H20Z" /><path fill="#a5553c" d="M0 90L20 58H132V84H4Z" /><path fill="#3c5164" d="M78 162H112V252H78Z" />
      {cover === 'unsure' ? <path stroke="#fff" strokeWidth="4" strokeDasharray="10 9" d="M118 100L406 118V130L118 112M388 130V252" /> : <path stroke="#fff" strokeWidth="9" d="M388 122V252" />}
      {cover === 'solid' ? <path fill="#c99d62" d="M118 98L408 116V126L118 108Z" /> : null}
      {cover === 'insulated' ? <><path fill="#fff" d="M118 92L408 110V130L118 112Z" /><path stroke="#c9ced1" strokeWidth="2" d="M118 102L408 120" /><path stroke="#fff" strokeWidth="4" strokeLinecap="round" d="M264 122V140M240 142H288" /><path fill="#ffe28a" d="M176 118H196L202 128H170ZM336 128H356L362 138H330Z" /></> : null}
      {open ? <><path stroke="#c99d62" strokeWidth="7" d="M118 112L408 130" />{Array.from({ length: 12 }, (_, i) => <path key={i} fill="#dcb47a" d={`M${126 + i * 24} ${96 + i * 1.5}h11v13h-11Z`} />)}</> : null}
      {UNDER[use]}
    </svg>
  );
}

export default function PatioPlanner() {
  const [cover, setCover] = useState(P.covers[0]);
  const [use, setUse] = useState(P.uses[0]);
  const [touched, setTouched] = useState(false);
  const note = `${cover.id === 'unsure' ? 'not sure which cover' : `${cover.name.toLowerCase()} cover`}; for ${use.name.toLowerCase()}`;
  const query = new URLSearchParams({ service: 'Patio covers', ...(touched ? { patio: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="pc-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="pc-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('pc-cover', P.coverLabel, P.covers, cover, setCover)}
          {group('pc-use', P.useLabel, P.uses, use, setUse)}
        </div>
        <div className="lot-plan">
          <Yard cover={cover.id} use={use.id} />
          <p aria-live="polite">{cover.text} {use.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
