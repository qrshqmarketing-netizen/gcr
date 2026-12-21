'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ESTIMATE, SERVICES } from '@/data/site';
import { ArrowUpRight } from './icons';
import Accent from './Accent';

export default function Services({ icons = [] }) {
  const [active, setActive] = useState(0);
  const service = SERVICES.items[active];
  return (
    <section className="project-choice" id="services" aria-labelledby="project-title">
      <div className="container project-gallery">
        <div className="project-intro">
          <p className="eyebrow">{SERVICES.badge}</p>
          <h2 className="h2" id="project-title" data-ghost="Services"><Accent text={SERVICES.title} accent={SERVICES.accent} /></h2>
          <div className="project-picker" role="group" aria-label="Choose a remodeling service">
            {SERVICES.items.map((item, index) => (
              <button key={item.href} type="button" aria-pressed={active === index}
                aria-controls="project-info" onClick={() => setActive(index)}>
                <span className="picker-label">
                  {icons[index] ? <span className="picker-icon">{icons[index]}</span> : null}
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="project-view">
          {SERVICES.items.map((item, index) => (
            <Image key={item.href} src={item.image} alt={active === index ? item.alt : ''}
              aria-hidden={active !== index} fill sizes="(min-width: 960px) 65vw, 100vw" quality={80} />
          ))}
          {/* A frosted tab bar on the photo (after buildcover.com's room switcher); the same choice as the list at the left */}
          <div className="project-tabs" role="group" aria-label="Show a service photo">
            {SERVICES.items.map((item, index) => (
              <button key={item.href} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <div id="project-info" aria-live="polite" aria-atomic="true">
          <h3><a href={service.href}>{service.title} <ArrowUpRight /></a></h3>
          <p>{service.text}</p>
          <a className="project-estimate" href={ESTIMATE.href + '?service=' + encodeURIComponent(service.title) + '#contact'}>
            Get a free estimate<span className="sr-only"> for {service.title}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
