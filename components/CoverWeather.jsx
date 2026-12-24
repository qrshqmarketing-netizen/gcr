'use client';

import { useEffect, useRef, useState } from 'react';
import { PATIO } from '@/data/patio';
import FadePic from './FadePic';

// The three covers side by side under the same sky: nine pictures of one yard (SCENES.sky in scripts/patio-covers/). Rain falls over the
// picture too, only where the cover lets it through (DRY: the dry part of the picture, in percent, for the two closed covers). Noon, rain and
// dark run through once by themselves when the pictures come into view; picking one stops that.
const W = PATIO.weather;
const DRY = 'polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, -0.8% 33.4%, 96.3% 25.5%, 97.4% 86.1%, -1.7% 78.2%, -0.8% 33.4%)';

export default function CoverWeather() {
  const ref = useRef(null);
  const [mode, setMode] = useState(W.modes[0]);
  const [held, setHeld] = useState(false);
  const hold = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timers = [];
    hold.current = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      timers = [1, 2].map((i) => setTimeout(() => { if (!hold.current) setMode(W.modes[i]); }, i * 4200));
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); timers.forEach(clearTimeout); };
  }, []);
  return (
    <div className="pc-weather" ref={ref}>
      <fieldset className="lot-set">
        <legend>{W.label}</legend>
        <div>{W.modes.map((m) => <label key={m.id}><input type="radio" name="pc-mode" className="sr-only" checked={mode.id === m.id} onChange={() => { hold.current = true; setHeld(true); setMode(m); }} /><span>{m.name}</span></label>)}</div>
      </fieldset>
      <ul aria-live={held ? 'polite' : 'off'}>
        {W.covers.map((c) => (
          <li key={c.id}>
            <FadePic src={`/images/patio-covers/sky-${c.id}-${mode.id}.webp`} aria-hidden="true">
              {mode.id === 'rain' ? <i className="pc-rain" style={c.id === 'lattice' ? undefined : { clipPath: DRY }} /> : null}
            </FadePic>
            <h3>{c.name}</h3><p>{c[mode.id]}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
