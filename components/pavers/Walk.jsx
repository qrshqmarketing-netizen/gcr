'use client';

import { PAVERS } from '@/data/pavers';
import PaverScene, { Pause, useTour } from './Scene';

// Five steps along one garden: the view walks from the old slab to the open door, step by step
const S = PAVERS.steps.items;
export default function Walk() {
  const t = useTour(S.length, 7000);
  return (
    <div className="pv3-walk" ref={t.ref}>
      <PaverScene name="steps" pic={`steps-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden">
        {t.moving ? <Pause held={t.held} what="the walk" onClick={t.toggle} /> : null}
      </PaverScene>
      <ol role="list">
        {S.map((s, i) => (
          <li key={s.title} className={i === t.now ? 'on' : i < t.now ? 'done' : undefined}>
            <i aria-hidden="true">{i === t.now && t.run ? <b key={i} style={{ animationDuration: '7s' }} /> : null}</i>
            <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}><span aria-hidden="true">{i + 1}</span>{s.title}</button></h3><p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
