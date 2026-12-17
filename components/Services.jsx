'use client';

import Image from 'next/image';
import { useState } from 'react';
import { SERVICES } from '@/data/site';
import { ArrowUpRight, Plus, ServiceIcon } from './icons';

// Services: a photo at the left and the list at the right. One service is open at a time; opening one cross-fades the photo to its own.
// Every description is in the HTML (the closed ones are only folded shut), and on phones each open service shows its photo inline.
export default function Services() {
  const [active, setActive] = useState(0);
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{SERVICES.badge}</p>
          <h2 className="h2" data-split>{SERVICES.title}</h2>
          <p className="lead" data-reveal>{SERVICES.text}</p>
        </div>
        <div className="services-grid">
          <div className="services-media img-reveal-box" data-reveal aria-hidden="true">
            {SERVICES.items.map((s, i) => (
              <Image key={s.title} className={i === Math.max(0, active) ? 'on' : ''} src={s.image} alt="" fill sizes="(min-width: 810px) 70vw, 100vw" quality={75} />
            ))}
          </div>
          <div className="accordion" data-reveal data-reveal-delay="0.1">
            {SERVICES.items.map((s, i) => {
              const open = i === active;
              return (
                <div className={'accordion-item' + (open ? ' open' : '')} key={s.title}>
                  <h3>
                    <button type="button" aria-expanded={open} aria-controls={`service-${i}`} onClick={() => setActive(open ? -1 : i)}>
                      <ServiceIcon name={s.icon} />
                      <span>{s.title}</span>
                      <Plus />
                    </button>
                  </h3>
                  <div className="accordion-panel" id={`service-${i}`} role="region" aria-label={s.title}>
                    <div>
                      <p>{s.text}</p>
                      <a className="service-link" href={s.href} tabIndex={open ? 0 : -1}>
                        Explore {s.title.toLowerCase()} <ArrowUpRight />
                      </a>
                      <div className="accordion-photo">
                        <Image src={s.image} alt={s.alt} fill sizes="100vw" quality={70} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <p className="services-more">{SERVICES.more}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
