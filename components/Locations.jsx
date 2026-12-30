'use client';

import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { useRef, useState } from 'react';
import { HOME, ROOFING } from '@/data/site';

// The service areas as the reference's location line: a dark band with the city names in large type, split by slashes, each a link to its
// page. With a mouse, a photo follows the pointer while it is over a name (transform only; no effect on touch screens or for reduced motion).
export default function Locations() {
  const [shown, setShown] = useState(-1);
  const floatRef = useRef(null);
  const items = HOME.areas.items;

  const onMove = (e) => {
    const el = floatRef.current;
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    el.style.transform = `translate3d(${e.clientX - r.left}px, ${e.clientY - r.top}px, 0) translate(-50%, -50%)`;
  };

  return (
    <section className="locations" aria-labelledby="locations-title" onMouseMove={onMove} onMouseLeave={() => setShown(-1)}>
      <div className="container">
        <p className="eyebrow light center" id="locations-title" data-reveal>
          {HOME.areas.label}
        </p>
        <ul className="locations-list" data-reveal>
          {items.map((a, i) => (
            <li key={a.name}>
              <Anchor href={a.href} onMouseEnter={() => setShown(i)} onFocus={() => setShown(-1)} className={shown === i ? 'on' : ''}>
                {a.name}
              </Anchor>
            </li>
          ))}
        </ul>
        <p className="locations-note" data-reveal>
          {ROOFING.areasText} {HOME.areas.note}.
        </p>
      </div>
      <div className="locations-float" ref={floatRef} aria-hidden="true">
        {items.map((a, i) => (
          <div key={a.name} className={'locations-photo' + (shown === i ? ' on' : '')}>
            <Image src={a.image} alt="" fill sizes="320px" quality={70} />
          </div>
        ))}
      </div>
    </section>
  );
}
