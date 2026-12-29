'use client';

import { useState } from 'react';
import { SIDING } from '@/data/siding';
import PaverScene, { Pause, useTour } from './pavers/Scene';
import { Bar, Beside, Row } from './SceneParts';

// The Siding Replacement page's 3D sections (owner, December 29 2026: "make the images into three js or webgl … represent the section/tab instead of the images").
// The scenes are in components/siding/, their still pictures in public/images/siding-replacement/3d/ (scripts/siding-replacement/posters.mjs); styles .sd3-* in app/globals.css.
const S = SIDING;
const DIR = 'siding-replacement/3d'; const Scene = (p) => <PaverScene dir={DIR} {...p} />;

// A house putting its siding on
export function Coat() {
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  return <Scene name="coat" held={held} onLive={setMoving} className="pv3-frame">{moving ? <Pause held={held} what="the house" onClick={() => setHeld(!held)} /> : null}</Scene>;
}

// One house in two coats: the slider moves the line between them, a row of the table is acted out on both
const ROW = [9000, 10000, 10000, 9000, 10000, 10000];
export function Swap() {
  const W = S.swap; const [at, setAt] = useState(50); const t = useTour(W.rows.length, ROW);
  return (
    <div className="sd3-swap" ref={t.ref}>
      <Scene name="swap" pic={`swap-${t.now}`} state={{ cut: at / 100, row: t.now }} held={t.held} onLive={t.onLive} className="pv3-garden">
        <p className="sd3-heads" aria-hidden="true"><span data-off={at < 12 || undefined}>{W.heads[0]}</span><span data-off={at > 88 || undefined}>{W.heads[1]}</span></p>
        {t.moving ? <Pause held={t.held} what="the comparison" onClick={t.toggle} /> : null}
      </Scene>
      <label className="pt-range sd-range">
        <span className="sr-only">{W.label}</span>
        <input type="range" min="0" max="100" value={at} aria-valuetext={`${at}% vinyl, ${100 - at}% stucco`} onChange={(e) => setAt(Number(e.target.value))} />
        <span className="pt-ends" aria-hidden="true"><span>All stucco</span><span>All vinyl</span></span>
      </label>
      <table className="pv3-table">
        <thead><tr><td />{W.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {W.rows.map((r, i) => (
            <tr key={r.name} className={i === t.now ? 'on' : undefined} onClick={() => t.pick(i)}>
              <th scope="row"><button type="button" aria-pressed={i === t.now}>{r.name}</button><Bar t={t} i={i} ms={ROW[i]} /></th>
              <td data-label={W.heads[0]}>{r.a}</td><td data-label={W.heads[1]}>{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// A new panel and a patch, step by step, each list under its own piece of wall
const FIX = [7000, 6500, 8000];
export function Mend() {
  const t = useTour(3, FIX);
  return (
    <div className="sd3-mend" ref={t.ref}>
      <Scene name="mend" pic={`mend-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden sd3-dark">
        {t.moving ? <Pause held={t.held} what="the repair" onClick={t.toggle} /> : null}
      </Scene>
      <div className="sd3-two">
        {S.fix.items.map((f) => (
          <div key={f.id}>
            <h3>{f.title}</h3>
            <ol role="list">{f.steps.map((s, i) => <li key={s} className={i === t.now ? 'on' : undefined}><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}><span aria-hidden="true">{i + 1}</span>{s}</button><Bar t={t} i={i} ms={FIX[i]} /></li>)}</ol>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Behind = ({ children }) => <Beside dir={DIR} name="open" items={S.behind.items} ms={7000} what="the wall" flip className="sd3-night">{children}</Beside>;
export const Lap = ({ children }) => <Beside dir={DIR} name="lap" items={S.walk.items} ms={8500} what="the walk">{children}</Beside>;

export const Order = () => <Row dir={DIR} name="order" items={S.order.items} ms={[6500, 8000, 8000]} what="the work" />;
export const Job = () => <Row dir={DIR} name="job" items={S.steps.items} ms={[7000, 8500, 7000, 9000]} what="the job" />;
