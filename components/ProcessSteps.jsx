'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { PROCESS } from '@/data/site';
import Accent from './Accent';

// The remodel steps as buildcover.com's process panel (owner, December 21 2026): a charcoal card listing the steps, the current one bright and
// the others faded, beside a photo card that cross-fades with it. From 1200px the cards are pinned while the section scrolls past, and the
// scroll position picks the step; below that (and with reduced motion) every step shows its text and a click picks the photo.
export default function ProcessSteps() {
  const [active, setActive] = useState(0);
  const track = useRef(null);
  const steps = PROCESS.steps;

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.innerWidth < 1200) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(0.999, Math.max(0, -r.top / span));
      setActive(Math.floor(p * steps.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <section className="process" aria-labelledby="process-title">
      <div className="container process-head">
        <p className="eyebrow center">{PROCESS.badge}</p>
        <h2 className="h2" id="process-title" data-ghost="Process"><Accent text={PROCESS.title} accent={PROCESS.accent} /></h2>
        <p className="lead">{PROCESS.text}</p>
      </div>
      <div className="process-track" ref={track} style={{ '--steps': steps.length }}>
        <div className="process-pin">
          <div className="container process-cards">
            <div className="process-panel">
              <ol className="process-list">
                {steps.map((s, i) => (
                  <li key={s.title} className={i === active ? 'on' : ''}>
                    <button type="button" onClick={() => setActive(i)} aria-pressed={i === active}>
                      <span className="process-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                      {s.title}
                    </button>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
              <p className="process-text" aria-live="polite">{steps[active].text}</p>
            </div>
            <div className="process-media">
              {steps.map((s, i) => (
                <Image key={s.image} className={i === active ? 'on' : ''} src={s.image} alt={i === active ? s.alt : ''} aria-hidden={i !== active}
                  fill sizes="(min-width: 810px) 48vw, 100vw" quality={75} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
