'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { BUSINESS, CONTACT, ESTIMATE, HERO } from '@/data/site';
import { ArrowLeft, ArrowRight } from './icons';
import Flip from './Flip';
import HeroPhoto from './HeroPhoto';
import TiltLogo from './TiltLogo';
import useSlideWipe from './useSlideWipe';

const SLIDE_MS = 7000;

// The headline rises word by word from behind its own line (CSS, globals.css "Hero"). Screen readers get it whole.
// The title word by word for the entrance; the words of `accent` (the end of the title) are set in the italic serif
function Words({ text, accent }) {
  const words = text.split(' ');
  const from = accent && text.endsWith(accent) ? words.length - accent.split(' ').length : words.length;
  return words.map((w, i) => (
    <span className={i >= from ? 'hw hw-accent' : 'hw'} key={i}>
      <span style={{ '--i': i }}>{w}</span>
    </span>
  ));
}

const pad = (n) => String(n).padStart(2, '0');

export default function Hero() {
  const [active, setActive] = useState(0);
  const elapsed = useRef(0);
  const [paused, setPaused] = useState(false);
  const [away, setAway] = useState(false);
  const heroRef = useRef(null);

  // Freeze the timer and progress indicator together while the hero is out of view.
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    const sync = () => setAway(!visible || document.hidden || motion.matches);
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }) : null;
    observer?.observe(heroRef.current);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      observer?.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  const [service, setService] = useState('');
  const slides = HERO.slides;
  const n = slides.length;
  const wipe = useSlideWipe(active);
  const logoRef = useRef(null);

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

  useEffect(() => {
    if (paused || away || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const timer = setTimeout(() => setActive((a) => (a + 1) % n), SLIDE_MS - elapsed.current);
    return () => {
      clearTimeout(timer);
      elapsed.current += performance.now() - start;
    };
  }, [n, active, paused, away]);

  const go = (d) => setActive((a) => (a + d + n) % n);
  const onSubmit = (e) => {
    e.preventDefault();
    const q = new URLSearchParams();
    if (service) q.set('service', service);
    // The free consultation steps (components/EstimateStepper.jsx) open over the page when they are there; otherwise go to the estimate page
    if (document.querySelector('dialog.est')) return void window.dispatchEvent(new CustomEvent('estimate:open', { detail: { service } }));
    window.location.href = `${ESTIMATE.href}${q.size ? '?' + q : ''}#contact`;
  };

  return (
    <section ref={heroRef} className="hero" id="top" data-paused={paused || away} aria-roledescription="carousel" aria-label="Our work">
      <div className="hero-slides">
        {slides.map((s, i) => (
          <div className={'hero-slide' + wipe(i)} key={s.image} aria-hidden={i !== active}>
            <HeroPhoto src={s.image} alt={s.alt} priority={i === 0} sizes="(max-width: 809px) 370vw, (max-width: 1199px) 200vw, 115vw" />
          </div>
        ))}
        <div className="hero-film" aria-hidden="true" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker mono hero-late" style={{ '--late': 0 }}>
            {HERO.badge}
          </p>
          <div className="hero-logo" ref={logoRef} aria-hidden="true">
            <TiltLogo>
              <Image className="hero-late" style={{ '--late': 0 }} src={HERO.logo} alt="Golden City Remodeling logo" width={1013} height={1101} priority sizes="(max-width: 809px) 130px, (max-width: 1199px) 180px, 205px" quality={80} />
            </TiltLogo>
          </div>
          <div className="hero-frame">
            <h1 aria-label={HERO.title}>
              <span aria-hidden="true">
                <Words text={HERO.title} accent={HERO.accent} />
              </span>
            </h1>
          </div>
          <p className="hero-text hero-late" style={{ '--late': 1 }}>
            {HERO.text}
          </p>
          <form className="finder hero-late" style={{ '--late': 2 }} onSubmit={onSubmit} aria-label="Start a free consultation">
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
          <div className="hero-actions hero-late" style={{ '--late': 3 }}>
            <a className="hero-explore hero-call" href={BUSINESS.tel}>Call {BUSINESS.phone}</a>
            <a className="hero-explore" href="#services">Explore services <ArrowRight /></a>
          </div>
          <ul className="hero-proof hero-late" style={{ '--late': 4 }}>
            {HERO.proof.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>

      </div>

      <div className="hero-bar hero-late" data-paused={paused || away} style={{ '--late': 5 }}>
        <a className="hero-current" href={slides[active].href}>
          <span className="mono">{pad(active + 1)} / {pad(n)}</span>
          {slides[active].title}
        </a>
        <ol className="hero-steps" style={{ '--n': n }}>
          {slides.map((s, i) => (
            <li key={s.image} className={i === active ? 'on' : i < active ? 'done' : ''}>
              <button type="button" onClick={() => setActive(i)} aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === active || undefined}>
                <span className="mono">
                  {s.title}
                </span>
                <i key={i === active ? `on-${active}` : 'off'} style={{ '--slide': `${SLIDE_MS}ms` }} />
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
