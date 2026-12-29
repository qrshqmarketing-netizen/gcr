'use client';

import { useState } from 'react';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';
import PaverScene, { Pause, useTour } from './pavers/Scene';
import { Beside, Row } from './SceneParts';

// The Commercial Exterior Painting page's 3D sections (owner, December 29 2026: "make the images into three js or webgl … represent the section/tab instead of the images").
// The scenes are in components/building/, their still pictures in public/images/commercial-exterior-services/3d/; styles .cx3-* and .sd3-* in app/globals.css.
const C = COMMERCIAL_PAINT, DIR = 'commercial-exterior-services/3d';

// A building goes from faded to fresh
export function Fresh() {
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  return <PaverScene dir={DIR} name="fresh" held={held} onLive={setMoving} className="pv3-frame">{moving ? <Pause held={held} what="the building" onClick={() => setHeld(!held)} /> : null}</PaverScene>;
}

export const Arrive = () => <Row dir={DIR} name="arrive" items={C.arrive.views.map((v) => ({ title: v.name, lead: v.see, text: v.text }))} ms={7000} what="the walk" label={C.arrive.label} />;

// The slider moves the lift from one end of the building to the other
const MOVE = [8000, 8000, 9000, 9000, 7000];
export function Moves() {
  const M = C.stage; const t = useTour(M.stops.length, MOVE); const stop = M.stops[t.now];
  return (
    <div className="cx3-moves" ref={t.ref}>
      <PaverScene dir={DIR} name="moves" pic={`moves-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden">
        {t.moving ? <Pause held={t.held} what="the lift" onClick={t.toggle} /> : null}
      </PaverScene>
      <div className="cx-under">
        <p aria-live={t.run ? 'off' : 'polite'}><b>{stop.name}</b> {stop.text}</p>
        <label className="pt-range">
          <span className="sr-only">{M.label}</span>
          <input type="range" min="0" max={M.stops.length - 1} value={t.now} aria-valuetext={stop.name} onChange={(e) => t.pick(Number(e.target.value))} />
          <span className="pt-ends" aria-hidden="true"><span>{M.from}</span><span>{M.to}</span></span>
        </label>
      </div>
      <p className="pt-note">{M.note}</p>
    </div>
  );
}

// The courtyard gets ready, line by line of the notice on its paper
const LINE = [6000, 8000, 7000, 7000];
export function Notice({ children }) {
  const N = C.notice.paper; const t = useTour(N.rows.length, LINE);
  return (
    <div className="cx3-notice" ref={t.ref}>
      <div>{children}</div>
      <div className="cx3-yard">
        <PaverScene dir={DIR} name="notice" pic={`notice-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-frame">
          {t.moving ? <Pause held={t.held} what="the courtyard" onClick={t.toggle} /> : null}
        </PaverScene>
        <div className="cx3-paper">
          <p>{N.top}</p>
          <dl>{N.rows.map(([a, b], i) => <div key={a} className={i === t.now ? 'on' : undefined}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
          <small>{N.foot}</small>
        </div>
      </div>
    </div>
  );
}

export const Protect = ({ children }) => <Beside dir={DIR} name="covers" items={C.protect.items} ms={7000} what="the covers">{children}</Beside>;
export const Lobby = () => <Beside dir={DIR} name="seven" items={C.steps.items} ms={7500} what="the job" flip list="cx3-board"><p className="cx3-head" aria-hidden="true">{C.steps.head}</p></Beside>;
export const Keys = () => <Row dir={DIR} name="ready" items={C.ready.items} ms={7000} what="the desk" />;
