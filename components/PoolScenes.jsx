'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { OUTDOOR } from '@/data/outdoor';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause, useTour } from './pavers/Scene';
import { Beside, Row } from './SceneParts';

// The 3D sections of the Pools page (owner, December 30 2026). The scenes are in components/water/, their still pictures in public/images/pools/3d/ (scripts/pools/posters.mjs);
// styles .gd-* and .pl-* at the end of app/globals.css.
const O = OUTDOOR['/pools/'], DIR = 'pools/3d', K = O.kinds, SHAPES = [['lap', 'Lap'], ['family', 'Family'], ['between', 'In between']], ADD = K.items.filter((k) => !['pool', 'deck'].includes(k.id)), ALL = ADD.map((k) => k.id);

// The planner: pick a shape, add what goes round it, turn the lights on. Until something is picked it walks through the six parts by itself. The button carries the picks.
export function PoolPlanner() {
  const t = useTour(K.items.length + 1, [5600, 5200, 5000, 4800, 4800, 4800, 4800]);
  const [shape, setShape] = useState('between'), [on, setOn] = useState(ALL), [last, setLast] = useState(null), [night, setNight] = useState(false), [touched, setTouched] = useState(false);
  const at = last ?? (t.now ? K.items[t.now - 1].id : 'all'), item = K.items.find((k) => k.id === at);
  const go = (id) => { setLast(id); setTouched(true); t.pick(0); };
  const flip = (id) => { const add = !on.includes(id); setOn(add ? ALL.filter((x) => x === id || on.includes(x)) : on.filter((x) => x !== id)); go(add ? id : 'all'); };
  const picks = [`${SHAPES.find(([id]) => id === shape)[1].toLowerCase()} shape`, ...ADD.filter((k) => on.includes(k.id)).map((k) => k.short.toLowerCase())].join(', ');
  const query = new URLSearchParams({ service: 'Pools', ...(touched ? { pool: picks } : {}) });
  return (
    <section className="planner lot pv3-planner" aria-labelledby="pl-kinds">
      <div className="container" ref={t.ref}>
        <div className="pv3-deck sd3-deck gd-deck" data-dusk={night || undefined}>
          <PaverScene dir={DIR} name="swim" pic={at === 'all' || shape !== 'between' ? `swim-${shape}-${night ? 'dusk' : 'day'}` : `swim-at-${at}-${night ? 'dusk' : 'day'}`} state={{ shape, on, at, night }} held={t.held} onLive={t.onLive}>
            {t.moving ? <Pause held={t.held} what="the pool" onClick={t.toggle} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{K.badge}</p>
            <h2 className="h2" id="pl-kinds"><Accent text={K.title} accent={K.accent} /></h2>
            <p className="lot-text">{K.text}</p>
            <fieldset className="lot-set">
              <legend>Pool shape</legend>
              <div>{SHAPES.map(([id, name]) => <label key={id}><input type="radio" name="pl-shape" className="sr-only" checked={shape === id} onChange={() => { setShape(id); go('pool'); }} /><span>{name}</span></label>)}</div>
            </fieldset>
            <fieldset className="lot-set">
              <legend>Around it</legend>
              <div>{ADD.map((k) => <label key={k.id}><input type="checkbox" className="sr-only" checked={on.includes(k.id)} onChange={() => flip(k.id)} /><span>{k.short}</span></label>)}</div>
            </fieldset>
            <fieldset className="lot-set">
              <legend>Time of day</legend>
              <div>{[['Day', false], ['Dusk', true]].map(([name, v]) => <label key={name}><input type="radio" name="pl-time" className="sr-only" checked={night === v} onChange={() => setNight(v)} /><span>{name}</span></label>)}</div>
            </fieldset>
            <p className="pv3-say" aria-live={touched ? 'polite' : 'off'}>{item ? <><b>{item.title}.</b> {item.text}</> : 'Pick a shape, then add what goes around it.'}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">Talk through this pool</ArrowButton></div>
    </section>
  );
}

export const Shell = ({ children }) => <Beside dir={DIR} name="shell" items={O.what.items} ms={[6500, 8600, 8800, 7000]} what="the pool">{children}</Beside>;
export const Site = ({ children }) => <Beside dir={DIR} name="site" items={O.look.items} ms={[9200, 8600, 8200, 6800]} what="the yard" flip>{children}</Beside>;
export const Steps = () => <Row dir={DIR} name="dig" items={O.steps.items} ms={[5800, 6200, 6400, 9000, 8600]} what="the work" label="The five steps" />;

// The same yard by day and with the lights on, with a line to drag, and three finishes to try in the water
const TILE = [['pearl', 'Pearl'], ['blue', 'Blue'], ['slate', 'Slate']];
export function DayNight() {
  const t = useTour(1, 1e9), [x, setX] = useState(88), [tile, setTile] = useState('pearl'), [held, setHeld] = useState(false), touched = useRef(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (!touched.current) setX(50); } }, { threshold: 0.5 }); io.observe(t.ref.current); return () => io.disconnect(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const move = (v) => { touched.current = true; setX(v); };
  return (
    <div className="gd-draft" ref={t.ref}>
      <PaverScene name="glow" pic={`glow-lit-${tile}`} dir={DIR} state={{ split: x / 100, tile }} held={held} onLive={t.onLive} className="lx-split" data-in="" style={{ '--at': `${x}%`, '--lx-x': `${x}%` }}>
        <picture className="gd-plan"><source media="(max-width: 1199px)" srcSet={`/images/${DIR}/glow-day-${tile}-s.webp`} /><RawImg src={`/images/${DIR}/glow-day-${tile}.webp`} alt="The yard and its pool by day" loading="lazy" decoding="async" /></picture>
        <i aria-hidden="true" />
        <span aria-hidden="true">By day</span><span aria-hidden="true">Lights on</span>
        <input type="range" min="4" max="96" value={Math.min(96, x)} aria-label="Drag to compare the pool by day and with its lights on" onChange={(e) => move(+e.target.value)} />
        {t.moving ? <Pause held={held} what="the water" onClick={() => setHeld(!held)} /> : null}
      </PaverScene>
      <fieldset className="gd-stone">
        <legend>Try another finish</legend>
        <div>{TILE.map(([id, name]) => <label key={id}><input type="radio" name="pl-tile" className="sr-only" checked={tile === id} onChange={() => { touched.current = true; setTile(id); }} /><span><i data-tile={id} aria-hidden="true" />{name}</span></label>)}</div>
      </fieldset>
    </div>
  );
}
