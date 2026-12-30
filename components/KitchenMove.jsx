'use client';

import { RawImg } from '@/components/Img';
import { useEffect, useRef, useState } from 'react';
import { KITCHEN } from '@/data/kitchen';
import InView from './InView';

// Keep the sink and the range on the wall or move them to the island: a kitchen cut open, floor and ceiling included, with light running
// along the lines that have to follow (owner, December 23 2026: "high end luxurious quality"). One picture per combination; the paths are
// pixels on them (MOVE_LINES in scripts/kitchen-remodeling/scenes.js). It starts with the sink moved, so there is something to see.
const M = KITCHEN.move;
const pic = (id) => ({ src: `/images/kitchen-remodeling/move-${id}.webp`, srcSet: `/images/kitchen-remodeling/move-${id}-s.webp 800w, /images/kitchen-remodeling/move-${id}.webp 1600w`, sizes: '(min-width: 1320px) 1240px, 110vw' });
const SINK = { w: [['water', 'M21 701H271L348 659V597'], ['drain', 'M386 597V719L317 771L23 793']], i: [['water', 'M21 701H1069L1052 683V615'], ['drain', 'M1094 615V749L1112 771L23 793']] };
const RANGE = { w: [['power', 'M18 739H623L649 690V597'], ['duct', 'M650 178V24']], i: [['power', 'M18 739H1312L1280 719V616'], ['duct', 'M1277 155V101L1306 83H138V0']] };

export default function KitchenMove() {
  const [moved, setMoved] = useState({ sink: true, range: false });
  const id = `${moved.sink ? 'i' : 'w'}${moved.range ? 'i' : 'w'}`;
  const [shown, setShown] = useState([id]);
  const want = useRef(id);
  const cache = useRef({});
  const load = (key) => {
    if (!cache.current[key]) cache.current[key] = Object.assign(new window.Image(), pic(key));
    return cache.current[key].decode().catch(() => {});
  };
  const set = (part, v) => {
    const next = { ...moved, [part]: v };
    const key = `${next.sink ? 'i' : 'w'}${next.range ? 'i' : 'w'}`;
    setMoved(next);
    want.current = key;
    load(key).then(() => { if (want.current === key) setShown((s) => (s.at(-1) === key ? s : [s.at(-1), key])); });
  };
  // Once the visitor has tried one switch, have the other pictures ready
  useEffect(() => { if (shown.length > 1) ['ww', 'iw', 'wi', 'ii'].forEach(load); }, [shown]);
  const top = shown.at(-1);
  return (
    <>
      <InView className="kx-cut" amount={0.35} aria-hidden="true">
        <div>
          {shown.map((k, i) => <RawImg key={k} {...pic(k)} alt="A kitchen cut open to show the water, drain, power and vent lines" loading="lazy" decoding="async" className={i ? 'al-next' : undefined} />)}
          <svg key={top} viewBox="0 0 1600 900" fill="none">{[...SINK[top[0]], ...RANGE[top[1]]].map(([c, d]) => <path key={c} className={`kx-${c}`} d={d} pathLength="100" />)}</svg>
        </div>
      </InView>
      <ul className="kx-key">{M.lines.map(([k, t]) => <li key={k} className={`kx-key-${k}`}>{t}</li>)}</ul>
      <div className="kx-switches">
        {M.parts.map((p) => (
          <fieldset className="lot-set" key={p.id}>
            <legend>{p.name}</legend>
            <div>
              {M.spots.map((name, i) => (
                <label key={name}>
                  <input type="radio" name={`kt-${p.id}`} className="sr-only" checked={moved[p.id] === Boolean(i)} onChange={() => set(p.id, Boolean(i))} />
                  <span>{name}</span>
                </label>
              ))}
            </div>
            <p aria-live="polite">{moved[p.id] ? p.move : p.keep}</p>
          </fieldset>
        ))}
        <p className="kx-result" aria-live="polite">{moved.sink || moved.range ? M.result.move : M.result.keep}</p>
      </div>
    </>
  );
}
