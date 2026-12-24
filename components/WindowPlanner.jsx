'use client';

import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { WINDOWS } from '@/data/windows';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Window Replacement page's planner: the picked style opens in one room, frame by frame (seven pictures from shut to open, see
// scripts/window-replacement/), and a house at dusk lights as many windows as the count. Once something is picked the button carries it to
// the estimate steps (EstimateStepper reads ?windows=).
const P = WINDOWS.planner;
const PICS = '/images/window-replacement/';
const frames = (id) => (id === 'picture' ? ['picture'] : Array.from({ length: 7 }, (_, i) => `${id}-${i}`));
const pic = (name) => ({ src: `${PICS}open-${name}.webp`, srcSet: `${PICS}open-${name}-s.webp 760w, ${PICS}open-${name}.webp 1280w`, sizes: '(min-width: 1320px) 1240px, 125vw' });
const BEAT = [150, 130, 115, 115, 130, 170]; // slow to start, slow to settle

function OpenWindow({ id }) {
  const ref = useRef(null);
  const started = useRef(false);
  const [base, setBase] = useState('casement-0'); // the picture underneath
  const [run, setRun] = useState(null); // { id, list, f }: the frames of the style now opening
  useEffect(() => {
    let off = false;
    let timer;
    const play = async () => {
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const list = still ? frames(id).slice(-1) : frames(id);
      const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });
      await Promise.all(list.map((n) => Object.assign(new window.Image(), pic(n)).decode().catch(() => {})));
      if (off) return;
      setRun((r) => { if (r) setBase(r.list[r.f]); return { id, list, f: 0 }; });
      if (list.length > 1) await wait(started.current ? 1000 : 500);
      started.current = true;
      for (let f = 1; f < list.length && !off; f += 1) { setRun({ id, list, f }); await wait(BEAT[f - 1]); }
    };
    if (started.current) play();
    else {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.4 });
      io.observe(ref.current);
      return () => { off = true; io.disconnect(); clearTimeout(timer); };
    }
    return () => { off = true; clearTimeout(timer); };
  }, [id]);
  return (
    <div className="al-stage kx-plan ww-stage" ref={ref} aria-hidden="true">
      <div className="al-model">
        <div>
          <img {...pic(base)} alt="" loading="lazy" decoding="async" />
          {run ? <div key={run.id} className="al-next">{run.list.map((n, i) => <img key={n} {...pic(n)} alt="" className={i === run.f ? 'on' : i < run.f ? 'under' : undefined} />)}</div> : null}
        </div>
      </div>
    </div>
  );
}

export default function WindowPlanner() {
  const [style, setStyle] = useState(P.styles[0]);
  const [count, setCount] = useState(P.counts[1]);
  const [touched, setTouched] = useState(false);
  const note = `${style.name.toLowerCase()}; ${count.id === 'unsure' ? 'not sure how many' : `${count.name} windows`}`;
  const query = new URLSearchParams({ service: 'Windows', ...(touched ? { windows: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="wr-planner">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="wr-planner"><Accent text={P.title} accent={P.accent} /></h2>
          </div>
          <p className="lot-text">{P.text}</p>
        </div>
        <div className="ww-plan">
        <OpenWindow id={style.id} />
        <div className="ww-controls">
          <div>
            {group('wr-style', P.styleLabel, P.styles, style, setStyle)}
            {group('wr-count', P.countLabel, P.counts, count, setCount)}
            <p aria-live="polite">{style.text} {count.id === 'unsure' ? P.noteUnsure : P.note}</p>
          </div>
          <div className="ww-house" aria-hidden="true">{P.counts.map((c) => <img key={c.id} src={`${PICS}count-${c.lit}.webp`} alt="" loading="lazy" decoding="async" className={c.id === count.id ? 'on' : undefined} />)}</div>
        </div>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
