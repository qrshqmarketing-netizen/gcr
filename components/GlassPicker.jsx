'use client';

import { useEffect, useRef, useState } from 'react';
import { WINDOWS } from '@/data/windows';
import InView from './InView';

// A window cut through and seen edge on: heat and noise come from the left, and the picked glass decides how much is left on the right. An
// idea, not ratings. The lines are pixels on the pictures (the panes of SCENES.glass at y = 1.1 and .6): work them out again if a picture
// changes. scripts/window-replacement/
const G = WINDOWS.glass;
const FACE = { single: [663, 684], double: [611, 737], triple: [569, 781], laminated: [640, 708] }; // the outer and inner face of the glass
const LEFT = { single: [0.95, 5], double: [0.42, 3], triple: [0.26, 1], laminated: [0.72, 1] }; // [heat, noise] that get through
const HEAT = 257;
const NOISE = 460;
const pic = (id) => ({ src: `/images/window-replacement/glass-${id}.webp`, srcSet: `/images/window-replacement/glass-${id}-s.webp 800w, /images/window-replacement/glass-${id}.webp 1440w`, sizes: '(min-width: 1200px) 800px, 140vw' });

export default function GlassPicker() {
  const [type, setType] = useState(G.types[1]);
  const [shown, setShown] = useState([G.types[1].id]); // the glass on top is the last one
  const want = useRef(type.id);
  useEffect(() => {
    want.current = type.id;
    Object.assign(new window.Image(), pic(type.id)).decode().catch(() => {}).then(() => {
      if (want.current === type.id) setShown((s) => (s.at(-1) === type.id ? s : [s.at(-1), type.id]));
    });
  }, [type.id]);
  const id = shown.at(-1);
  const [a, b] = FACE[id];
  const [heat, noise] = LEFT[id];
  return (
    <div className="ww-glass">
      <InView className="ww-cut" amount={0.4} aria-hidden="true">
        <div>
          {shown.map((k, i) => <img key={k} {...pic(k)} alt="" loading="lazy" decoding="async" className={i ? 'al-next' : undefined} />)}
          <svg viewBox="0 0 1440 810" fill="none" key={id}>
            <path className="ww-heat" d={`M150 ${HEAT}H${a}`} /><path className="ww-heat go" d={`M150 ${HEAT}H${a}`} pathLength="100" />
            {id === 'double' || id === 'triple' ? <path className="ww-heat" style={{ opacity: 0.35 }} d={`M${a} ${HEAT}H${b}`} /> : null}
            <circle className="ww-spot" cx={a} cy={HEAT} r="26" />
            <g style={{ opacity: heat }}><path className="ww-heat" strokeWidth={3 + heat * 9} d={`M${b} ${HEAT}H1215`} /><path className="ww-heat go late" d={`M${b} ${HEAT}H1215`} pathLength="100" /></g>
            {Array.from({ length: 7 }, (_, i) => <path key={i} className="ww-wave" style={{ '--i': i }} d={`M${190 + i * 56} ${NOISE - 26 - i * 5}Q${214 + i * 56} ${NOISE} ${190 + i * 56} ${NOISE + 26 + i * 5}`} />)}
            {Array.from({ length: noise }, (_, i) => <path key={i} className="ww-wave in" style={{ '--i': i + 7, '--s': noise > 3 ? 0.9 : noise > 1 ? 0.5 : 0.32 }} d={`M${b + 60 + i * 62} ${NOISE - 34 + i * 3}Q${b + 86 + i * 62} ${NOISE} ${b + 60 + i * 62} ${NOISE + 34 - i * 3}`} />)}
            {id === 'double' ? [[650, 150], [690, 205], [664, 300], [700, 352], [646, 398], [682, 120], [672, 420]].map(([x, y], i) => <circle key={y} className="ww-argon" style={{ '--i': i }} cx={x} cy={y} r="5" />) : null}
          </svg>
          <b className="ww-out">{G.outside}</b><b className="ww-in">{G.inside}</b><span className="ww-l1">{G.heat}</span><span className="ww-l2">{G.sound}</span>
        </div>
      </InView>
      <fieldset className="lot-set">
        <legend>{G.label}</legend>
        <div>
          {G.types.map((o) => <label key={o.id}><input type="radio" name="wr-glass" className="sr-only" checked={type.id === o.id} onChange={() => setType(o)} /><span>{o.name}</span></label>)}
        </div>
        <p aria-live="polite">{type.text}</p>
        <a href={G.link.href}>{G.link.label}</a>
      </fieldset>
    </div>
  );
}
