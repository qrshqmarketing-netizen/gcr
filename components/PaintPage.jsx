import { ESTIMATE, REVIEWS } from '@/data/site';
import { PAINT } from '@/data/paint';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import InView from './InView';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import SunWalls from './SunWalls';
import ToneTimes from './ToneTimes';
import WallCheck from './WallCheck';
import WallStory from './WallStory';

// The Lifetime Paint page (owner, December 22 2026), laid out after roofreplacementca.com/roof-inspections/ with parts only a heat-reflective
// wall coating needs: a house front that shows what you've noticed, thin paint beside the thick coating, the sun going over a model, four
// checks from the ground, the two paints compared, three color studies, one house through the six steps and the quote sheet. The pictures are
// rendered (owner, December 23 2026: "high end luxurious quality"; see scripts/lifetime-paint/). Words in data/paint.js; styles in the
// "Lifetime Paint page" block of app/globals.css.
const P = PAINT;
const PICS = '/images/lifetime-paint/';

// The wall cut open in the sun. Light lands on the outer coat: the thin one lets it soak in, the thick one sends it back. The rays are pixels
// on the picture (the coat's face at x = 1.0 in SCENES.coat), so work them out again if it changes.
const HITS = { thin: [[794, 262], [791, 370], [788, 475]], thick: [[818, 265], [814, 375], [811, 482]] };
function CoatCut({ id }) {
  const thick = id === 'thick';
  return (
    <InView className={`pw-coat pw-${id}`} amount={0.45} aria-hidden="true">
      <img src={`${PICS}coat-${id}.webp`} srcSet={`${PICS}coat-${id}-s.webp 720w, ${PICS}coat-${id}.webp 1200w`} sizes="(min-width: 1200px) 610px, 100vw" alt="" loading="lazy" decoding="async" />
      <svg viewBox="0 0 1200 900" fill="none">
        {thick ? null : <defs><radialGradient id="pw-ember"><stop stopColor="#ff7a2e" stopOpacity=".85" /><stop offset=".45" stopColor="#f0531c" stopOpacity=".42" /><stop offset="1" stopColor="#e8400f" stopOpacity="0" /></radialGradient></defs>}
        {thick ? null : <ellipse className="pw-ember" cx="768" cy="376" rx="112" ry="236" fill="url(#pw-ember)" />}
        {HITS[id].map(([x, y], i) => (
          <g key={y} style={{ '--i': i }}>
            <path className="pw-ray" d={`M${x + 330} ${y - 210}L${x} ${y}`} pathLength="100" />
            <path className={thick ? 'pw-back' : 'pw-back faint'} d={`M${x} ${y}L${x + (thick ? 318 : 120)} ${y + (thick ? 142 : 54)}`} pathLength="100" />
            <circle className="pw-hit" cx={x} cy={y} r="11" />
          </g>
        ))}
      </svg>
    </InView>
  );
}

export default function PaintPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === P.colors.review);
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <WallCheck />

      <section className="rm rm-what" aria-labelledby="pt-what">
        <div className="container">
          <div className="pw-what">
            <Head s={P.what} id="pt-what" left ghost="Shield" />
            <div>{page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}</div>
          </div>
          <div className="pw-coats">
            {P.what.drawings.map((d) => <figure key={d.id}><CoatCut id={d.id} /><figcaption><b>{d.title}</b>{d.text}</figcaption></figure>)}
          </div>
          <p className="pw-scale">{P.what.scale}</p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="pt-sun">
        <div className="container">
          <Head s={P.sun} id="pt-sun" light />
          <SunWalls />
        </div>
      </section>

      <section className="rm" aria-labelledby="pt-checks">
        <div className="container">
          <Head s={P.checks} id="pt-checks" ghost="Look" />
          <ul className="pw-checks">
            {P.checks.items.map((c) => <li key={c.id}><InView amount={0.4}><img src={`${PICS}check-${c.id}.webp`} alt="" loading="lazy" decoding="async" /></InView><h3>{c.title}</h3><p>{c.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pt-versus">
        <div className="container">
          <Head s={P.versus} id="pt-versus" ghost="Compare" />
          <table className="adu-vs" role="table">
            <thead role="rowgroup"><tr role="row"><td role="cell" />{P.versus.options.map((o) => <th key={o} scope="col" role="columnheader">{o}</th>)}</tr></thead>
            <tbody role="rowgroup">
              {P.versus.rows.map(([name, a, b]) => <tr key={name} role="row"><th scope="row" role="rowheader">{name}</th><td role="cell">{a}</td><td role="cell">{b}</td></tr>)}
            </tbody>
          </table>
          <p className="pt-more"><a href={P.versus.link.href}>{P.versus.link.label}</a></p>
        </div>
      </section>

      <section className="rm" aria-labelledby="pt-colors">
        <div className="container">
          <Head s={P.colors} id="pt-colors" ghost="Color" />
          <ul className="pw-colors">
            {P.colors.chips.map((c) => (
              <li key={c.name}>
                {c.id === 'tone' ? <ToneTimes times={P.colors.times} label={P.colors.timesLabel} /> : <InView amount={0.4}><img src={`${PICS}tone-${c.id}.webp`} alt="" loading="lazy" decoding="async" /></InView>}
                <h3>{c.name}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="pt-more"><a href={P.colors.link.href}>{P.colors.link.label}</a></p>
          {review ? (
            <figure className="visit-review pt-review">
              <blockquote>“{review.text}”</blockquote>
              <figcaption>{review.name}, Google review</figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="pt-steps">
        <div className="container">
          <Head s={P.steps} id="pt-steps" light />
          <WallStory src={`${PICS}step`} steps={P.steps.items.map(([title, text]) => ({ title, text }))} play={P.steps.play} pause={P.steps.pause} />
          <p className="al-note">{P.steps.note}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="pt-quote">
        <div className="container pw-quote">
          <div>
            <Head s={P.quote} id="pt-quote" left ghost="Price" />
            <h3>{P.quote.ask.title}</h3>
            <ul>{P.quote.ask.items.map((q) => <li key={q}>{q}</li>)}</ul>
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
          <InView className="pw-sheet" amount={0.4}><div>
            <h3>{P.quote.sheet}</h3>
            <dl>
              {P.quote.lines.map((l) => <div key={l}><dt>{l}</dt><dd>{P.quote.listed}</dd></div>)}
              <div><dt>{P.quote.total}</dt><dd>{P.quote.when}</dd></div>
            </dl>
          </div></InView>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={P.faq} path={page.path} />
      <NextServices s={P.next} path={page.path} />
      <AreaCards path={page.path} s={P.areas} plain />
    </PageShell>
  );
}
