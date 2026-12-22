import Image from 'next/image';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { EXTERIOR } from '@/data/exterior';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import HousePainter from './HousePainter';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Exterior Painting page (owner, December 22 2026), laid out after roofreplacementca.com/roof-inspections/ with parts only a paint job
// needs: a house you paint, one board followed through the seven steps, what prep finds on painter's tape, two paint cans, three shines, a
// door hanger for paint day and who the work comes from. Words in data/exterior.js; styles in the "Exterior Painting page" block of
// app/globals.css.
const E = EXTERIOR;

// One length of siding at each step. The old paint has two bare patches and a crack; they are washed, circled, repaired, primed and painted.
const PEEL = 'M96 22L128 14L164 24L176 44L148 60L112 54L88 40ZM372 40L404 30L438 38L446 58L412 70L380 62Z';
const CRACK = 'M250 0L258 22L248 40L262 58L256 90';
const GRAIN = 'M0 20Q150 12 300 22T600 18M0 44Q160 52 320 42T600 48M0 70Q150 62 300 72T600 68';
function Board({ id }) {
  const old = id === 'visit' || id === 'wash' || id === 'check';
  const done = id === 'paint' || id === 'inspect';
  return (
    <svg viewBox="0 0 600 90" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <path fill={old ? (id === 'visit' ? '#a3aaa2' : '#b3c4bd') : id === 'repair' ? '#c3cfc9' : id === 'prime' ? '#efede7' : '#4b7470'} d="M0 0H600V90H0Z" />
      {old ? <><path fill="#b98d5e" stroke="#7e8a82" strokeWidth="2" d={PEEL} /><path stroke="#59615b" strokeWidth="3" d={CRACK} /></> : null}
      {id === 'visit' ? <path stroke="#6d6a5e" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" strokeDasharray="1 23" d="M20 78H580M36 64H300M470 20H590" /> : null}
      {id === 'wash' ? <path stroke="#fff" strokeOpacity=".8" strokeWidth="3" strokeLinecap="round" d="M30 8V34M58 20V60M210 10V40M300 26V70M336 8V30M486 14V52M520 30V74M566 8V38" /> : null}
      {id === 'check' ? <path stroke="#2a6fa3" strokeWidth="4" strokeLinecap="round" d="M80 40Q84 8 134 8Q186 10 184 40Q180 70 130 68Q78 66 82 34M364 52Q366 24 410 24Q454 26 454 52Q450 78 408 78Q362 76 366 46M236 46Q238 14 258 14Q276 18 274 48Q270 80 252 78Q234 74 238 40" /> : null}
      {id === 'repair' ? <><path fill="#d9b98c" d="M80 0H190V90H80ZM360 0H456V90H360Z" /><path stroke="#b98d5e" strokeWidth="2" d="M80 20Q140 14 190 22M80 46Q130 54 190 44M80 70Q140 64 190 72M360 18Q400 26 456 18M360 46Q410 40 456 48M360 72Q400 78 456 70" /><path stroke="#efede7" strokeWidth="9" d={CRACK} /></> : null}
      {id === 'prime' ? <path stroke="#fff" strokeWidth="5" d={GRAIN} /> : null}
      {done ? <path stroke="#5b8782" strokeWidth="3" d={GRAIN} /> : null}
      {id === 'inspect' ? <><path fill="#e6c26a" d="M262 10H338V80H262Z" /><path stroke="#2f2f2e" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" d="M282 46L296 60L320 30" /></> : null}
    </svg>
  );
}

function Neighbors() {
  return (
    <svg viewBox="0 0 560 210" fill="none" aria-hidden="true">
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} transform={`translate(${(i % 5) * 112 + 8} ${i < 5 ? 4 : 112})`} className={i < 7 ? 'ep-known' : 'ep-new'}><path d="M8 40L48 6L88 40V90H8Z" /><path className="ep-in" d="M39 90V58H57V90M18 52H30V66H18ZM66 52H78V66H66Z" /></g>
      ))}
    </svg>
  );
}

export default function ExteriorPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === E.back.review);
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <HousePainter />

      <section className="rm rm-what" aria-labelledby="ep-what">
        <div className="container ep-two">
          <div>
            <Head s={E.what} id="ep-what" left ghost="Fresh" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="ep-taped"><Image src={E.what.image} alt={E.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ep-steps">
        <div className="container">
          <Head s={E.steps} id="ep-steps" ghost="Prep" />
          <ol className="ep-boards" role="list">
            {E.steps.items.map((s, i) => <li key={s.id}><Board id={s.id} /><span aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
          </ol>
          <p className="pt-more"><a href={E.steps.link.href}>{E.steps.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="ep-found">
        <div className="container">
          <Head s={E.found} id="ep-found" light />
          <ul className="ep-tapes">
            {E.found.items.map((f) => <li key={f.find}><h3><span>{E.found.find}</span>{f.find}</h3><p><b>{E.found.fix}</b>{f.fix}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="ep-paints">
        <div className="container">
          <Head s={E.paints} id="ep-paints" ghost="Paint" />
          <ul className="ep-cans">
            {E.paints.cans.map((c) => (
              <li key={c.name}>
                <div className="ep-can"><h3>{c.name}</h3><span>{c.kind}</span></div>
                <div><p>{c.text}</p>{c.link ? <p className="pt-more"><a href={c.link.href}>{c.link.label}</a></p> : null}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ep-sheen">
        <div className="container">
          <Head s={E.sheen} id="ep-sheen" ghost="Shine" />
          <ul className="ep-sheens">
            {E.sheen.items.map((s) => <li key={s.id}><i className={`ep-${s.id}`} aria-hidden="true" /><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ul>
          <p className="pt-more"><a href={E.sheen.link.href}>{E.sheen.link.label}</a></p>
        </div>
      </section>

      <section className="rm" aria-labelledby="ep-ready">
        <div className="container ep-two">
          <div>
            <Head s={E.ready} id="ep-ready" left ghost="Ready" />
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
          <div className="ep-door">
            <div className="ep-hanger"><h3>{E.ready.sign}</h3><ul>{E.ready.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ep-back">
        <div className="container ep-two">
          <div className="ep-street"><Neighbors /></div>
          <div>
            <Head s={E.back} id="ep-back" left ghost="Again" />
            {review ? (
              <figure className="visit-review">
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.name}, Google review</figcaption>
              </figure>
            ) : null}
          </div>
        </div>
      </section>

      <Questions s={E.faq} path={page.path} />
      <NextServices s={E.next} />
      <AreaCards s={E.areas} plain />
    </PageShell>
  );
}
