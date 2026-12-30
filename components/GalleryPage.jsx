'use client';

import Anchor from '@/components/Anchor';
import { useEffect, useRef, useState } from 'react';
import Image from '@/components/Img';
import { GALLERY, SHOWN_CHAPTERS } from '@/data/gallery';
import Accent from './Accent';
import PhotoViewer from './PhotoViewer';
import { ArrowRight, Plus } from './icons';

// The photo gallery on /gallery/ (owner, December 23 2026): chapters of whole, uncropped photos in rows of even height, a chapter bar that
// follows the page, and a full-screen viewer (PhotoViewer). Photos and words in data/gallery.js; styles
// in the "Gallery page" block of app/globals.css.
const CITIES = 'San Jose, Redwood City, Palo Alto, Los Angeles, West Hills and nearby cities';
const G = { ...GALLERY, chapters: SHOWN_CHAPTERS };
const L = G.labels;
const ALL = G.chapters.flatMap((c) => c.rows.flat().map((photo) => ({ ...photo, href: c.href, link: c.link })));
const indexOf = new Map(ALL.map((x, i) => [x.src, i]));

export default function GalleryPage() {
  const [at, setAt] = useState(null); // the photo in the viewer, or null
  const [now, setNow] = useState(G.chapters[0].id); // the chapter on screen
  const dialog = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setNow(e.target.id); }), { rootMargin: '-35% 0px -60%' });
    document.querySelectorAll('.gl-chapter').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // Keep the current chapter in sight in the bar on phones, where it scrolls sideways
  useEffect(() => {
    const list = bar.current;
    const a = list.querySelector('[aria-current]');
    if (list.scrollWidth > list.clientWidth) list.scrollTo({ left: a.offsetLeft - (list.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
  }, [now]);

  const open = (i) => { setAt(i); dialog.current.showModal(); };

  return (
    <div className="gl">
      <nav className="gl-bar" aria-label={L.chapters}>
        <ul ref={bar}>
          {G.chapters.map((c) => <li key={c.id}><Anchor href={`#${c.id}`} aria-current={now === c.id ? 'true' : undefined}>{c.label}<sup aria-hidden="true">{c.rows.flat().length}</sup></Anchor></li>)}
        </ul>
      </nav>

      <div className="gl-content">
        {G.chapters.map((c, n) => (
          <section className="gl-chapter" id={c.id} key={c.id} aria-labelledby={`gl-${c.id}`}>
            <div className="gl-head">
              <span aria-hidden="true">{n + 1}</span>
              <h2 className="h2" id={`gl-${c.id}`}><Accent text={c.title} accent={c.accent} /></h2>
              <div>
                <p>{c.text}</p>
                <p className="gl-where">{c.link} in {CITIES}</p>
                <Anchor href={c.href}>{c.link}<ArrowRight /></Anchor>
              </div>
            </div>
            {c.rows.map((row, r) => (
              <ul className={row.length === 1 ? 'gl-row gl-one' : 'gl-row'} key={r}>
                {row.map((x, k) => (
                  <li key={x.src} style={{ '--r': x.w / x.h }} data-reveal="" data-reveal-delay={k * 0.12}>
                    <button type="button" data-photo={x.src} onClick={() => open(indexOf.get(x.src))} aria-label={`${L.open}: ${x.alt}`}>
                      <Image src={x.src} alt={x.alt} width={x.w} height={x.h} sizes={row.length === 1 ? '(min-width: 1760px) 1680px, 100vw' : '(min-width: 1760px) 1000px, (min-width: 810px) 58vw, 100vw'} quality={row.length === 1 ? 80 : 75} />
                      <i aria-hidden="true"><Plus /></i>
                    </button>
                    <p className="gl-title">{x.title}{x.place ? <span>{x.place}</span> : null}</p>
                  </li>
                ))}
              </ul>
            ))}
          </section>
        ))}
        <p className="gl-note">{G.note}</p>
      </div>

      <PhotoViewer photos={ALL} at={at} setAt={setAt} dialog={dialog} labels={L} />
    </div>
  );
}
