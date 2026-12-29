import Image from 'next/image';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { EXTERIOR } from '@/data/exterior';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import BoardStory from './BoardStory';
import HousePainter from './HousePainter';
import InView from './InView';
import PrepReveal from './PrepReveal';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SheenStudio from './SheenStudio';
import { PageHero, PageShell } from './SubPage';

// The Exterior Painting page (owner, December 22 2026), laid out after roofreplacementca.com/roof-inspections/ with parts only a paint job
// needs: a photo of a home you repaint, one board followed through the seven steps, what prep finds before and after, two paint cans, three
// shines, a door hanger for paint day and who the work comes from. Realistic pictures and slow motion since December 23 2026 (owner: "high
// end luxurious quality for high end projects"). Words in data/exterior.js; styles in the "Exterior Painting page" block of
// app/globals.css.
const E = EXTERIOR;

// Ten homes on a street at dusk, drawn in fine lines: the lights come on in seven of them (the "about 70%" line)
const HOMES = [
  ['M6 96V44L44 14L82 44V96', 'M34 96V66H54V96', ['M14 54h12v14h-12z', 'M62 54h12v14h-12z', 'M38 32h12v12h-12z']],
  ['M4 96V30H50V96M50 96V50H92V96M0 30H54M50 50H96', 'M60 96V62H84V96', ['M12 40h30v14h-30z', 'M12 66h12v18h-12z', 'M30 66h12v18h-12z']],
  ['M6 96V56L36 32L66 56V96M66 96V62H92V96M28 38V22H36V32', 'M72 96V72H88V96', ['M16 62h14v18h-14z', 'M40 62h14v18h-14z', 'M31 44h10v9h-10z']],
  ['M8 96V22L88 40V96M4 21L92 41', 'M18 96V62H34V96', ['M18 34h22v16h-22z', 'M50 42h28v14h-28z', 'M46 66h32v18h-32z']],
  ['M4 96V48L26 26L48 48V96M48 96V40L70 18L92 40V96', 'M18 96V70H34V96', ['M20 46h12v12h-12z', 'M58 46h24v14h-24z', 'M58 68h24v18h-24z']],
];
function Street() {
  return (
    <InView className="lx-street" amount={0.4} aria-hidden="true">
      <svg viewBox="0 0 640 330" fill="none">
        <defs><filter id="lx-glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="7" /></filter></defs>
        {Array.from({ length: 10 }, (_, i) => {
          const [wall, door, panes] = HOMES[i < 5 ? i : (i + 2) % 5];
          return (
            <g key={i} transform={`translate(${(i % 5) * 122 + 26} ${i < 5 ? 34 : 186})`} className={i < 7 ? 'lx-known' : ''} style={{ '--i': [2, 5, 0, 4, 1, 6, 3][i] }}>
              {i < 7 ? <path className="lx-halo" filter="url(#lx-glow)" d={panes.join('')} /> : null}
              <path className="lx-pane" d={panes.join('')} /><path className="lx-wall" d={wall + door} />
            </g>
          );
        })}
        <path className="lx-road" d="M0 130.5H640M0 282.5H640" />
      </svg>
    </InView>
  );
}

export default function ExteriorPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === E.back.review);
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <HousePainter />

      <section className="rm rm-what" aria-labelledby="ep-what">
        <div className="container ep-two">
          <div>
            <Head s={E.what} id="ep-what" left ghost="Fresh" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="lx-framed" data-image-reveal><Image src={E.what.image} alt={E.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ep-steps">
        <div className="container">
          <Head s={E.steps} id="ep-steps" ghost="Prep" />
          <BoardStory />
          <p className="pt-more"><a href={E.steps.link.href}>{E.steps.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="ep-found">
        <div className="container">
          <Head s={E.found} id="ep-found" light />
          <ul className="lx-fixes">
            {E.found.items.map((f) => (
              <li key={f.find}>
                <PrepReveal id={f.id} label={`${E.found.drag}: ${f.find}`} before={E.found.before} after={E.found.after} />
                <h3><span>{E.found.find}</span>{f.find}</h3><p><b>{E.found.fix}</b>{f.fix}</p>
              </li>
            ))}
          </ul>
          <p className="lx-note">{E.found.note}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="ep-paints">
        <div className="container">
          <Head s={E.paints} id="ep-paints" ghost="Paint" />
          <ul className="lx-cans">
            {E.paints.cans.map((c) => (
              <InView as="li" key={c.name}>
                <div className={`lx-can ${c.id}`}><img src={`/images/exterior-painting/can-${c.id}.webp`} width="720" height="900" alt="" loading="lazy" decoding="async" /><div><h3>{c.name}</h3><span>{c.kind}</span></div></div>
                <div><p>{c.text}</p>{c.link ? <p className="pt-more"><a href={c.link.href}>{c.link.label}</a></p> : null}</div>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ep-sheen">
        <div className="container">
          <Head s={E.sheen} id="ep-sheen" ghost="Shine" />
          <SheenStudio />
          <p className="pt-more"><a href={E.sheen.link.href}>{E.sheen.link.label}</a></p>
        </div>
      </section>

      <section className="rm" aria-labelledby="ep-ready">
        <div className="container ep-two">
          <div>
            <Head s={E.ready} id="ep-ready" left ghost="Ready" />
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
          <InView className="lx-door" amount={0.45}>
            <div className="lx-hang">
              <div className="lx-card">
                <h3>{E.ready.sign}</h3>
                <ul>{E.ready.items.map((t, i) => <li key={t} style={{ '--i': i }}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="10.5" /><path d="M7 12.4L10.6 16L17 8.6" /></svg>{t}</li>)}</ul>
              </div>
            </div>
            <img className="lx-knob" src="/images/exterior-painting/knob.webp" width="320" height="320" alt="" loading="lazy" decoding="async" />
          </InView>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ep-back">
        <div className="container ep-two">
          <Street />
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

      <ServiceGallery path={page.path} />
      <Questions s={E.faq} path={page.path} />
      <NextServices s={E.next} path={page.path} />
      <AreaCards path={page.path} s={E.areas} plain />
    </PageShell>
  );
}
