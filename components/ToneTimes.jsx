'use client';

import { useEffect, useRef, useState } from 'react';

// Three painted samples on one wall in the morning, at midday and in the evening. The day passes once by itself, then the buttons pick the
// time. Pictures: scripts/lifetime-paint/.
const PICS = ['am', 'noon', 'pm'];

export default function ToneTimes({ times, label }) {
  const ref = useRef(null);
  const [t, setT] = useState(0);
  const hold = useRef(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let i = 0;
      const step = () => { if (hold.current || i++ > 2) return; setT(i % 3); timer = setTimeout(step, 2600); };
      timer = setTimeout(step, 1600);
    }, { threshold: 0.6 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  return (
    <div className="pw-tone" ref={ref}>
      {PICS.map((p, i) => <img key={p} src={`/images/lifetime-paint/tone-${p}.webp`} alt="" loading="lazy" decoding="async" className={i === t ? 'on' : undefined} />)}
      <div role="group" aria-label={label}>
        {times.map((x, i) => <button key={x} type="button" aria-pressed={i === t} onClick={() => { hold.current = true; setT(i); }}>{x}</button>)}
      </div>
    </div>
  );
}
