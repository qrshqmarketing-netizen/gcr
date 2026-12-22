import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { ADU } from '@/data/adu';
import AduFinder from './AduFinder';
import ArrowButton from './ArrowButton';
import GarageDoor from './GarageDoor';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The ADU & garage conversions page (owner, December 22 2026), laid out after roofreplacementca.com/roofing-repair/ with parts only an ADU
// needs: a finder for the four kinds, a garage door that lifts, the utility lines under the yard, a plan with two front doors and the steps
// as plan sheets. Words in data/adu.js; styles in the "ADU page" block of app/globals.css.
const A = ADU;

const Mark = ({ x, y, n }) => <g className="b-mark"><circle cx={x} cy={y} r="19" /><text x={x} y={y + 7}>{n}</text></g>;

// Your house, the ADU and the ground between them
function LinesDrawing() {
  return (
    <svg viewBox="0 0 700 400" fill="none" aria-hidden="true">
      <path className="b-house" d="M50 110V240H300V110M28 116L175 28L322 116M90 150H140V190H90ZM190 240V160H232V240M28 116H322" />
      <path className="b-new" d="M470 146V240H650V146M452 150L560 96L668 150ZM500 240V174H534V240M566 176H622V212H566Z" />
      <path className="b-ground" d="M0 240H700" />
      <rect className="b-panel" x="258" y="158" width="28" height="42" />
      <path className="u-power" d="M272 200V270H596V240" />
      <path className="u-water" d="M0 312H430M120 312V240M430 312H620V240" />
      <path className="u-sewer" d="M0 372H440M156 372V240M440 372H644V240" />
      <Mark x={420} y={270} n={1} /><Mark x={340} y={312} n={2} /><Mark x={260} y={372} n={3} />
    </svg>
  );
}

// Seen from above: two homes, two paths, windows that look away from each other
function PrivacyDrawing() {
  return (
    <svg viewBox="0 0 480 430" fill="none" aria-hidden="true">
      <rect className="p-lot" x="10" y="10" width="460" height="360" />
      <path className="p-yard" d="M24 24H214V136H24Z" /><path className="p-yard p-yard-2" d="M394 24H456V136H394ZM234 140H376V166H234Z" />
      <path className="p-path" d="M130 326V400" />
      <path className="p-path p-path-2" d="M430 400V176H350V130" />
      <rect className="p-house" x="40" y="176" width="300" height="150" />
      <rect className="p-adu" x="234" y="24" width="142" height="104" />
      <path className="p-window" d="M60 176H110M40 220V280M200 326H270M376 48V96M264 24H330" />
      <path className="p-door" d="M112 326H148M334 128H366" />
      <text x="190" y="256">Your house</text><text x="305" y="82" className="p-gold">ADU</text>
      <text x="119" y="86" className="p-small">Your yard</text>
      <text x="240" y="420" className="p-small">Street</text>
    </svg>
  );
}

export default function AduPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <AduFinder />

      <section className="rm rm-what" aria-labelledby="adu-what">
        <div className="container welcome">
          <div>
            <Head s={A.what} id="adu-what" left ghost="ADU" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><Image src={A.what.image} alt={A.what.alt} fill sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="adu-garage">
        <div className="container">
          <Head s={A.garage} id="adu-garage" ghost="Garage" />
          <div className="garage-grid">
            <GarageDoor />
            <div>
              <dl className="garage-checks">{A.garage.items.map((c) => <div key={c.title}><dt>{c.title}</dt><dd>{c.text}</dd></div>)}</dl>
              <p className="garage-note">{A.garage.note}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="adu-versus">
        <div className="container">
          <Head s={A.versus} id="adu-versus" ghost="Compare" />
          <table className="adu-vs" role="table">
            <thead role="rowgroup"><tr role="row"><td role="cell" />{A.versus.options.map((o) => <th key={o} scope="col" role="columnheader">{o}</th>)}</tr></thead>
            <tbody role="rowgroup">
              {A.versus.rows.map(([name, a, b]) => <tr key={name} role="row"><th scope="row" role="rowheader">{name}</th><td role="cell">{a}</td><td role="cell">{b}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="adu-lines">
        <div className="container">
          <Head s={A.lines} id="adu-lines" light />
          <div className="build">
            <div className="build-art"><LinesDrawing /></div>
            <ol role="list">
              {A.lines.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="adu-privacy">
        <div className="container privacy">
          <PrivacyDrawing />
          <div>
            <Head s={A.privacy} id="adu-privacy" left ghost="Privacy" />
            <ul>{A.privacy.items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="adu-plans">
        <div className="container">
          <Head s={A.plans} id="adu-plans" ghost="Plans" />
          <ol className="sheets" role="list">
            {A.plans.sheets.map((s, i) => <li key={s.title}><div><h3>{s.title}</h3><p>{s.text}</p></div><p className="sheet-no">Sheet <b>{i + 1}</b> of {A.plans.sheets.length}</p></li>)}
          </ol>
          <aside className="offer-strip" aria-label="Free estimate">
            <div><h3>{A.strip.title}</h3><p>{A.strip.text}</p></div>
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </aside>
        </div>
      </section>

      <Questions s={A.faq} path={page.path} />
      <NextServices s={A.next} />
      <AreaCards s={A.areas} plain />
    </PageShell>
  );
}
