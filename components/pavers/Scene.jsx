'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { awake, idle } from '@/lib/wake';

// One 3D scene of the Pavers and Cement page or the Full Home Remodel page (`dir` is the folder of its pictures): a still picture first (`pic`, drawn by the same scene: scripts/scene-posters.mjs), then the live
// scene over it once it scrolls near; stage.js and the scene's own file are fetched only then. Without WebGL the pictures stay and still follow
// what is picked. With reduced motion a scene is drawn once per change and nothing moves by itself. `state` is what the visitor picked.
const LOAD = {
  house: () => import('../remodel/house'), pair: () => import('../remodel/pair'), wall: () => import('../remodel/wall'), room: () => import('../remodel/room'), desk: () => import('../remodel/desk'), clip: () => import('../remodel/clip'),
  roofcheck: () => import('../roof/roofcheck'), strata: () => import('../roof/strata'), pair2: () => import('../roof/pair2'), inspect: () => import('../roof/inspect'), trace: () => import('../roof/trace'), reroof: () => import('../roof/reroof'), relay: () => import('../roof/relay'),
  build: () => import('../garden/build'), under: () => import('../garden/under'), read: () => import('../garden/read'), draft: () => import('../garden/draft'), steps: () => import('../garden/steps'),
  swim: () => import('../water/swim'), shell: () => import('../water/shell'), site: () => import('../water/site'), glow: () => import('../water/glow'), dig: () => import('../water/dig'),
};
// What each scene's still picture shows (its alt text)
const ALT = {
  house: 'Model of a house at dusk with its rooms open', pair: 'Two model houses, one remodeled at once and one room by room', wall: 'A kitchen wall during a remodel', room: 'Model of a living room after the remodel', desk: 'A desk with plans and papers for choosing a contractor', clip: 'A clipboard with a checklist for the first visit',
  roofcheck: 'Model of a house showing the roof work you picked', strata: 'The four layers of a roof, spread apart', pair2: 'A shingle roof beside a clay tile roof', inspect: 'A roof inspection on a model house', trace: 'A roof repair on a model roof', reroof: 'A roof being replaced on a model house', relay: 'Clay tiles lifted, stacked and set back on a roof',
  swim: 'Model of a back yard with a pool, a raised spa, a stone deck, a pergola, a pool house and a garden', shell: 'A pool cut open: steel, concrete, tile, water and the pipes to its pump and filter', site: 'Model of a pool behind a house', glow: 'The same pool by day and with its lights on', dig: 'Model of a yard as a pool is planned, built and filled',
  build: 'Model of a back yard with a patio, a pergola, an outdoor kitchen, a fire pit, paths and planting', under: 'A corner of a yard cut open: paving, rock and a drain pipe beside a tree and its roots', read: 'Model of a sloping yard behind a house', draft: 'The same yard as a white drawing and finished, with its lights on', steps: 'Model of a back yard at one step of the work',
};
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function PaverScene({ name, pic = name, state = 0, held = false, onLive, className = '', dissolve, dir = 'pavers-and-cement', children, ...rest }) {
  const box = useRef(null); const canvas = useRef(null); const old = useRef(null); const live = useRef(null);
  const now = useRef({}); now.current = { state, held, onLive };
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = box.current; const still = calm(); let gone = false, started = false, seen = false;
    const start = async () => {
      if (started) return; started = true;
      await awake(6000); if (gone) return; // the picture stands in until the visitor does something, so the scene never slows the first paint
      await idle(); if (gone) return;
      try {
        const [{ stage }, scene] = await Promise.all([import('./stage'), LOAD[name]()]);
        if (gone) return;
        const s = await stage().add(canvas.current, scene.default, {
          still, state: now.current.state, after: (sc, w, h) => sc.pins?.(w, h, el),
          onLive: () => { setShown(true); now.current.onLive?.(!still); }, onLost: () => { live.current = null; started = false; setShown(false); },
        });
        if (!s) return;
        if (gone) { s.remove(); return; }
        live.current = s; s.set(now.current.state); s.hold(now.current.held); s.show(seen);
      } catch { /* no WebGL here: the pictures stay */ }
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: '400px 0px' });
    const on = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) start(); live.current?.show(seen); }, { rootMargin: '40px 0px' });
    const size = new ResizeObserver(() => live.current?.resize());
    near.observe(el); on.observe(el); size.observe(el);
    const move = (e) => { if (e.pointerType !== 'mouse' || still) return; const b = el.getBoundingClientRect(); live.current?.point(((e.clientX - b.left) / b.width) * 2 - 1, ((e.clientY - b.top) / b.height) * 2 - 1); };
    const leave = () => live.current?.point(0, 0);
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
    return () => { gone = true; near.disconnect(); on.disconnect(); size.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); live.current?.remove(); live.current = null; };
  }, [name]);

  useEffect(() => { live.current?.hold(held); }, [held]);
  // A change of `dissolve` (the planner's place) fades from the last frame to the new view
  const was = useRef(dissolve); const key = JSON.stringify(state);
  useEffect(() => {
    if (was.current !== dissolve && live.current && old.current && !calm()) { live.current.copy(old.current); old.current.getAnimations().forEach((a) => a.cancel()); old.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1000, easing: 'cubic-bezier(.4,0,.2,1)' }); }
    was.current = dissolve;
    live.current?.set(now.current.state);
  }, [key, dissolve]);

  // Once the scene is live its picture stays as it was, so nothing more is downloaded
  const kept = useRef(pic); if (!shown) kept.current = pic;
  const src = `/images/${dir}/${kept.current}`;
  return (
    <div className={`pv3 ${className}`} ref={box} data-live={shown || undefined} {...rest}>
      <picture><source media="(max-width: 1199px)" srcSet={`${src}-s.webp`} /><RawImg src={`${src}.webp`} alt={ALT[name]} loading="lazy" decoding="async" /></picture>
      <canvas ref={canvas} aria-hidden="true" />
      {dissolve !== undefined ? <canvas ref={old} className="pv3-old" aria-hidden="true" /> : null}
      {children}
    </div>
  );
}

