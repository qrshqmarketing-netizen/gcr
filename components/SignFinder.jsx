'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { FOUNDATION } from '@/data/foundation';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Foundation Repair page's planner: each sign picked shows up on a house cut open from the front. Once something is picked the button
// carries it to the estimate steps (EstimateStepper reads ?foundation=).
const P = FOUNDATION.planner;

function Cutaway({ on }) {
  return (
    <svg viewBox="0 0 480 310" fill="none" aria-hidden="true">
      <path fill="#5a4c3a" d="M0 250H480V310H0Z" /><path stroke="#8a7657" strokeWidth="3" d="M0 250H480" />
      <path fill="#b9b9b5" d="M78 214H314V282H78ZM322 214H402V282H322Z" />
      <path className="fr-line" d="M88 214V96M392 214V96M64 104L240 24L416 104M88 104H392M240 104V214" />
      <path className="fr-line thin" d="M118 134H164V168H118ZM326 134H368V168H326Z" />
      <path className="fr-line thin" transform={on.has('door') ? 'rotate(-5 208 214)' : undefined} d="M178 214V146H214V214M206 182V186" />
      {on.has('door') ? <path className="fr-sign" d="M178 214V146H214V214" /> : null}
      {on.has('floor') ? <><path className="fr-sign wide" d="M244 200L388 211" /><circle cx="372" cy="200" r="8" fill="#e6c26a" /></> : null}
      {on.has('wall') ? <path className="fr-sign" d="M240 106L254 120L247 132L264 146L258 158" /> : null}
      {on.has('base') ? <path className="fr-sign wide" d="M138 214L150 230L140 244L156 260L148 282" /> : null}
      <path className={on.has('joint') ? 'fr-sign wide' : 'fr-seam'} d="M318 214V282" />
    </svg>
  );
}

export default function SignFinder() {
  const [on, setOn] = useState(new Set(['base', 'door']));
  const [when, setWhen] = useState(P.whens[2]);
  const [touched, setTouched] = useState(false);
  const toggle = (id) => {
    const next = new Set(on);
    if (!next.delete(id)) next.add(id);
    setOn(next); setTouched(true);
  };
  const picked = P.signs.filter((s) => on.has(s.id)).map((s) => s.note).join(', ');
  const query = new URLSearchParams({ service: 'Foundation work', ...(touched ? { foundation: `${picked || 'no clear signs yet'}; ${when.note}` } : {}) });
  return (
    <section className="planner lot" aria-labelledby="fr-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="fr-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          <fieldset className="lot-set">
            <legend>{P.signsLabel}</legend>
            <div>{P.signs.map((s) => <label key={s.id}><input type="checkbox" className="sr-only" checked={on.has(s.id)} onChange={() => toggle(s.id)} /><span>{s.name}</span></label>)}</div>
          </fieldset>
          <fieldset className="lot-set">
            <legend>{P.whenLabel}</legend>
            <div>{P.whens.map((w) => <label key={w.id}><input type="radio" name="fr-when" className="sr-only" checked={when.id === w.id} onChange={() => { setWhen(w); setTouched(true); }} /><span>{w.name}</span></label>)}</div>
          </fieldset>
        </div>
        <div className="lot-plan">
          <Cutaway on={on} />
          <p aria-live="polite">{on.size === 0 ? P.none : on.size === 1 ? P.one : P.more}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
