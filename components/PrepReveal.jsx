'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';

// A close-up of one problem and its repair, split by a line the visitor drags (a range input, so keys work too). The line glides in by itself
// the first time it is seen, and stops at `rest` percent.
export default function PrepReveal({ id, src = `/images/exterior-painting/fix-${id}`, from = `${src}-a`, to = `${src}-b`, label, before, after, rest = 50 }) {
  const ref = useRef(null);
  const [x, setX] = useState(rest);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = ''; io.disconnect(); } }, { threshold: 0.45 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={held ? 'lx-split held' : 'lx-split'} ref={ref} style={{ '--at': `${x}%` }}>
      <RawImg src={`${to}.webp`} alt={`Illustration: ${after}`} loading="lazy" decoding="async" />
      <RawImg className="lx-before" src={`${from}.webp`} alt={`Illustration: ${before}`} loading="lazy" decoding="async" />
      <i aria-hidden="true" />
      <span aria-hidden="true">{before}</span><span aria-hidden="true">{after}</span>
      <input type="range" min="4" max="96" value={x} aria-label={label} onChange={(e) => { setHeld(true); setX(+e.target.value); }} />
    </div>
  );
}
