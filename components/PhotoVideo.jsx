'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// A photo that comes to life: a silent, looping WebM over it (owner, December 24 2026). The photo is always in the page and stays for reduced motion, Data
// Saver, browsers that can't play WebM and while the video loads; the file is only fetched when the section is near. It plays while in view, with a
// pause button. Goes inside a positioned box (.welcome-photo). Styles: "Photo with video" at the end of app/globals.css.
//
// `inLink`: inside a link (the home page's service cards) there can't be a button, so PauseVideos, one button for the whole group, does it.
export default function PhotoVideo({ image, alt, video, sizes, inLink = false }) {
  const ref = useRef(null);
  const [use, setUse] = useState(false);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData) return;
    if (!document.createElement('video').canPlayType('video/webm; codecs="vp9"')) return;
    setUse(true);
  }, []);

  useEffect(() => {
    if (!inLink) return undefined;
    const set = (e) => setPaused(e.detail);
    window.addEventListener('pv:pause', set);
    return () => window.removeEventListener('pv:pause', set);
  }, [inLink]);

  useEffect(() => {
    const el = ref.current;
    if (!use || !el) return undefined;
    el.muted = true;
    // Only `preload` here: calling load() would cancel a play() that has just started
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.preload = 'auto'; near.disconnect(); } }, { rootMargin: '600px' });
    const view = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused) el.play().catch(() => {}); else el.pause();
    }, { threshold: 0.25 });
    if (!on) near.observe(el);
    view.observe(el);
    return () => { near.disconnect(); view.disconnect(); };
  }, [use, paused]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <Image src={image} alt={alt} fill sizes={sizes} quality={75} />
      {use ? <video ref={ref} className={on ? 'pv on' : 'pv'} src={video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setOn(true)} onError={() => setUse(false)} /> : null}
      {on && !inLink ? (
        <button type="button" className="pv-pause" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play video' : 'Pause video'}>
          <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor"><path d={paused ? 'M4 2L14 8 4 14Z' : 'M4 2H7V14H4ZM9 2H12V14H9Z'} /></svg>
        </button>
      ) : null}
    </>
  );
}

export function PauseVideos() {
  const [show, setShow] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => { setShow(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData); }, []);
  if (!show) return null;
  const toggle = () => { window.dispatchEvent(new CustomEvent('pv:pause', { detail: !paused })); setPaused(!paused); };
  return <button type="button" className="pv-all" onClick={toggle}>{paused ? 'Play videos' : 'Pause videos'}</button>;
}
