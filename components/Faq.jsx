'use client';

import { useState } from 'react';
import { FAQS } from '@/data/site';
import ArrowButton from './ArrowButton';
import { Plus } from './icons';

// FAQs: the heading, a line and a button at the left; the questions as cards at the right. One answer is open at a time (the plus turns into
// a cross). Every answer is in the HTML, folded shut, so the FAQ structured data (app/page.js) matches what the page shows.
export default function Faq() {
  const [active, setActive] = useState(0);
  return (
    <section className="faq" id="faqs">
      <div className="container faq-grid">
        <div className="faq-head">
          <p className="eyebrow" data-reveal>{FAQS.badge}</p>
          <h2 className="h2" data-split>{FAQS.title}</h2>
          <p className="lead" data-reveal>{FAQS.text}</p>
          <ArrowButton href={FAQS.cta.href} tone="dark">
            {FAQS.cta.label}
          </ArrowButton>
        </div>
        <div className="faq-list" data-reveal data-reveal-delay="0.1">
          {FAQS.items.map((item, i) => {
            const open = i === active;
            return (
              <div className={'faq-item' + (open ? ' open' : '')} key={item.q}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`faq-${i}`} onClick={() => setActive(open ? -1 : i)}>
                    <span>{item.q}</span>
                    <Plus />
                  </button>
                </h3>
                <div className="accordion-panel" id={`faq-${i}`} role="region" aria-label={item.q}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
