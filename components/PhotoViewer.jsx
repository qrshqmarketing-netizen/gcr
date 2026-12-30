'use client';

import Anchor from '@/components/Anchor';
import { useRef } from 'react';
import Image from '@/components/Img';
import { ArrowLeft, ArrowRight, Plus } from './icons';

// The full-screen photo viewer of /gallery/ and the service pages' galleries: a native <dialog> with arrow keys, swipe and Escape. The page
// holds `at` (the photo on screen, or null) and the dialog's ref, and opens it with showModal(). Photos: src, w, h, alt, and either title and
// text or a link. The thumbnail's button carries data-photo, so focus comes back to the photo that was last on screen.
export default function PhotoViewer({ photos, at, setAt, dialog, labels }) {
  const touch = useRef(null);
  const N = photos.length;
  const wrap = (i) => (i + N) % N;
  const step = (d) => setAt((i) => (i === null ? i : wrap(i + d)));
  const cur = at === null ? null : photos[at];
  const closed = () => {
    setAt(null);
    if (cur) document.querySelector(`[data-photo="${cur.src}"]`)?.focus();
  };
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  };
  return (
    <dialog className="gl-view" ref={dialog} aria-label={labels.viewer} onClose={closed} onKeyDown={onKey}
      onTouchStart={(e) => { touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }} onTouchEnd={onTouchEnd}>
      {cur ? (
        <>
          <div className="gl-stage" onClick={(e) => { if (e.target === e.currentTarget) dialog.current.close(); }}>
            {/* the photo and the ones beside it, so the next one is ready */}
            {[wrap(at - 1), at, wrap(at + 1)].map((i) => (
              <Image key={photos[i].src} className={i === at ? 'on' : undefined} src={photos[i].src} alt={i === at ? photos[i].alt : ''} aria-hidden={i !== at} width={photos[i].w} height={photos[i].h} sizes="100vw" quality={80} loading="eager" />
            ))}
          </div>
          <div className="gl-info">
            <p className="gl-count"><b>{at + 1}</b> / {N}</p>
            <p className="gl-cap" aria-live="polite">{cur.text ? <span><strong>{cur.title}.</strong> {cur.text}</span> : <span>{cur.alt}. <Anchor href={cur.href}>{cur.link}</Anchor></span>}</p>
            <div className="gl-arrows">
              <button type="button" onClick={() => step(-1)} aria-label={labels.prev}><ArrowLeft /></button>
              <button type="button" onClick={() => step(1)} aria-label={labels.next}><ArrowRight /></button>
            </div>
          </div>
          <button type="button" className="gl-close" onClick={() => dialog.current.close()} aria-label={labels.close}><Plus /></button>
        </>
      ) : null}
    </dialog>
  );
}
