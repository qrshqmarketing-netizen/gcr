'use client';

import { RawImg } from '@/components/Img';
import { useState } from 'react';
import { BATHROOM } from '@/data/bathroom';
import InView from './InView';

// A bathroom that is easy to use, with five gold marks. Picking a feature moves the view in on it; picking it again steps back.
// The points are pixels on the 1600x900 picture (window.project in scripts/bathroom-remodeling/scenes.js).
const A = BATHROOM.access;
const AT = [[268, 281], [560, 650], [505, 440], [1432, 374], [1300, 791]];
const PIC = '/images/bathroom-remodeling/access';

export default function AccessTour() {
  const [on, setOn] = useState(null);
  const [x, y] = on === null ? [800, 450] : AT[on];
  const k = on === null ? 1 : 1.55;
  // Center the point, but never show past the picture's edge
  const move = (p, size) => Math.min(0, Math.max(100 - 100 * k, 50 - (p / size) * 100 * k));
  return (
    <>
      <InView className="bx-room" amount={0.4} aria-hidden="true">
        <div style={{ transform: `translate(${move(x, 1600)}%, ${move(y, 900)}%) scale(${k})` }}>
          <RawImg src={`${PIC}.webp`} srcSet={`${PIC}-s.webp 800w, ${PIC}.webp 1600w`} sizes="(min-width: 1400px) 1312px, 100vw" alt="Illustration of a bathroom planned for easier access" loading="lazy" decoding="async" />
          {AT.map(([a, b], i) => <span key={a} className={i === on ? 'on' : undefined} style={{ left: `${a / 16}%`, top: `${b / 9}%`, '--k': 1 / k, '--i': i }}>{i + 1}</span>)}
        </div>
      </InView>
      <ol className="bx-features" role="list">
        {A.items.map((a, i) => (
          <li key={a.title} className={i === on ? 'on' : undefined}>
            <h3><button type="button" aria-pressed={i === on} onClick={() => setOn(i === on ? null : i)}><span aria-hidden="true">{i + 1}</span>{a.title}</button></h3>
            <p>{a.text}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
