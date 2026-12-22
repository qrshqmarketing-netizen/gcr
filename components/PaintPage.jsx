import Image from 'next/image';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { PAINT } from '@/data/paint';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import SunWalls from './SunWalls';
import WallCheck from './WallCheck';

// The Lifetime Paint page (owner, December 22 2026), laid out after roofreplacementca.com/roof-inspections/ with parts only a heat-reflective
// wall coating needs: a house front that shows what you've noticed, thin paint beside the thick coating, the sun moving round the house, four
// checks from the ground, the two paints compared, paint chips, the steps as roller strokes and the quote sheet. Words in data/paint.js;
// styles in the "Lifetime Paint page" block of app/globals.css.
const P = PAINT;

// The sun on a wall cut open: rays soak into the thin coat and bounce off the thick one
function CoatDrawing({ thick }) {
  const face = thick ? 214 : 176; // where the coat's outer face sits
  const rays = [58, 118, 178];
  return (
    <svg viewBox="0 0 420 260" fill="none" aria-hidden="true">
      <path className="pw-room" d="M0 0H70V260H0Z" />
      <path className="pw-wall" d="M70 0H164V260H70Z" /><path className="pw-grain" d="M82 20h1M104 46h1M136 30h1M92 88h1M126 104h1M148 74h1M84 142h1M112 164h1M144 150h1M96 206h1M130 222h1M150 196h1M110 128h1M88 240h1" />
      <path className={thick ? 'pw-coat thick' : 'pw-coat'} d={`M164 0H${face}V260H164Z`} />
      <circle className="pw-sun" cx="386" cy="34" r="58" />
      {rays.map((y) => <path key={y} className="pw-ray" d={`M${face + 116} ${y - 22}L${face + 6} ${y + 20}`} />)}
      {rays.map((y) => (thick
        ? <path key={y} className="pw-back" d={`M${face + 6} ${y + 22}L${face + 92} ${y + 56}M${face + 80} ${y + 42}L${face + 92} ${y + 56}L${face + 74} ${y + 58}`} />
        : <path key={y} className="pw-in" d={`M162 ${y + 26}L92 ${y + 52}M108 ${y + 38}L92 ${y + 52}L112 ${y + 55}`} />))}
      {thick ? null : <path className="pw-back" d={`M${face + 6} 200L${face + 72} 226M${face + 60} 213L${face + 72} 226L${face + 54} 228`} />}
    </svg>
  );
}

const CHECK = {
  rub: <><path d="M20 14H140V106H20Z" /><path className="pt-hand" d="M66 92V52Q66 45 72 45Q78 45 78 52V40Q78 33 84 33Q90 33 90 40V38Q90 31 96 31Q102 31 102 38V46Q102 40 108 40Q114 40 114 47V82Q114 104 94 104Q80 104 72 92L58 76Q54 69 60 66Q64 64 66 68" /><path className="pt-dots" d="M36 34h1M46 46h1M34 58h1M48 70h1M38 84h1M52 30h1M126 58h1M130 76h1" /></>,
  compare: <><path className="pt-pale" d="M20 14H140V106H20Z" /><path className="pt-true" d="M56 24H88V96H56Z" /><path d="M20 14H140V106H20ZM56 24H88V96H56Z" /><path d="M92 20H126V100H92ZM98 32H120M98 44H120M98 56H120M98 68H120M98 80H120" /></>,
  press: <><path d="M14 74H96Q104 74 106 82Q108 74 118 74H146V104H14Z" /><path className="pt-hand" d="M94 20V58Q94 76 106 76Q118 76 118 58V20" /><path d="M99 62Q106 56 113 62M30 86H70M124 90H138" /></>,
  up: <><path d="M10 34H112L148 14M10 34V48H100V106" /><path className="pt-true" d="M100 56Q82 60 84 74L100 72ZM100 82Q88 84 88 94L100 92Z" /><path d="M100 56Q82 60 84 74L100 72M100 82Q88 84 88 94L100 92M40 100V72M30 82L40 72L50 82" /></>,
};

export default function PaintPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === P.colors.review);
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <WallCheck />

      <section className="rm rm-what" aria-labelledby="pt-what">
        <div className="container pt-what">
          <div>
            <Head s={P.what} id="pt-what" left ghost="Shield" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="pt-coats">
            {P.what.drawings.map((d) => <figure key={d.id}><CoatDrawing thick={d.id === 'thick'} /><figcaption><b>{d.title}</b>{d.text}</figcaption></figure>)}
            <p>{P.what.scale}</p>
          </div>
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
          <ul className="pt-checks">
            {P.checks.items.map((c) => <li key={c.id}><svg viewBox="0 0 160 120" fill="none" aria-hidden="true">{CHECK[c.id]}</svg><h3>{c.title}</h3><p>{c.text}</p></li>)}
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
          <ul className="pt-chips">
            {P.colors.chips.map((c) => (
              <li key={c.name}>
                <span className="pt-photo"><Image src={c.image} alt={c.alt} fill sizes="(min-width: 810px) 420px, 100vw" quality={75} /></span>
                <span className="pt-tones" aria-hidden="true">{c.tones.map((t) => <i key={t} style={{ background: t }} />)}</span>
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

      <section className="rm rm-cream" aria-labelledby="pt-steps">
        <div className="container">
          <Head s={P.steps} id="pt-steps" ghost="Steps" />
          <ol className="pt-strokes" role="list">
            {P.steps.items.map(([name, text], i) => <li key={name}><span aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="rm" aria-labelledby="pt-quote">
        <div className="container pt-quote">
          <div>
            <Head s={P.quote} id="pt-quote" left ghost="Price" />
            <h3>{P.quote.ask.title}</h3>
            <ul>{P.quote.ask.items.map((q) => <li key={q}>{q}</li>)}</ul>
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
          <div className="pt-sheet">
            <h3>{P.quote.sheet}</h3>
            <dl>
              {P.quote.lines.map((l) => <div key={l}><dt>{l}</dt><dd>{P.quote.listed}</dd></div>)}
              <div><dt>{P.quote.total}</dt><dd>{P.quote.when}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <Questions s={P.faq} path={page.path} />
      <NextServices s={P.next} />
      <AreaCards s={P.areas} plain />
    </PageShell>
  );
}