// The square Pause button in a scene's corner
export function Pause({ held, onClick, what }) {
  return <button type="button" className="pv3-pause" onClick={onClick}>{held ? 'Play' : 'Pause'}<span className="sr-only"> {what}</span></button>;
}

// A tour through `count` steps while its element is on screen: each stays `ms`. Picking one ends the tour, also when the scene isn't there yet (`chosen`); the button stops the picture too.
export function useTour(count, ms, first = 0) {
  const ref = useRef(null); const chosen = useRef(false); const [now, setNow] = useState(first); const [auto, setAuto] = useState(false); const [held, setHeld] = useState(false); const [seen, setSeen] = useState(false); const [moving, setMoving] = useState(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 }); io.observe(ref.current); return () => io.disconnect(); }, []);
  const run = auto && seen && !held;
  useEffect(() => { if (!run) return undefined; const t = setTimeout(() => setNow((n) => (n + 1) % count), Array.isArray(ms) ? ms[now] : ms); return () => clearTimeout(t); }, [run, now, count]); // eslint-disable-line react-hooks/exhaustive-deps
  return {
    ref, now, held, run, moving, onLive: (m) => { setMoving(m); setAuto(m && !chosen.current); },
    pick: (n) => { chosen.current = true; setNow(n); setAuto(false); setHeld(false); }, toggle: () => { if (held) { setHeld(false); setAuto(true); } else setHeld(true); },
  };
}

// A scene that only plays (the setting of a stone, the wet paving), with its Pause button
export function Play({ name, what, className }) {
  const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  return <PaverScene name={name} held={held} onLive={setMoving} className={className}>{moving ? <Pause held={held} what={what} onClick={() => setHeld(!held)} /> : null}</PaverScene>;
}
