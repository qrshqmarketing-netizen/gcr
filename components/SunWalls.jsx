'use client';

import { useEffect, useRef, useState } from 'react';
import { PAINT } from '@/data/paint';

// A model of a house with the sun travelling over it on a brass arc, east to south to west: thirteen pictures of the same spot, one for each
// step of the slider (scripts/lifetime-paint/). The day runs through once by itself when the model comes into view, then follows the slider.
const S = PAINT.sun;
const LAST = 10; // where the tour stops: late afternoon on the west wall
const src = (i, small) => `/images/lifetime-paint/sun-${i}${small ? '-s' : ''}.webp`;

export default function SunWalls() {
  const ref = useRef(null);
  const [t, setT] = useState(LAST);
  const [all, setAll] = useState(false); // the other twelve pictures load once the model is near
  const [held, setHeld] = useState(false);
  const hold = useRef(false);
  useEffect(() => {
    const el = ref.current;
    let timer;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setAll(true); near.disconnect(); } }, { rootMargin: '600px' });
    near.observe(el);
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      Promise.all([...el.querySelectorAll('img')].map((img) => img.decode().catch(() => {}))).then(() => {
        let i = 0;
        const step = () => { if (hold.current) return; setT(i); if (i++ < LAST) timer = setTimeout(step, i === 1 ? 900 : 520); };
        step();
      });
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => { near.disconnect(); seen.disconnect(); clearTimeout(timer); hold.current = true; };
  }, []);
  const time = S.times.find((x) => t <= x.until);
  return (
    <div className="pw-day">
      <div className="pw-model" ref={ref} aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (all || i === LAST ? <img key={i} src={src(i)} srcSet={`${src(i, true)} 760w, ${src(i)} 1280w`} sizes="(min-width: 1200px) 760px, 100vw" alt="" loading="lazy" decoding="async" className={i === t ? 'on' : i < t ? 'under' : undefined} /> : null))}
        {['n', 'e', 's', 'w'].map((k) => <span key={k} className={`pw-${k}`}>{S.walls[k]}</span>)}
      </div>
      <div>
        <p className="pt-time" aria-live={held ? 'polite' : 'off'}><b>{time.name}</b><span>{time.text}</span></p>
        <label className="pt-range">
          <span className="sr-only">{S.label}</span>
          <input type="range" min="0" max="12" value={t} aria-valuetext={time.name} onChange={(e) => { hold.current = true; setHeld(true); setAll(true); setT(Number(e.target.value)); }} />
          <span className="pt-ends" aria-hidden="true"><span>{S.from}</span><span>{S.to}</span></span>
        </label>
        <p className="pt-note">{S.note}</p>
      </div>
    </div>
  );
}
