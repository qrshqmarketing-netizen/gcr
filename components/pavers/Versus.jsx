'use client';

import { PAVERS } from '@/data/pavers';
import PaverScene, { Pause, useTour } from './Scene';

// Two plots of ground act out the line of the table that is picked; the table is the control
const V = PAVERS.versus; const MS = [13500, 11000, 11500, 9000];
export default function Versus() {
  const t = useTour(V.rows.length, MS, 1);
  return (
    <div className="pv3-duel" ref={t.ref}>
      <PaverScene name="versus" pic={`versus-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-plots">
        <p aria-hidden="true"><span>{V.heads[0]}</span><span>{V.heads[1]}</span></p>
        {t.moving ? <Pause held={t.held} what="the comparison" onClick={t.toggle} /> : null}
      </PaverScene>
      <table className="pv3-table">
        <thead><tr><td />{V.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {V.rows.map((r, i) => (
            <tr key={r.name} className={i === t.now ? 'on' : undefined} onClick={() => t.pick(i)}>
              <th scope="row"><button type="button" aria-pressed={i === t.now}>{r.name}</button>{i === t.now && t.run ? <i key={i} aria-hidden="true" style={{ animationDuration: `${MS[i]}ms` }} /> : null}</th>
              <td data-label={V.heads[0]}>{r.a}</td><td data-label={V.heads[1]}>{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
