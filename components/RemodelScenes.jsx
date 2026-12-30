'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { REMODEL } from '@/data/remodel';
import PaverScene, { Pause, useTour } from './pavers/Scene';

// The Full Home Remodel page's sections in 3D (owner, December 28 2026): each scene (components/remodel/) acts out what its section says, and the
// words are its controls. They step through by themselves on screen until something is picked; every scene can be paused.
const DIR = 'residential-remodeling/3d';

// Two small houses act out the line of the table that is picked. `icons` come from the server, one a line
const C = REMODEL.compare; const MS = [10500, 12000, 10000, 10000, 9000];
export function Pair({ icons }) {
  const t = useTour(C.rows.length, MS);
  return (
    <div className="rh-pair" ref={t.ref}>
      <p className="rh-heads" aria-hidden="true"><span>{C.whole}</span><span>{C.single}</span></p>
      <PaverScene name="pair" pic={`pair-${t.now}`} dir={DIR} state={t.now} held={t.held} onLive={t.onLive} className="rh-houses">
        {t.moving ? <Pause held={t.held} what="the comparison" onClick={t.toggle} /> : null}
      </PaverScene>
      <table className="pv3-table rh-table">
        <thead><tr><td /><th scope="col">{C.whole}</th><th scope="col">{C.single}</th></tr></thead>
        <tbody>
          {C.rows.map((r, i) => (
            <tr key={r.name} className={i === t.now ? 'on' : undefined} onClick={() => t.pick(i)}>
              <th scope="row"><button type="button" aria-pressed={i === t.now}>{icons[i]}{r.name}</button>{i === t.now && t.run ? <i key={i} aria-hidden="true" style={{ animationDuration: `${MS[i]}ms` }} /> : null}</th>
              <td data-label={C.whole}>{r.whole}</td><td data-label={C.single}>{r.single}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// One kitchen wall through its six steps
const S = REMODEL.wall.steps;
export function WallSteps() {
  const t = useTour(S.length, 7500);
  return (
    <div className="pv3-walk rh-wall" ref={t.ref}>
      <PaverScene name="wall" pic={`wall-${t.now}`} dir={DIR} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden">
        {t.moving ? <Pause held={t.held} what="the wall" onClick={t.toggle} /> : null}
      </PaverScene>
      <ol role="list">
        {S.map((s, i) => (
          <li key={s.title} className={i === t.now ? 'on' : i < t.now ? 'done' : undefined}>
            <i aria-hidden="true">{i === t.now && t.run ? <b key={i} style={{ animationDuration: '7.5s' }} /> : null}</i>
            <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}><span aria-hidden="true">{i + 1}</span>{s.title}</button></h3><p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

// The living room before and after, with a line to drag. Without WebGL two pictures share the frame the same way
const K = REMODEL.keep.split;
export function KeepRoom() {
  const t = useTour(1, 1e9); const [x, setX] = useState(100); const [held, setHeld] = useState(false); const touched = useRef(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (!touched.current) setX(50); } }, { threshold: 0.5 }); io.observe(t.ref.current); return () => io.disconnect(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={t.ref}>
      <PaverScene name="room" pic="room-after" dir={DIR} state={{ split: x / 100 }} held={held} onLive={t.onLive} className="lx-split rh-room" data-in="" style={{ '--at': `${x}%` }}>
        <picture className="rh-before"><source media="(max-width: 1199px)" srcSet={`/images/${DIR}/room-before-s.webp`} /><RawImg src={`/images/${DIR}/room-before.webp`} alt="Model of a living room before the remodel" loading="lazy" decoding="async" /></picture>
        <i aria-hidden="true" />
        <span aria-hidden="true">{K.before}</span><span aria-hidden="true">{K.after}</span>
        <input type="range" min="4" max="96" value={Math.min(96, x)} aria-label={K.label} onChange={(e) => { touched.current = true; setX(+e.target.value); }} />
        {t.moving ? <Pause held={held} what="the room" onClick={() => setHeld(!held)} /> : null}
      </PaverScene>
    </div>
  );
}

// Five questions, five things on a desk
const Q = REMODEL.choose.rows;
export function ChooseDesk() {
  const t = useTour(Q.length, 6500);
  return (
    <div className="rh-choose" ref={t.ref}>
      <PaverScene name="desk" pic={`desk-${t.now}`} dir={DIR} state={t.now} held={t.held} onLive={t.onLive} className="pv3-frame rh-desk">
        {t.moving ? <Pause held={t.held} what="the desk" onClick={t.toggle} /> : null}
      </PaverScene>
      <ol className="pv3-list" role="list">
        {Q.map((r, i) => (
          <li key={r.q} className={i === t.now ? 'on' : undefined}>
            <span aria-hidden="true">{i + 1}</span>
            <div><h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{r.q}</button></h3><p>{r.a}</p></div>
            {i === t.now && t.run ? <i key={i} aria-hidden="true" style={{ animationDuration: '6.5s' }} /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

// The clipboard: the scene draws the board, the pen and the ticks around these words (every box is a data-tick)
const V = REMODEL.visit;
export function VisitClip() {
  const ref = useRef(null); const [seen, setSeen] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setSeen(true); } }, { threshold: 0.45 }); io.observe(ref.current); return () => io.disconnect(); }, []);
  return (
    <div ref={ref}>
      <PaverScene name="clip" dir={DIR} held={!seen} className="rh-clip">
        <div>
          <h3>{V.card}</h3>
          <ul>{V.items.map((s) => <li key={s}><i data-tick="" aria-hidden="true" />{s}</li>)}</ul>
        </div>
      </PaverScene>
    </div>
  );
}
