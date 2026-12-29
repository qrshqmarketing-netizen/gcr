'use client';

import { ROOFING } from '@/data/roofing';
import PaverScene, { Pause, useTour } from './pavers/Scene';
import { Bar, Beside, Row } from './SceneParts';

// The Roofing page's 3D sections (owner, December 29 2026: "represent the section/tab instead of the images"). The scenes are in components/roof/, their still pictures in
// public/images/roofing/3d/ (scripts/roofing/posters.mjs); styles .rf-*, .sd3-* and .pv3-* in app/globals.css.
const R = ROOFING, DIR = 'roofing/3d';

// Shingles and clay tile side by side, acting out the picked line of the table
const ROW = [9300, 10500, 9400, 8000, 7800];
export function Pair() {
  const W = R.pair, t = useTour(W.rows.length, ROW);
  return (
    <div className="sd3-row" ref={t.ref}>
      <PaverScene dir={DIR} name="pair2" pic={`pair2-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden">
        <p className="sd3-heads" aria-hidden="true">{W.heads.map((h) => <span key={h}>{h}</span>)}</p>
        {t.moving ? <Pause held={t.held} what="the comparison" onClick={t.toggle} /> : null}
      </PaverScene>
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

export const Layers = ({ children }) => <Beside dir={DIR} name="strata" items={R.what.items} ms={5200} what="the layers">{children}</Beside>;
export const Inspect = ({ children }) => <Beside dir={DIR} name="inspect" items={R.inspect.items} ms={[7500, 6500, 7500, 7500]} what="the inspection" flip>{children}</Beside>;
export const Trace = ({ children }) => <Beside dir={DIR} name="trace" items={R.repair.items} ms={9400} what="the repair">{children}</Beside>;
export const Reroof = () => <Row dir={DIR} name="reroof" items={R.replace.items} ms={[7400, 7900, 7400, 10900]} what="the new roof" />;
export const Relay = () => <Row dir={DIR} name="relay" items={R.relay.items} ms={[8400, 7900, 7400, 9400]} what="the lift and relay" />;
