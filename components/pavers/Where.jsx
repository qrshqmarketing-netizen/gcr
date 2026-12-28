'use client';

import { PAVERS } from '@/data/pavers';
import PaverScene, { Pause, useTour } from './Scene';

// The lot model beside the three places: a place in the list, or its number on the model, lights it up and brings the view round to it
const W = PAVERS.where;
export default function Where({ head, children }) {
  const t = useTour(W.items.length, 7500);
  return (
    <div className="container pv3-where" ref={t.ref}>
      <PaverScene name="lot" pic={`lot-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-lot">
        {W.items.map((w, i) => <button type="button" data-pin="" key={w.title} className="pv3-pin" aria-label={w.title} aria-pressed={i === t.now} onClick={() => t.pick(i)}>{i + 1}</button>)}
        {t.moving ? <Pause held={t.held} what="the model" onClick={t.toggle} /> : null}
      </PaverScene>
      <div>
        {head}
        <ol className="pv3-list" role="list">
          {W.items.map((w, i) => (
            <li key={w.title} className={i === t.now ? 'on' : undefined}>
              <span aria-hidden="true">{i + 1}</span>
              <div><h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{w.title}</button></h3><p>{w.text}</p></div>
              {i === t.now && t.run ? <i aria-hidden="true" style={{ animationDuration: '7.5s' }} /> : null}
            </li>
          ))}
        </ol>
        {children}
      </div>
    </div>
  );
}
