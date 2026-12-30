'use client';

import { useEffect, useRef, useState } from 'react';

// Scroll reveals for the whole page: every [data-reveal] element rises 40px and fades in the first time it enters the screen (the easing in
// globals.css stands in for the spring of the layout this follows: stiffness 250, damping 80). `data-reveal-delay` staggers siblings.
// Content is only hidden when the <html data-js> flag is set (app/layout.js), so it shows without JavaScript; reduced motion shows it at once.
export function RevealRoot() {
  useEffect(() => {
    const motion = 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Headings marked data-split rise word by word from behind their own line (the reference does this with GSAP SplitText). The words stay
    // real text in their order; each is wrapped in a clipping span. Only done when there is motion to show.
    if (motion) splitWords([...document.querySelectorAll('[data-split]:not([data-split-done])')]);
    const items = [...document.querySelectorAll('[data-reveal], [data-split], [data-image-reveal], [data-word-reveal]')];
    if (!motion) {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    // The small mono labels (section numbers and names) decode as they come into view: each letter flickers through random characters
    // and settles, left to right (formed.framer.media's label effect). The label's own text is restored at the end.
    const home = !!document.querySelector('main > .hero');
    const labels = [...document.querySelectorAll('.eyebrow, .badge, [data-scramble]')];
    const lio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          lio.unobserve(e.target);
          if (home) {
            e.target.classList.add('label-enter');
          } else {
            scramble(e.target);
          }
        }
      },
      { threshold: 0.6 }
    );
    labels.forEach((el) => lio.observe(el));
    // The name at the foot of the page sits in the last strip of a tall screen, which `io` below doesn't count, so it has its own
    const foot = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); foot.unobserve(e.target); } }), { threshold: 0.08 });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target;
          el.style.transitionDelay = `${Number(el.dataset.revealDelay || 0)}s`;
          el.classList.add('is-in');
          io.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((el) => (el.matches('[data-word-reveal]') ? foot : io).observe(el));
    return () => {
      io.disconnect();
      lio.disconnect();
      foot.disconnect();
    };
  }, []);
  return <CursorRoot />;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/+[]';

// Decodes a label in place: only its own text (labels have no markup inside), about 0.7 seconds, one animation frame per step
function scramble(el) {
  if (el.dataset.scrambled || el.children.length) return;
  el.dataset.scrambled = '1';
  const text = el.textContent;
  const total = 22;
  let frame = 0;
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;
  const step = () => {
    frame++;
    const settled = Math.floor((frame / total) * text.length);
    let out = '';
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      out += i < settled || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (frame < total) requestAnimationFrame(step);
    else {
      el.textContent = text;
      el.style.minWidth = '';
    }
  };
  requestAnimationFrame(step);
}

// Wraps every word of each heading in <span class="sw"><span style="--w:n">word</span></span> (text nodes only, so links and marks inside a
// heading keep working). The heading's text and its reading order don't change.
function splitWords(headings) {
  for (const h of headings) {
    h.dataset.splitDone = '1';
    let n = 0;
    const walk = (node) => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === 1) {
          walk(child);
          continue;
        }
        if (child.nodeType !== 3 || !child.textContent.trim()) continue;
        const frag = document.createDocumentFragment();
        for (const part of child.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
            continue;
          }
          const outer = document.createElement('span');
          outer.className = 'sw';
          const inner = document.createElement('span');
          inner.style.setProperty('--w', String(n++));
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
        }
        child.replaceWith(frag);
      }
    };
    walk(h);
  }
}

// The reference's custom cursor: over a link marked data-cursor (photo cards, tiles, the hero thumbnails) a small dark circle with the word
// ("View", "Read") follows the pointer. Mouse and trackpad only, never for reduced motion; the normal cursor stays usable underneath.
function CursorRoot() {
  const ref = useRef(null);
  const [label, setLabel] = useState('');
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let x = 0;
    let y = 0;
    let raf = 0;
    const draw = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(draw);
      const t = e.target.closest?.('[data-cursor]');
      setLabel(t ? t.dataset.cursor : '');
    };
    const onLeave = () => setLabel('');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span className={label ? 'on' : ''}>{label}</span>
    </div>
  );
}

// A number that counts up from zero the first time it scrolls into view. The real number is in the HTML (search engines and no-JavaScript
// visitors read it); it only starts from 0 when the counter is still below the fold at load.
export function Counter({ value, suffix = '', duration = 1600 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return undefined; // already on screen: leave it
    let raf = 0;
    setShown(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const k = Math.min(1, (now - start) / duration);
          setShown(Math.round(value * (1 - Math.pow(1 - k, 3))));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className="counter">
      <span aria-hidden="true">{shown}{suffix}</span>
      <span className="sr-only">{value}{suffix}</span>
    </span>
  );
}

// The stacked cards of "How we work": each card sticks below the top of the screen and the next one slides over it; as it is covered, the
// card underneath shrinks a little and lifts (set here as --cover, 0 to 1, used by .stack-card in globals.css). Desktop only.
export function StackCards({ children, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const cards = [...root.querySelectorAll('.stack-card')];
    let raf = 0;
    const update = () => {
      raf = 0;
      const wide = window.innerWidth >= 810;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        let cover = 0;
        if (wide && next) {
          const a = card.getBoundingClientRect();
          const b = next.getBoundingClientRect();
          cover = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        }
        card.style.setProperty('--cover', cover.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={`stack ${className}`} ref={ref}>
      {children}
    </div>
  );
}
