'use client';

import { useEffect, useRef, useState } from 'react';
import GlassLens from './GlassLens';
import HeroPhoto from './HeroPhoto';
import useSlideWipe from './useSlideWipe';

const SLIDE_MS = 6500;
const SIZES = '(min-width: 1200px) 115vw, (min-width: 810px) 160vw, 260vw';

// The photos behind a service page's heading (data/heroSlides.js), each wiping in from the left. Each photo grows a little while it shows. The
// first is in the page from the start; the next is fetched once the page has loaded, then each one a slide ahead (all of them when the bars are reached for). It stops while the
// tab is hidden, when paused, and never starts by itself for reduced motion (the bars still change the photo). Styles: "Service page hero slides"
// at the end of app/globals.css.
export default function HeroSlides({ photos }) {
  const n = photos.length;
  const [active, setActive] = useState(0);
  const [far, setFar] = useState(1); // the last photo to have in the page
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const spent = useRef(0);
  const wipe = useSlideWipe(active);

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const go = () => setReady(true);
    if (document.readyState === 'complete') { const t = setTimeout(go, 600); return () => clearTimeout(t); }
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, []);

  useEffect(() => { spent.current = 0; setFar((f) => Math.max(f, active + 1)); }, [active]);
  const all = () => { setReady(true); setFar(n); };

  useEffect(() => {
    if (!ready || paused || still) return undefined;
    let timer;
    let start = null;
    const stop = () => {
      clearTimeout(timer);
      if (start !== null) spent.current += performance.now() - start;
      start = null;
    };
    const sync = () => {
      stop();
      if (document.hidden) return;
      start = performance.now();
      timer = setTimeout(() => setActive((a) => (a + 1) % n), Math.max(0, SLIDE_MS - spent.current));
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => { stop(); document.removeEventListener('visibilitychange', sync); };
  }, [ready, paused, still, active, n]);

  const running = ready && !paused && !still;
  return (
    <>
      <div className="sub-hero-media">
        {photos.map((p, i) => (i === 0 || (ready && i <= far) ? (
          <div className={'hs-slide' + wipe(i)} key={p.src} aria-hidden={i !== active}>
            <HeroPhoto src={p.src} alt={p.alt} {...(i === 0 ? { priority: true } : { loading: 'eager' })} sizes={SIZES} />
          </div>
        ) : null))}
        <div className="hero-film" aria-hidden="true" />
      </div>
      <div className="hs-bar" role="group" aria-label="Photos" onPointerEnter={all} onFocus={all} style={{ '--slide': `${SLIDE_MS}ms` }}>
        <GlassLens id="hs-lens" radius={16} />
        {photos.map((p, i) => (
          <button type="button" key={p.src} className={i === active ? 'on' : ''} data-run={running} onClick={() => { all(); setActive(i); }} aria-label={`Show photo ${i + 1} of ${n}`} aria-current={i === active || undefined}>
            <i key={i === active ? `on-${active}` : 'off'} />
          </button>
        ))}
        {still ? null : (
          <button type="button" className="hs-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 2H7V14H4ZM9 2H12V14H9Z'} /></svg>
          </button>
        )}
      </div>
    </>
  );
}
