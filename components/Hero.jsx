'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { CONTACT, ESTIMATE, HERO } from '@/data/site';
import { ArrowLeft, ArrowRight } from './icons';
import Flip from './Flip';

const SLIDE_MS = 7000;
const msOf = (slide) => slide.ms || SLIDE_MS;

// A slide with a video (December 11 2026): its poster photo is the first paint; the video file is only fetched after the page has loaded
// (and never with Data Saver or reduced motion), plays from the start, muted, each time its slide comes up, fades in once it is playing,
// and pauses when the slide moves on. Phones play it too (muted + playsInline).
function SlideVideo({ video, on, ready, paused }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !ready) return;
    if (on) {
      el.muted = true;
      if (paused) { el.pause(); return; }
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
      setPlaying(false);
    }
  }, [on, ready, paused]);
  if (!ready) return null;
  return (
    <video
      ref={ref}
      className={'hero-video' + (playing ? ' playing' : '')}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
    >
      <source src={video.webm} type="video/webm" />
      <source src={video.mp4} type="video/mp4" />
    </video>
  );
}

// The headline rises word by word from behind its own line (CSS, globals.css "Hero"). Screen readers get it whole.
function Words({ text }) {
  return text.split(' ').map((w, i) => (
    <span className="hw" key={i}>
      <span style={{ '--i': i }}>{w}</span>
    </span>
  ));
}

const pad = (n) => String(n).padStart(2, '0');

export default function Hero() {
  const [active, setActive] = useState(0);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(false);
  const [service, setService] = useState('');
  const [videoReady, setVideoReady] = useState(false);
  const slides = HERO.slides;
  const n = slides.length;
  const logoRef = useRef(null);

  // Hover tilt on the gold logo: with a mouse (not touch) and without reduced motion, it leans toward the pointer (up to 14 degrees) and a
  // shine follows it across the gold (globals.css "Hero logo"); it settles back when the pointer leaves.
  const onTilt = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((x - 0.5) * 28).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - y) * 28).toFixed(2)}deg`);
    el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    el.classList.add('is-tilting');
  };
  const endTilt = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.classList.remove('is-tilting');
  };

  // The gold logo above the headline fades out over the first third of a screen of scrolling. Browsers with scroll-driven animations do it
  // in CSS (globals.css "Hero logo"); the others get this listener.
  useEffect(() => {
    const el = logoRef.current;
    if (!el || CSS.supports('animation-timeline: scroll()')) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.opacity = String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.35)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => { elapsed.current = 0; }, [active]);

  // Each slide stays up for its own time (7 s for a photo, the clip's length for a video); a hidden tab waits.
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer, start;
    const stop = () => {
      clearTimeout(timer);
      if (start != null) elapsed.current += performance.now() - start;
      start = null;
    };
    const sync = () => {
      stop();
      if (document.hidden) return;
      start = performance.now();
      timer = setTimeout(() => setActive((a) => (a + 1) % n), msOf(slides[active]) - elapsed.current);
    };
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [n, active, slides, paused]);

  // Video files load after the page has, and not at all with Data Saver or reduced motion (the poster photo stays).
  useEffect(() => {
    if (!slides.some((s) => s.video)) return undefined;
    if (navigator.connection?.saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const go = () => setVideoReady(true);
    if (document.readyState === 'complete') { go(); return undefined; }
    window.addEventListener('load', go, { once: true });
    return () => window.removeEventListener('load', go);
  }, [slides]);

  const go = (d) => setActive((a) => (a + d + n) % n);
  const onSubmit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (service) q.set('service', service);
    window.location.href = `${ESTIMATE.href}${q.size ? '?' + q : ''}#contact`;
  };

  return (
    <section className="hero" id="top" aria-roledescription="carousel" aria-label="Our work">
      <div className="hero-slides">
        {slides.map((s, i) => (
          <div className={'hero-slide' + (i === active ? ' on' : '')} key={s.image} aria-hidden={i !== active}>
            <Image src={s.image} alt={i === active ? s.alt : ''} fill priority={i === 0} sizes="(max-width: 809px) 370vw, (max-width: 1199px) 200vw, 105vw" quality={80} />
            {s.video && <SlideVideo video={s.video} on={i === active} ready={videoReady} paused={paused} />}
          </div>
        ))}
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker mono hero-late" style={{ '--late': 0 }}>
            {HERO.badge}
          </p>
          <div className="hero-logo" ref={logoRef} aria-hidden="true">
            <div className="hero-logo-tilt" onPointerMove={onTilt} onPointerLeave={endTilt}>
              <Image className="hero-late" style={{ '--late': 0 }} src={HERO.logo} alt="" width={384} height={414} priority sizes="(max-width: 809px) 100px, 150px" quality={80} />
            </div>
          </div>
          <div className="hero-frame">
            <h1 aria-label={HERO.title}>
              <span aria-hidden="true">
                <Words text={HERO.title} />
              </span>
            </h1>
          </div>
          <p className="hero-text hero-late" style={{ '--late': 1 }}>
            {HERO.text}
          </p>
          <form className="finder hero-late" style={{ '--late': 2 }} onSubmit={onSubmit} aria-label="Start a free estimate">
            <label className="finder-field">
              <span className="sr-only">{HERO.finder.service}</span>
              <select value={service} onChange={(e) => setService(e.target.value)}>
                <option value="">{HERO.finder.service}</option>
                {CONTACT.services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="finder-go">
              <Flip text={HERO.finder.button} />
              <ArrowRight />
            </button>
          </form>
          <a className="hero-explore hero-late" style={{ "--late": 3 }} href="#services">Explore services <ArrowRight /></a>
        </div>

      </div>

      <div className="hero-bar hero-late" data-paused={paused} style={{ '--late': 5 }}>
        <a className="hero-current" href={slides[active].href}>
          <span className="mono">{pad(active + 1)} / {pad(n)}</span>
          {slides[active].title}
        </a>
        <ol className="hero-steps" style={{ '--n': n }}>
          {slides.map((s, i) => (
            <li key={s.image} className={i === active ? 'on' : i < active ? 'done' : ''}>
              <button type="button" onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === active || undefined}>
                <span className="mono">
                  [{pad(i + 1)}] {s.title}
                </span>
                <i key={i === active ? `on-${active}` : 'off'} style={{ '--slide': `${msOf(s)}ms` }} />
              </button>
            </li>
          ))}
        </ol>
        <div className="hero-arrows">
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide">
            <ArrowLeft />
          </button>
          <button className="hero-pause" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>
            <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
              <path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 2H7V14H4ZM9 2H12V14H9Z'} />
            </svg>
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next slide">
            <ArrowRight />
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Slide {active + 1} of {n}: {slides[active].title}
      </p>
    </section>
  );
}
