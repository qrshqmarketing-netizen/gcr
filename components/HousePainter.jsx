'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { EXTERIOR } from '@/data/exterior';
import Accent from './Accent';
import ArrowButton from './ArrowButton';
import InView from './InView';

// The Exterior Painting page's planner (owner, December 23 2026: "high end luxurious quality for high end projects"): the owner's photo of a
// board-and-batten home, repainted live. Each part is its own see-through picture of that part primed white (public/images/
// exterior-painting/house-<part>.webp, made by scripts/exterior-painting/house.py), multiplied by the picked color, so the real shadows,
// battens and dusk light stay. A new color sweeps over the old one with a soft edge. Once something is picked the button carries it to the
// estimate steps (EstimateStepper reads ?paint=).
const P = EXTERIOR.planner;
const DIR = '/images/exterior-painting/';
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const toneFor = (part, c) => (part === 'door' ? c.door : part === 'trim' || part === 'garage' ? c.trim : c.walls);
// Where to tap on the photo (its own coordinates, 1988 x 1000)
const HITS = {
  walls: 'M632 340L740 248L910 254L1507 72L1509 264L1690 130L1690 272L1815 317L1815 850L1666 850L1662 470L1050 530L1050 802L985 795L985 485L912 497L920 760L506 776L506 526L626 420Z',
  fence: 'M0 650H430V758L86 794L0 812ZM1815 552L1988 538V876L1815 852Z',
  garage: 'M1063 538L1649 481L1646 844L1062 801Z',
  door: 'M922 556L984 549V766H922Z',
};

function Coats({ part, on, tone }) {
  const [coats, setCoats] = useState(() => (on ? [{ id: 0, tone }] : []));
  const last = useRef(`${on}${tone}`);
  const next = useRef(1);
  useEffect(() => {
    const key = `${on}${tone}`;
    if (last.current === key) return;
    last.current = key;
    const id = next.current++;
    if (still()) setCoats(on ? [{ id, tone }] : []);
    else if (on) setCoats((c) => [...c.filter((x) => !x.off).slice(-1), { id, tone }]);
    else setCoats((c) => c.slice(-1).map((x) => ({ ...x, off: true })));
  }, [on, tone]);
  // The coat that has finished covers the ones below it; one that has been wiped off goes
  const done = (e, coat) => { if (e.target === e.currentTarget) setCoats((c) => (coat.off ? c.filter((x) => x.id !== coat.id) : c.filter((x) => x.id >= coat.id))); };
  return coats.map((c) => (
    <div key={c.id} className={`lx-coat lx-coat-${part}${c.off ? ' off' : ''}`} style={{ '--m': `url(${DIR}house-${part}.webp)`, '--ms': `url(${DIR}house-${part}-s.webp)` }} onAnimationEnd={(e) => done(e, c)}>
      <picture><source media="(max-width: 809px)" srcSet={`${DIR}house-${part}-s.webp`} /><img src={`${DIR}house-${part}.webp`} alt="" decoding="async" /></picture>
      <i style={{ background: c.tone }} />
    </div>
  ));
}

export default function HousePainter() {
  const [parts, setParts] = useState(['walls', 'trim']);
  const [color, setColor] = useState(P.colors[2]);
  const [touched, setTouched] = useState(false);
  const [near, setNear] = useState(false); // the camera leans in on the front door when it is picked, then steps back
  useEffect(() => { if (!near) return undefined; const t = setTimeout(() => setNear(false), 3400); return () => clearTimeout(t); }, [near, color]);
  const names = P.parts.filter((p) => parts.includes(p.id)).map((p) => p.name).join(', ');
  const tone = color.id === 'unsure' ? 'color not sure yet' : color.name.toLowerCase();
  const query = new URLSearchParams({ service: 'Painting', ...(touched ? { paint: [names.toLowerCase(), tone].filter(Boolean).join('; ') } : {}) });
  const toggle = (id) => {
    const adding = !parts.includes(id);
    setParts(adding ? [...parts, id] : parts.filter((p) => p !== id));
    setNear(adding && id === 'door' && !still());
    setTouched(true);
  };
  return (
    <section className="planner lot lx-planner" aria-labelledby="ep-planner">
      <div className="container">
        <div className="lx-top">
          <div>
            <p className="eyebrow light">{P.badge}</p>
            <h2 className="h2" id="ep-planner"><Accent text={P.title} accent={P.accent} /></h2>
          </div>
          <p className="lot-text">{P.text}</p>
        </div>
        <InView className="lx-stage" amount={0.35}>
          <div className={near ? 'lx-camera near' : 'lx-camera'}>
            <Image src={`${DIR}house.webp`} alt="A two-story home with vertical siding, a wood garage door and a paver driveway at sunset" fill sizes="(min-width: 1400px) 1312px, 100vw" quality={80} />
            {P.parts.map((p) => <Coats key={p.id} part={p.id} on={parts.includes(p.id)} tone={toneFor(p.id, color)} />)}
            <svg className="lx-hits" viewBox="0 0 1988 1000" preserveAspectRatio="none" aria-hidden="true">
              {Object.entries(HITS).map(([id, d]) => <path key={id} d={d} onClick={() => toggle(id)} />)}
            </svg>
          </div>
          <p className="lx-plate" aria-hidden="true"><i style={{ background: color.walls }} /><span><b>{color.name}</b>{names || P.none}</span></p>
        </InView>
        <div className="lx-controls">
          <fieldset className="lot-set">
            <legend>{P.partLabel}</legend>
            <div>
              {P.parts.map((o) => <label key={o.id}><input type="checkbox" className="sr-only" checked={parts.includes(o.id)} onChange={() => toggle(o.id)} /><span>{o.name}</span></label>)}
            </div>
          </fieldset>
          <fieldset className="lot-set lx-swatches">
            <legend>{P.colorLabel}</legend>
            <div>
              {P.colors.map((o) => (
                <label key={o.id}><input type="radio" name="ep-color" className="sr-only" checked={color.id === o.id} onChange={() => { setColor(o); setTouched(true); }} /><span><i style={{ '--c': o.walls }} aria-hidden="true" />{o.name}</span></label>
              ))}
            </div>
          </fieldset>
          <p className="lx-say" aria-live="polite">{parts.length ? `${color.text} ${P.note}` : P.none}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
