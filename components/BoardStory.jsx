'use client';

import { useEffect, useRef, useState } from 'react';
import { EXTERIOR } from '@/data/exterior';

// One stretch of siding through the seven steps, close up (owner, December 23 2026). Each picture sweeps over the last one; the steps move on
// by themselves while the section is on screen, until the visitor picks one or presses pause. Pictures: scripts/exterior-painting/mat.py.
const S = EXTERIOR.steps;
export default function BoardStory() {
  const ref = useRef(null);
  const [[now, was], setStep] = useState([0, null]);
  const [auto, setAuto] = useState(false);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setAuto(true);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const go = (i) => setStep(([n, w]) => (n === i ? [n, w] : [i, n]));
  const run = auto && seen && !paused;
  return (
    <div className="lx-story" ref={ref}>
      <div className="lx-board">
        <div aria-hidden="true">
          {S.items.map((s, i) => <img key={s.id} src={`/images/exterior-painting/board-${i + 1}.webp`} alt="" loading="lazy" decoding="async" className={i === now ? 'on' : i === was ? 'was' : ''} />)}
          {was !== null ? <i key={now} className="lx-edge" /> : null}
        </div>
        <p aria-hidden="true"><b>{now + 1}</b>{S.items[now].title}</p>
        {auto ? <button type="button" onClick={() => setPaused(!paused)}>{paused ? S.play : S.pause}</button> : null}
      </div>
      <ol role="list">
        {S.items.map((s, i) => (
          <li key={s.id} className={i === now ? 'on' : ''}>
            <h3><button type="button" aria-pressed={i === now} onClick={() => { go(i); setPaused(true); }}><span aria-hidden="true">{i + 1}</span>{s.title}</button></h3>
            <p>{s.text}</p>
            {i === now && auto ? <i className="lx-time" key={now} style={{ animationPlayState: run ? 'running' : 'paused' }} onAnimationEnd={() => go((i + 1) % S.items.length)} aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
