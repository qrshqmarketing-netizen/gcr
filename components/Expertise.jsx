'use client';

import Image from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { HOME, ROOFING } from '@/data/site';

// "How a roof replacement works", as the reference's highlights panel: a photo at the left and a dark panel at the right listing the four
// stages, the current one bright and the others faded, with its description at the bottom. From 1200px the section is three screens tall and
// pinned: scrolling through it moves the highlight from one stage to the next (the photo cross-fades with it). Below that, on reduced motion
// and without JavaScript, every stage is listed with its text. Clicking a stage also selects it.
export default function Expertise() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const steps = ROOFING.steps;

  useEffect(() => {
    const el = ref.current;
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
    <section className="expertise" ref={ref} aria-labelledby="expertise-title" style={{ '--steps': steps.length }}>
      <div className="expertise-stage">
        <div className="expertise-media" aria-hidden="true">
          {HOME.steps.map((s, i) => (
            <Image key={s.image + i} className={i === active ? 'on' : ''} src={s.image} alt="" fill sizes="(min-width: 810px) 50vw, 100vw" quality={75} />
          ))}
        </div>
        <div className="expertise-panel">
          <div className="expertise-head">
            <p className="eyebrow light">Roof replacement</p>
            <h2 id="expertise-title">{ROOFING.processTitle}</h2>
            <p>{ROOFING.processText}</p>
          </div>
          <ol className="expertise-list">
            {steps.map((s, i) => (
              <li key={s.title} className={i === active ? 'on' : ''}>
                <button type="button" onClick={() => setActive(i)} aria-pressed={i === active}>
                  <span className="expertise-n">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </button>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="expertise-text" aria-live="polite">
            {steps[active].text}
          </p>
        </div>
      </div>
    </section>
  );
}
