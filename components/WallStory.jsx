'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';

// One job in stages, pictured from the same spot (owner, December 23 2026: "high end and luxurious"): the kitchen wall on the Full Home
// Remodel page and the build on the Room Additions page. `src` is the pictures' path without the number and ending; a step's `tag` is a label over its card (the kitchen page's phases). The large
// picture sweeps from one stage to the next by itself while it is on screen; a card shows its stage and stops the tour. Pictures:
// scripts/residential-remodeling/ and scripts/room-additions/.
export default function WallStory({ steps, src: path, play = 'Play', pause = 'Pause' }) {
  const src = (i, small) => `${path}-${i + 1}${small ? '-s' : ''}.webp`;
  const ref = useRef(null);
  const [[now, was], setStep] = useState([0, null]);
  const [auto, setAuto] = useState(false);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    setAuto(true);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.45 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  // Unpack every stage once the section comes up, so the first sweep doesn't stutter
  useEffect(() => { if (seen) ref.current.querySelectorAll('img').forEach((img) => img.decode().catch(() => {})); }, [seen]);
  const go = (i) => setStep(([n, w]) => (n === i ? [n, w] : [i, n]));
  const run = auto && seen && !paused;
  return (
    <div className="rl-wall">
      <div className="lx-board" ref={ref}>
        <div aria-hidden="true">
          {steps.map((s, i) => <RawImg key={s.title} src={src(i)} srcSet={`${src(i, true)} 800w, ${src(i)} 1440w`} sizes="(min-width: 1320px) 1240px, 100vw" alt={`Step ${i + 1}: ${s.title}`} loading="lazy" decoding="async" className={i === now ? 'on' : i === was ? 'was' : ''} />)}
          {was !== null ? <i key={now} className="lx-edge" /> : null}
        </div>
        <p aria-hidden="true"><b>{now + 1}</b>{steps[now].title}</p>
        {auto ? <button type="button" onClick={() => setPaused(!paused)}>{paused ? play : pause}</button> : null}
      </div>
      <ol className="rl-cards" role="list">
        {steps.map((s, i) => (
          <li key={s.title} className={i === now ? 'on' : ''}>
            {s.tag ? <p className={s.out ? 'rl-tag is-out' : 'rl-tag'}>{s.tag}</p> : null}
            <div className="rl-thumb"><RawImg src={src(i, true)} alt={`Illustration of step ${i + 1}: ${s.title}`} loading="lazy" decoding="async" /></div>
            {i === now && auto ? <i className="lx-time" key={now} style={{ animationPlayState: run ? 'running' : 'paused' }} onAnimationEnd={() => go((i + 1) % steps.length)} aria-hidden="true" /> : null}
            <h3><button type="button" aria-pressed={i === now} onClick={() => { go(i); setPaused(true); }}><span aria-hidden="true">{i + 1}</span>{s.title}</button></h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
