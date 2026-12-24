'use client';

import { useEffect, useRef, useState } from 'react';
import { RETROFIT } from '@/data/retrofit';

// Two models on a carriage that slides on brass rails: eleven pictures of the same spot, one per step of the slider (SCENES.shake in
// scripts/earthquake-retrofitting/). The one that is tied to its concrete goes along; the other stays behind and slips off. The ground moves
// once by itself when the models come into view, then follows the slider.
const S = RETROFIT.shake;
const LAST = 9; // where the tour stops
const src = (i, small) => `/images/earthquake-retrofitting/shake-${i}${small ? '-s' : ''}.webp`;

export default function ShakeTest() {
  const ref = useRef(null);
  const [v, setV] = useState(LAST);
  const [all, setAll] = useState(false); // the other pictures load once the models are near
  const [held, setHeld] = useState(false);
  const hold = useRef(false);
  useEffect(() => {
    const el = ref.current;
    let timer;
    hold.current = false;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAll(true); near.disconnect(); } }, { rootMargin: '600px' });
    near.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      Promise.all([...el.querySelectorAll('img')].map((img) => img.decode().catch(() => {}))).then(() => {
        let i = 0;
        const step = () => { if (hold.current) return; setV(i); if (i++ < LAST) timer = setTimeout(step, i === 1 ? 1100 : 210); };
        step();
      });
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => { near.disconnect(); seen.disconnect(); clearTimeout(timer); hold.current = true; };
  }, []);
  const state = S.states.find((s) => v <= s.until);
  return (
    <div className="eq-shake">
      <div className="eq-models" ref={ref} aria-hidden="true">
        {Array.from({ length: 11 }, (_, i) => (all || i === LAST ? <img key={i} src={src(i)} srcSet={`${src(i, true)} 800w, ${src(i)} 1440w`} sizes="(min-width: 1320px) 1240px, 130vw" alt="" loading="lazy" decoding="async" className={i === v ? 'on' : i < v ? 'under' : undefined} /> : null))}
      </div>
      <p className="eq-names"><span>{S.loose}</span><span>{S.bolted}</span></p>
      <label className="pt-range">
        <span className="sr-only">{S.label}</span>
        <input type="range" min="0" max="10" value={v} aria-valuetext={state.text} onChange={(e) => { hold.current = true; setHeld(true); setAll(true); setV(Number(e.target.value)); }} />
        <span className="pt-ends" aria-hidden="true"><span>{S.from}</span><span>{S.to}</span></span>
      </label>
      <p className="eq-say" aria-live={held ? 'polite' : 'off'}>{state.text}</p>
      <p className="eq-note">{S.note}</p>
    </div>
  );
}
