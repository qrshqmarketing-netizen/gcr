import Image from 'next/image';
import { ESTIMATE, SERVICES } from '@/data/site';
import { ArrowUpRight } from './icons';

export default function Services() {
  return (
    <section className="project-choice" id="services" aria-labelledby="project-title">
      <div className="container">
        <p className="eyebrow">{SERVICES.badge}</p>
        <h2 className="h2" id="project-title">{SERVICES.title}</h2>
        <div className="project-options">
          {SERVICES.items.map((s, i) => (
            <article key={s.href} data-reveal>
              <a className="project-detail" href={s.href}>
                <div className="project-photo">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 960px) 33vw, 100vw" quality={75} />
                  <span aria-hidden="true">0{i + 1}</span>
                </div>
                <h3>{s.title}<ArrowUpRight /></h3>
              </a>
              <p>{s.text}</p>
              <a className="project-estimate" href={ESTIMATE.href + '?service=' + encodeURIComponent(s.title) + '#contact'}>
                Get a free estimate<span className="sr-only"> for {s.title}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
