import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { RETROFIT } from '@/data/retrofit';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import HouseCheck from './HouseCheck';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import ShakeTest from './ShakeTest';
import { PageHero, PageShell } from './SubPage';

// The Earthquake Retrofitting page (owner, December 22 2026), with parts only this job needs: a cut through the house, the crawl space photo
// with its parts pinned, a slider that moves the ground, a seismograph strip, the bolt going in, what a flashlight shows, retrofit or repair,
// and a folder of paperwork. Words in data/retrofit.js; styles in the "Earthquake Retrofitting page" block of app/globals.css.
const R = RETROFIT;

// The seismograph line: small wiggles with a few bumps on the left half, one long burst on the right (fixed numbers, the same every build)
const TRACE = Array.from({ length: 241 }, (_, i) => {
  const bump = (at, wide, high) => high * Math.exp(-(((i - at) / wide) ** 2));
  const size = 2 + bump(24, 5, 11) + bump(58, 6, 15) + bump(96, 5, 10) + bump(172, 11, 74) + bump(196, 16, 34);
  return `${i ? 'L' : 'M'}${i * 5} ${(90 + (i % 2 ? 1 : -1) * size * (0.72 + 0.28 * Math.sin(i * 1.7))).toFixed(1)}`;
}).join('');

// The same corner of the house in each step: wood on concrete, then bolted, then the crack filled and a post beside it
function Corner({ step }) {
  return (
    <svg viewBox="0 0 320 240" fill="none" aria-hidden="true">
      <path fill="#d3d2cc" d="M40 122H220V240H40Z" /><path fill="#c99d62" d="M30 92H230V122H30ZM60 0H86V92H60ZM174 0H200V92H174Z" /><path stroke="#a87f48" strokeWidth="2" d="M40 102H140M96 112H220" />
      <path stroke={step === 2 ? '#fff' : '#6d6b66'} strokeWidth={step === 2 ? 9 : 4} strokeLinejoin="round" d="M128 240L138 208L122 188L134 158" />
      {step === 0 ? <><circle cx="130" cy="180" r="40" stroke="#8a680d" strokeWidth="6" /><path stroke="#8a680d" strokeWidth="10" strokeLinecap="round" d="M160 208L190 236" /></> : null}
      {step > 0 ? [112, 214].map((x) => <g key={x}><path stroke="#3c5164" strokeWidth="7" d={`M${x} 74V196`} /><path fill="#3c5164" d={`M${x - 17} 84H${x + 17}V92H${x - 17}ZM${x - 10} 70H${x + 10}V84H${x - 10}ZM${x - 9} 190H${x + 9}V198H${x - 9}Z`} /></g>) : null}
      {step === 2 ? <><path fill="#dcb47a" d="M260 0H288V196H260Z" /><path fill="#d3d2cc" d="M250 196H298L308 240H240Z" /><path fill="#3c5164" d="M254 178H294V200H254Z" /></> : null}
    </svg>
  );
}

export default function RetrofitPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <HouseCheck />

      <section className="rm rm-what" aria-labelledby="eq-what">
        <div className="container ep-two">
          <div>
            <Head s={R.what} id="eq-what" left ghost="Hold" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div>
            <div className="eq-photo">
              <Image src={R.what.image} alt={R.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} />
              {R.what.pins.map((p, i) => <b key={p.name} aria-hidden="true" style={{ left: `${p.x}%`, top: `${p.y}%` }}>{i + 1}</b>)}
            </div>
            <ol className="eq-pins">{R.what.pins.map((p) => <li key={p.name}><b>{p.name}</b>{p.text}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="eq-shake">
        <div className="container">
          <Head s={R.shake} id="eq-shake" light />
          <ShakeTest />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="eq-quakes">
        <div className="container">
          <Head s={R.quakes} id="eq-quakes" ghost="Tremor" />
          <div className="eq-paper">
            <svg viewBox="0 0 1200 180" fill="none" preserveAspectRatio="none" aria-hidden="true"><path d={TRACE} vectorEffect="non-scaling-stroke" /></svg>
            <ul>{R.quakes.items.map((q) => <li key={q.title}><h3>{q.title}</h3><p>{q.text}</p></li>)}</ul>
          </div>
          <p className="pt-more"><a href={R.quakes.link.href}>{R.quakes.link.label}</a></p>
        </div>
      </section>

      <section className="rm" aria-labelledby="eq-steps">
        <div className="container">
          <Head s={R.steps} id="eq-steps" ghost="Bolted" />
          <ol className="eq-steps" role="list">
            {R.steps.items.map((s, i) => <li key={s.title}><Corner step={i} /><h3><span aria-hidden="true">{i + 1}</span>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="rm rm-wall eq-dark" aria-labelledby="eq-look">
        <div className="container">
          <Head s={R.look} id="eq-look" light />
          <ul className="eq-look">{R.look.items.map((l) => <li key={l.title}><h3>{l.title}</h3><p>{l.text}</p></li>)}</ul>
          <p className="eq-end">{R.look.end}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="eq-which">
        <div className="container">
          <Head s={R.which} id="eq-which" ghost="Which" />
          <div className="eq-which">
            {R.which.items.map((w) => (
              <div key={w.title}>
                <h3>{w.title}</h3>
                <p>{w.say}</p>
                <ul>{w.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {w.link ? <a href={w.link.href}>{w.link.label}</a> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="eq-paper">
        <div className="container">
          <Head s={R.paper} id="eq-paper" ghost="Paper" />
          <ul className="eq-folders">{R.paper.items.map((p) => <li key={p.tab}><span aria-hidden="true">{p.tab}</span><div><h3>{p.title}</h3><p>{p.text}</p></div></li>)}</ul>
          <div className="cta-row eq-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
        </div>
      </section>

      <Questions s={R.faq} path={page.path} />
      <NextServices s={R.next} />
      <AreaCards s={R.areas} plain />
    </PageShell>
  );
}
