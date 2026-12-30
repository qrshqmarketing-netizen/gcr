'use client';

import Anchor from '@/components/Anchor';
import PaverScene, { Pause, useTour } from './pavers/Scene';

// Two ways to set a 3D scene beside its words, shared by the Siding Replacement and Commercial Exterior Painting pages: the list is the control, it steps through by itself
// while on screen and stops at a pick. `dir` is the folder of the still pictures; `ms` how long each step stays. Styles .sd3-* in app/globals.css.
export const Bar = ({ t, i, ms }) => (i === t.now && t.run ? <i key={i} aria-hidden="true" style={{ animationDuration: `${ms}ms` }} /> : null);
const time = (ms, i) => (Array.isArray(ms) ? ms[i] : ms);

// A picture beside a list; the section's heading comes in as children
export function Beside({ dir, name, items, ms, what, children, flip, className = '', list = 'pv3-list' }) {
  const t = useTour(items.length, ms);
  return (
    <div className={`sd3-beside ${flip ? 'sd3-flip' : ''} ${className}`} ref={t.ref}>
      <PaverScene dir={dir} name={name} pic={`${name}-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-frame" data-step={t.now}>
        {t.moving ? <Pause held={t.held} what={what} onClick={t.toggle} /> : null}
      </PaverScene>
      <div>
        {children}
        <ol className={list} role="list">
          {items.map((b, i) => (
            <li key={b.title} className={i === t.now ? 'on' : undefined}>
              <span aria-hidden="true">{i + 1}</span>
              <div><h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}>{b.title}</button></h3><p>{b.text}</p></div>
              <Bar t={t} i={i} ms={time(ms, i)} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// A wide picture with its steps in a row under it
export function Row({ dir, name, items, ms, what, label }) {
  const t = useTour(items.length, ms);
  return (
    <div className="sd3-row" ref={t.ref}>
      <PaverScene dir={dir} name={name} pic={`${name}-${t.now}`} state={t.now} held={t.held} onLive={t.onLive} className="pv3-garden" data-step={t.now}>
        {t.moving ? <Pause held={t.held} what={what} onClick={t.toggle} /> : null}
      </PaverScene>
      <ol role="list" aria-label={label} style={{ '--n': items.length }}>
        {items.map((o, i) => (
          <li key={o.title} className={i === t.now ? 'on' : undefined}>
            <Bar t={t} i={i} ms={time(ms, i)} />
            <h3><button type="button" aria-pressed={i === t.now} onClick={() => t.pick(i)}><span aria-hidden="true">{i + 1}</span>{o.title}</button></h3>
            <p>{o.lead ? <><b>{o.lead}</b> </> : null}{o.text}</p>
            {o.href ? <Anchor href={o.href}>{o.label}</Anchor> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
