'use client';

import { useState } from 'react';
import { COMMERCIAL_REMODEL } from '@/data/commercialRemodel';
import PaverScene, { Pause, useTour } from './pavers/Scene';
import { Bar, Beside, Row } from './SceneParts';

// The Commercial Remodeling page's 3D sections (owner, December 29 2026: "make the images into three js or webgl … represent the section/tab instead of the images"). The scenes are
// in components/business/, their still pictures in public/images/commercial-remodeling/3d/; styles .cm3-* and .sd3-* in app/globals.css.
const C = COMMERCIAL_REMODEL, DIR = 'commercial-remodeling/3d';

// Every call gets the same answer
export function Call() {
  const t = useTour(C.what.rows.length, 5000);
  return (
    <div className="cm3-call" ref={t.ref}>
      <PaverScene dir={DIR} name="call" pic={`call-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-frame">
        {t.moving ? <Pause held={t.held} what="the phone" onClick={t.toggle} /> : null}
      </PaverScene>
      <p>{C.what.ask}</p>
      <ul role="list">{C.what.rows.map((r, i) => <li key={r}><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{r}<b>{C.what.answer}</b></button></li>)}</ul>
    </div>
  );
}

// The same five stations before and after, and the walk one order takes
export function Kitchen() {
  const O = C.order; const [n, setN] = useState(0); const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false); const now = O.layouts[n];
  return (
    <div className="cm3-kitchen">
      <PaverScene dir={DIR} name="kitchen" pic={`kitchen-${n}`} state={n} held={held} onLive={setMoving} className="pv3-garden">
        {moving ? <Pause held={held} what="the kitchen" onClick={() => setHeld(!held)} /> : null}
      </PaverScene>
      <div className="cx-under cm-under">
        <div>
          <fieldset className="lot-set">
            <legend>{O.label}</legend>
            <div>{O.layouts.map((l, i) => <label key={l.id}><input type="radio" name="cm-layout" className="sr-only" checked={i === n} onChange={() => { setN(i); setHeld(false); }} /><span>{l.name}</span></label>)}</div>
          </fieldset>
          <p aria-live="polite">{now.text}</p>
        </div>
        <ol role="list">{O.stops.map((s, i) => <li key={s}><span aria-hidden="true">{i + 1}</span>{s}</li>)}</ol>
      </div>
      <p className="pt-note">{O.note}</p>
    </div>
  );
}

export const Offices = () => <Row dir={DIR} name="offices" items={C.office.items} ms={8000} what="the office" />;
export const Units = ({ children }) => <Beside dir={DIR} name="units" items={C.units.items} ms={8000} what="the building">{children}</Beside>;
export const Stay = () => <div className="cm3-stay"><Row dir={DIR} name="stay" items={C.stay.items.map((s) => ({ title: s.time, text: s.text }))} ms={7500} what="the stay" /></div>;

// One café, two ways to remodel it, each under its own door sign
export function OpenClose() {
  const t = useTour(C.open.items.length, 10000);
  return (
    <div className="cm3-open" ref={t.ref}>
      <PaverScene dir={DIR} name="openclose" pic={`openclose-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden">
        {t.moving ? <Pause held={t.held} what="the café" onClick={t.toggle} /> : null}
      </PaverScene>
      <ul role="list">
        {C.open.items.map((o, i) => (
          <li key={o.id} className={i === t.now ? 'on' : undefined}>
            <Bar t={t} i={i} ms={10000} />
            <span className={`cm3-sign ${o.id}`} aria-hidden="true">{o.sign}</span>
            <div>
              <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{o.title}</button></h3>
              <ul>{o.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The lift's buttons, ground floor at the bottom
export const Floors = () => <Beside dir={DIR} name="floors" items={C.steps.items} ms={[7000, 8000, 7500, 9000, 7000]} what="the lift" flip list="cm3-lift" />;
