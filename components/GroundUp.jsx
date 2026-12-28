'use client';

import { useEffect, useRef, useState } from 'react';
import { PAVERS } from '@/data/pavers';
import PaverScene, { Pause } from './pavers/Scene';

// The ground under the paving, built up layer by layer with the slider, live in 3D (components/pavers/layers.js). It builds itself once when it
// comes into view; touching the slider or a layer stops that.
const L = PAVERS.layers; const LAST = L.items.length - 1;

export default function GroundUp() {
  const [n, setN] = useState(LAST);
  const [auto, setAuto] = useState(false); const [seen, setSeen] = useState(false); const [held, setHeld] = useState(false); const [moving, setMoving] = useState(false);
  const ref = useRef(null);
  useEffect(() => { const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 }); io.observe(ref.current); return () => io.disconnect(); }, []);
  const live = (m) => { setMoving(m); if (m) { setN(0); setAuto(true); } };
  useEffect(() => {
    if (!auto || !seen || held) return undefined;
    if (n === LAST) { setAuto(false); return undefined; }
    const t = setTimeout(() => setN(n + 1), n ? 2900 : 1400); return () => clearTimeout(t);
  }, [auto, seen, held, n]);
  const pick = (i) => { setN(i); setAuto(false); setHeld(false); };
  return (
    <div className="pv-up" ref={ref}>
      <PaverScene name="layers" pic={`layers-${n}`} state={n} held={held} onLive={live} className="pv3-cut">
        {moving ? <Pause held={held} what="the layers" onClick={() => setHeld(!held)} /> : null}
      </PaverScene>
      <div>
        <ol role="list">{L.items.map((l, i) => <li key={l.name} className={i === n ? 'on' : i < n ? 'done' : undefined}><button type="button" aria-pressed={i === n} onClick={() => pick(i)}><b>{l.name}</b><span>{l.text}</span></button></li>)}</ol>
        <label className="pt-range">
          <span className="sr-only">{L.label}</span>
          <input type="range" min="0" max={LAST} value={n} aria-valuetext={`${L.items[n].name}. ${L.items[n].text}`} onChange={(e) => pick(Number(e.target.value))} />
          <span className="pt-ends" aria-hidden="true"><span>{L.from}</span><span>{L.to}</span></span>
        </label>
        <p className="pt-note">{L.note}</p>
      </div>
    </div>
  );
}
