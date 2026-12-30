'use client';

import { useEffect, useRef } from 'react';
import Image from '@/components/Img';
import Accent from './Accent';
import { ArrowLink } from './ArrowButton';

// The closing photo above the footer on every service page (words and photo in data/finale.js; "Closing photo" at the end of app/globals.css).
// Load animation: the first time it comes up the photo opens out to the edges and settles while the line rises. Parallax: the photo drifts against
// the scroll with a CSS view timeline; browsers without one get the same drift from the scroll listener here. Still for reduced motion.
export default function Finale({ title, accent, image, alt, at }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.in = ''; io.disconnect(); } }, { threshold: 0.22 });
    io.observe(el);
    const own = CSS.supports('animation-timeline: view()') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const drift = () => {
      frame = 0;
      const b = el.getBoundingClientRect();
      const t = (window.innerHeight - b.top) / (window.innerHeight + b.height); // 0 as it comes in, 1 as it leaves
      if (t > -0.1 && t < 1.1) el.style.setProperty('--drift', Math.min(1, Math.max(0, t)) * 2 - 1);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(drift); };
    if (!own) { drift(); window.addEventListener('scroll', onScroll, { passive: true }); }
    return () => { io.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); };
  }, []);
  return (
    <section className="finale" ref={ref} aria-labelledby="finale-title">
      <div className="finale-frame">
        <div className="finale-drift">
          <Image src={image} alt={alt} fill sizes="(max-width: 809px) 330vw, 135vw" quality={80} style={at ? { objectPosition: at } : undefined} />
        </div>
      </div>
      <div className="container finale-copy">
        <h2 className="h2" id="finale-title"><Accent text={title} accent={accent} /></h2>
        <p><ArrowLink href="/gallery/">See the gallery</ArrowLink></p>
      </div>
    </section>
  );
}
