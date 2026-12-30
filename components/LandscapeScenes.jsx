'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { OUTDOOR } from '@/data/outdoor';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import PaverScene, { Pause, useTour } from './pavers/Scene';
import { Beside, Row } from './SceneParts';

// The 3D sections of the Landscape & Hardscape page (owner, December 30 2026: "represent the section/tab instead of the images"). The scenes are in components/garden/, their
// still pictures in public/images/landscape-hardscape/3d/ (scripts/landscape-hardscape/posters.mjs); styles .gd-* at the end of app/globals.css.
const O = OUTDOOR['/landscape-hardscape/'], DIR = 'landscape-hardscape/3d', K = O.kinds, ALL = K.items.map((k) => k.id);

// The planner: tick what goes in the yard and it goes up; the view goes to it. Until something is picked it walks through the six by itself. The button carries the picks.
export function YardPlanner() {
  const t = useTour(ALL.length + 1, [5200, 4600, 4600, 4600, 4600, 4600, 4600]);
  const [on, setOn] = useState(ALL), [last, setLast] = useState(null), [night, setNight] = useState(false), [touched, setTouched] = useState(false);
  const at = last ?? (t.now ? ALL[t.now - 1] : 'all'), item = K.items.find((k) => k.id === at);
  const flip = (id) => { const add = !on.includes(id); setOn(add ? ALL.filter((x) => x === id || on.includes(x)) : on.filter((x) => x !== id)); setLast(add ? id : 'all'); setTouched(true); t.pick(0); };
  const query = new URLSearchParams({ service: 'Landscape & Hardscape', ...(touched && on.length ? { yard: K.items.filter((k) => on.includes(k.id)).map((k) => k.short.toLowerCase()).join(', ') } : {}) });
  return (
    <section className="planner lot pv3-planner" aria-labelledby="gd-kinds">
      <div className="container" ref={t.ref}>
        <div className="pv3-deck sd3-deck gd-deck" data-dusk={night || undefined}>
          <PaverScene dir={DIR} name="build" pic={`build-${at}-${night ? 'dusk' : 'day'}`} state={{ on, at, night }} held={t.held} onLive={t.onLive}>
            {t.moving ? <Pause held={t.held} what="the yard" onClick={t.toggle} /> : null}
          </PaverScene>
          <div className="pv3-panel">
            <p className="eyebrow light">{K.badge}</p>
            <h2 className="h2" id="gd-kinds"><Accent text={K.title} accent={K.accent} /></h2>
            <p className="lot-text">{K.text}</p>
            <fieldset className="lot-set">
              <legend>Build your yard</legend>
              <div>{K.items.map((k) => <label key={k.id}><input type="checkbox" className="sr-only" checked={on.includes(k.id)} onChange={() => flip(k.id)} /><span>{k.short}</span></label>)}</div>
            </fieldset>
            <fieldset className="lot-set">
              <legend>Time of day</legend>
              <div>{[['Day', false], ['Dusk', true]].map(([name, v]) => <label key={name}><input type="radio" name="gd-time" className="sr-only" checked={night === v} onChange={() => setNight(v)} /><span>{name}</span></label>)}</div>
            </fieldset>
            <p className="pv3-say" aria-live={touched ? 'polite' : 'off'}>{item ? <><b>{item.title}.</b> {item.text}</> : on.length ? 'Tick a part to add it. Untick it to take it away.' : 'An empty yard. Tick a part to start.'}</p>
          </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">Talk through this yard</ArrowButton></div>
    </section>
  );
}

export const Under = ({ children }) => <Beside dir={DIR} name="under" items={O.what.items} ms={6500} what="the cut">{children}</Beside>;
export const ReadYard = ({ children }) => <Beside dir={DIR} name="read" items={O.look.items} ms={[6500, 8200, 8200, 8000]} what="the yard" flip>{children}</Beside>;
export const Steps = () => <Row dir={DIR} name="steps" items={O.steps.items} ms={[5600, 6000, 7600, 6800, 7600]} what="the work" label="The five steps" />;

// The drawing and the finished yard with a line to drag, and three stones to try on it
const STONE = [['limestone', 'Limestone'], ['slate', 'Slate'], ['terracotta', 'Terracotta']];
export function Draft() {
  const t = useTour(1, 1e9), [x, setX] = useState(86), [stone, setStone] = useState('limestone'), [held, setHeld] = useState(false), touched = useRef(false);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (!touched.current) setX(48); } }, { threshold: 0.5 }); io.observe(t.ref.current); return () => io.disconnect(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const move = (v) => { touched.current = true; setX(v); };
  return (
    <div className="gd-draft" ref={t.ref}>
      <PaverScene name="draft" pic={`draft-${stone}`} dir={DIR} state={{ split: x / 100, stone }} held={held} onLive={t.onLive} className="lx-split" data-in="" style={{ '--at': `${x}%`, '--lx-x': `${x}%` }}>
        <picture className="gd-plan"><source media="(max-width: 1199px)" srcSet={`/images/${DIR}/draft-plan-s.webp`} /><RawImg src={`/images/${DIR}/draft-plan.webp`} alt="The yard as a white drawing with gold measuring lines" loading="lazy" decoding="async" /></picture>
        <i aria-hidden="true" />
        <span aria-hidden="true">Drawing</span><span aria-hidden="true">After dark</span>
        <input type="range" min="4" max="96" value={Math.min(96, x)} aria-label="Drag to compare the drawing with the finished yard" onChange={(e) => move(+e.target.value)} />
        {t.moving ? <Pause held={held} what="the yard" onClick={() => setHeld(!held)} /> : null}
      </PaverScene>
      <fieldset className="gd-stone">
        <legend>Try another stone</legend>
        <div>{STONE.map(([id, name]) => <label key={id}><input type="radio" name="gd-stone" className="sr-only" checked={stone === id} onChange={() => { setStone(id); if (x > 60) move(30); }} /><span><i data-stone={id} aria-hidden="true" />{name}</span></label>)}</div>
      </fieldset>
    </div>
  );
}
