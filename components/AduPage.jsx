import { RawImg } from '@/components/Img';
import Image from '@/components/Img';
import { ESTIMATE } from '@/data/site';
import { ADU } from '@/data/adu';
import AduFinder from './AduFinder';
import ArrowButton from './ArrowButton';
import GarageDoor from './GarageDoor';
import InView from './InView';
import PhotoVideo from './PhotoVideo';
import PrepReveal from './PrepReveal';
import WallStory from './WallStory';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The ADU & garage conversions page (owner, December 22 2026), laid out after roofreplacementca.com/roofing-repair/ with parts only an ADU
// needs: a finder for the four kinds, a garage door that lifts, the utility lines under the yard, two front doors from above and the steps
// in one back yard. Rendered pictures and slow motion since December 23 2026 (scripts/adu-garage-conversions/). Words in data/adu.js; styles
// in the "ADU page" block of app/globals.css.
const A = ADU;
const PICS = '/images/adu-garage-conversions/';
const SPLITS = { garage: { src: `${PICS}convert`, from: `${PICS}convert-a` }, yard: { src: `${PICS}detached`, from: `${PICS}detached-a` } };

// Your house, the ADU and the ground between them, cut open. The three lines light up in the direction they run
function LinesPicture() {
  return (
    <InView className="ag-lines" amount={0.4} aria-hidden="true">
      <RawImg src={`${PICS}lines.webp`} srcSet={`${PICS}lines-s.webp 800w, ${PICS}lines.webp 1600w`} sizes="(min-width: 1320px) 1240px, 100vw" alt="A house and a backyard ADU cut open to show the power, water and sewer lines under the yard" loading="lazy" decoding="async" />
      <svg viewBox="0 0 1600 800" fill="none">
        {[['power', 'M560 392V562H1095V402'], ['water', 'M0 620H1405V494'], ['water', 'M0 620H280V494'], ['sewer', 'M1440 494V702L0 730'], ['sewer', 'M170 494V727L0 730']].map(([c, d]) => <path key={d} className={`ag-${c}`} d={d} pathLength="100" />)}
        {[[830, 562], [640, 620], [900, 713]].map(([x, y], i) => <g key={x} className="ag-mark" style={{ '--i': i }}><circle cx={x} cy={y} r="25" /><text x={x} y={y + 9}>{i + 1}</text></g>)}
      </svg>
    </InView>
  );
}

// Both homes from above, with a path to each front door drawing itself from the street
function DoorsPicture() {
  const L = A.privacy.labels;
  return (
    <InView className="ag-doors" amount={0.4} aria-hidden="true">
      <RawImg src={`${PICS}doors.webp`} srcSet={`${PICS}doors-s.webp 700w, ${PICS}doors.webp 1200w`} sizes="(min-width: 1320px) 620px, (min-width: 810px) 46vw, 100vw" alt="A house and its ADU from above, each with its own front door" loading="lazy" decoding="async" />
      <svg viewBox="0 0 100 80" fill="none"><path d="M34.5 62.3L37.17 52.9" pathLength="1" /><path d="M65.6 69L71.1 29.2" pathLength="1" /></svg>
      {Object.entries(L).map(([k, t]) => <span key={k} className={`ag-at-${k}`}>{t}</span>)}
    </InView>
  );
}

export default function AduPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <AduFinder />

      <section className="rm rm-what" aria-labelledby="adu-what">
        <div className="container welcome">
          <div>
            <Head s={A.what} id="adu-what" left ghost="ADU" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><PhotoVideo image={A.what.image} alt={A.what.alt} video={A.what.video} sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" /></div>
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
          <div className="ag-splits">
            {A.versus.splits.map((x) => <PrepReveal key={x.id} id={x.id} {...SPLITS[x.id]} label={x.label} before={x.before} after={x.after} rest={x.rest} />)}
          </div>
          <table className="adu-vs" role="table">
            <thead role="rowgroup"><tr role="row"><td role="cell" />{A.versus.options.map((o) => <th key={o} scope="col" role="columnheader">{o}</th>)}</tr></thead>
            <tbody role="rowgroup">
              {A.versus.rows.map(([name, a, b]) => <tr key={name} role="row"><th scope="row" role="rowheader">{name}</th><td role="cell">{a}</td><td role="cell">{b}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rm rm-cream" id="detached-adus" aria-labelledby="adu-detached">
        <div className="container">
          <Head s={A.detached} id="adu-detached" ghost="Detached" />
          <ul className="adet" role="list">
            {A.detached.photos.map((x, i) => (
              <li key={x.image}>
                <div className="adet-photo" data-image-reveal=""><Image src={x.image} alt={x.alt} fill sizes={i ? '(min-width: 1400px) 780px, (min-width: 810px) 60vw, 140vw' : '(min-width: 1400px) 1312px, (min-width: 810px) 100vw, 140vw'} quality={80} /></div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
          <p className="adet-note">{A.detached.note}</p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="adu-lines">
        <div className="container">
          <Head s={A.lines} id="adu-lines" light />
          <LinesPicture />
          <ol className="ag-list" role="list">
            {A.lines.items.map((x, i) => <li key={x.title}><span aria-hidden="true">{i + 1}</span><h3>{x.title}</h3><p>{x.text}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="rm" aria-labelledby="adu-privacy">
        <div className="container privacy">
          <DoorsPicture />
          <div>
            <Head s={A.privacy} id="adu-privacy" left ghost="Privacy" />
            <ul>{A.privacy.items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="rm rm-wall ag-plans" aria-labelledby="adu-plans">
        <div className="container">
          <Head s={A.plans} id="adu-plans" light />
          <WallStory src={`${PICS}plan`} steps={A.plans.sheets} play={A.plans.play} pause={A.plans.pause} />
          <p className="al-note">{A.plans.note}</p>
        </div>
      </section>

      <section className="rm ag-offer">
        <div className="container">
          <aside className="offer-strip" aria-label="Free consultation">
            <div><h3>{A.strip.title}</h3><p>{A.strip.text}</p></div>
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </aside>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={A.faq} path={page.path} />
      <NextServices s={A.next} path={page.path} />
      <AreaCards path={page.path} s={A.areas} plain />
    </PageShell>
  );
}
