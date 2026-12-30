'use client';

import { useEffect, useRef, useState } from 'react';
import Image from '@/components/Img';
import InView from './InView';
import PhotoViewer from './PhotoViewer';
import { ArrowLeft, ArrowRight, Plus } from './icons';

// The moving part of a service page's gallery: whole photos side by side at one height, a line that fills as they pass, arrows, and the
// full-screen viewer. Small files (under 1200px wide) hang lower on the wall, so they are never blown up.
export default function GalleryRail({ photos, labels, children }) {
  const [at, setAt] = useState(null);
  const [now, setNow] = useState(0);
  const [ends, setEnds] = useState([true, false]);
  const dialog = useRef(null);
  const rail = useRef(null);
  const bar = useRef(null);
  useEffect(() => {
    const el = rail.current;
    const read = () => {
      const max = el.scrollWidth - el.clientWidth;
      const x = Math.max(0, Math.min(max, el.scrollLeft));
      const pad = parseFloat(getComputedStyle(el).paddingLeft);
      const items = [...el.children];
      bar.current.style.scale = `${max > 0 ? (el.clientWidth + x) / el.scrollWidth : 1} 1`;
      setEnds([x < 4, x > max - 4]);
      setNow(x > max - 4 ? items.length - 1 : items.reduce((best, li, i) => (Math.abs(li.offsetLeft - pad - x) < Math.abs(items[best].offsetLeft - pad - x) ? i : best), 0));
    };
    read();
    el.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => { el.removeEventListener('scroll', read); window.removeEventListener('resize', read); };
  }, []);
  const go = (d) => {
    const el = rail.current;
    const pad = parseFloat(getComputedStyle(el).paddingLeft);
    const xs = [...el.children].map((li) => li.offsetLeft - pad);
    const x = el.scrollLeft;
    const to = d > 0 ? xs.find((v) => v > x + 8) : xs.findLast((v) => v < x - 8);
    el.scrollTo({ left: to ?? (d > 0 ? el.scrollWidth : 0), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <>
      <div className="container sg-top">
        {children}
        <div className="sg-arrows">
          <button type="button" onClick={() => go(-1)} aria-disabled={ends[0]} aria-label={labels.prev}><ArrowLeft /></button>
          <button type="button" onClick={() => go(1)} aria-disabled={ends[1]} aria-label={labels.next}><ArrowRight /></button>
        </div>
      </div>
      <InView amount={0.2} className="sg-wall">
        <ul className="sg-rail" ref={rail}>
          {photos.map((x, i) => (
            <li key={x.src} className={x.w < 1200 ? 'sg-small' : undefined} style={{ '--r': x.w / x.h, '--i': Math.min(i, 3) }}>
              <button type="button" data-photo={x.src} onClick={() => { setAt(i); dialog.current.showModal(); }} aria-label={`${labels.open}: ${x.alt}`}>
                <Image src={x.src} alt={x.alt} width={x.w} height={x.h} sizes={x.w < 1200 ? '(min-width: 810px) 640px, 70vw' : `(min-width: 810px) ${Math.round(560 * x.w / x.h)}px, 130vw`} quality={75} />
                <i aria-hidden="true"><Plus /></i>
              </button>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </li>
          ))}
        </ul>
      </InView>
      <div className="container sg-foot" aria-hidden="true"><p><b>{now + 1}</b> / {photos.length}</p><span><i ref={bar} /></span></div>
      <PhotoViewer photos={photos} at={at} setAt={setAt} dialog={dialog} labels={labels} />
    </>
  );
}
