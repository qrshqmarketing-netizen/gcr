import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { ADDITIONS } from '@/data/additions';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import LotPlanner from './LotPlanner';
import RemodelIcon, { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import { ArrowRight } from './icons';

// The Room Additions page (owner, December 22 2026), laid out after roofreplacementca.com/new-roofs/ with parts only an addition needs: a
// lot to place the room on, a growth chart of signs, bump-out vs. full addition, one numbered drawing of the build, and swatches that carry
// across the seam. Words in data/additions.js; styles in the "Room Additions page" block of app/globals.css.
const A = ADDITIONS;

// Seen from above: the wall that moves, or the room that joins
function KindDrawing({ id }) {
  return (
    <svg viewBox="0 0 320 190" fill="none" aria-hidden="true">
      {id === 'bump' ? (
        <>
          <path className="k-wall" d="M200 60V20H20V170H200V130" />
          <path className="k-old" d="M200 60V130" />
          <path className="k-new" d="M200 60H262V130H200" />
          <path className="k-arrow" d="M212 95H244M236 87L244 95L236 103" />
          <text x="110" y="100">Your kitchen</text>
        </>
      ) : (
        <>
          <path className="k-wall" d="M160 74V20H20V170H160V116" />
          <path className="k-new" d="M160 34H300V156H160" />
          <path className="k-door" d="M160 116H202A42 42 0 0 0 160 74" />
          <text x="90" y="100">Your house</text>
          <text x="246" y="100" className="k-new-text">New room</text>
        </>
      )}
    </svg>
  );
}

// The house at the left, the new room at the right, a number on each part in the order it's built
const MARKS = [[480, 340], [392, 236], [345, 152], [470, 262], [590, 232], [330, 268]];
function BuildDrawing() {
  return (
    <svg viewBox="0 0 700 390" fill="none" aria-hidden="true">
      <path className="b-ground" d="M0 322H330M646 322H700" />
      <path className="b-house" d="M44 170V322H330V170M20 176L187 62L354 176" />
      <path className="b-house" d="M84 212H140V262H84ZM112 212V262M84 237H140M196 322V226H248V322M20 176H354" />
      <path className="b-slab" d="M330 322H646V346H624V370H596V346H380V370H352V346H330Z" />
      <path className="b-frame" d="M340 194V322M372 194V322M404 194V322M436 194V322M500 194V322M330 194H636M330 186H636M636 194V322" />
      <path className="b-roof" d="M318 152L484 112L664 192" />
      <path className="b-frame" d="M400 133V186M484 114V186M566 150V186M400 186L484 114L566 186" />
      <path className="b-pipe" d="M452 322V232H486M486 232V194M420 194V282H430V298H410V282H420" />
      <path className="b-dry" d="M516 194H636V322H516Z" />
      <path className="b-win" d="M546 262H612V304H546ZM579 262V304" />
      <path className="b-door" d="M330 322V236" />
      {MARKS.map(([x, y], i) => <g key={i} className="b-mark"><circle cx={x} cy={y} r="19" /><text x={x} y={y + 7}>{i + 1}</text></g>)}
    </svg>
  );
}

// The same material on both sides of the seam
const SWATCH = {
  roof: <path d="M0 24H240M0 52H240M0 80H240M0 108H240M20 0V24M60 0V24M100 0V24M140 0V24M180 0V24M220 0V24M0 24V52M40 24V52M80 24V52M120 24V52M160 24V52M200 24V52M20 52V80M60 52V80M100 52V80M140 52V80M180 52V80M220 52V80M0 80V108M40 80V108M80 80V108M120 80V108M160 80V108M200 80V108M20 108V130M60 108V130M100 108V130M140 108V130M180 108V130M220 108V130" />,
  siding: <path d="M0 18H240M0 40H240M0 62H240M0 84H240M0 106H240M70 0V18M180 18V40M46 40V62M154 62V84M88 84V106M204 106V130" />,
  window: <path d="M28 22H92V108H28ZM36 30H84V100H36ZM60 30V100M36 65H84M148 22H212V108H148ZM156 30H204V100H156ZM180 30V100M156 65H204M20 108H100V116H20ZM140 108H220V116H140Z" />,
  floor: <path d="M0 74H240M0 92H240M0 110H240M56 74V92M166 74V92M94 92V110M208 92V110M30 110V130M140 110V130M0 60H240M0 66H240" />,
  door: <path d="M34 14H88V130M34 14V130M42 24H80V64H42ZM42 74H80V118H42ZM152 14H206V130M152 14V130M160 24H198V64H160ZM160 74H198V118H160ZM84 70H86M202 70H204" />,
  paint: <path d="M0 98C30 88 60 108 90 98S150 88 180 98S220 106 240 98" />,
};

export default function AdditionsPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <LotPlanner />

      <section className="rm rm-what" aria-labelledby="ad-what">
        <div className="container welcome">
          <div>
            <Head s={A.what} id="ad-what" left ghost="Add on" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><Image src={A.what.image} alt={A.what.alt} fill sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ad-signs">
        <div className="container signs">
          <div>
            <Head s={A.signs} id="ad-signs" left ghost="Signs" />
            <p className="signs-note">{A.signs.note}</p>
            <a className="signs-link" href={A.signs.link.href}>{A.signs.link.label}<ArrowRight /></a>
          </div>
          <ul className="growth">{A.signs.items.map((t) => <li key={t} data-reveal="">{t}</li>)}</ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="ad-kinds">
        <div className="container">
          <Head s={A.kinds} id="ad-kinds" ghost="Add on" />
          <div className="kinds">
            {A.kinds.items.map((k) => (
              <div key={k.id}>
                <KindDrawing id={k.id} />
                <h3>{k.title}</h3>
                <p>{k.text}</p>
                <ul>{k.points.map((t) => <li key={t}><RemodelIcon name="check" />{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="ad-build">
        <div className="container">
          <Head s={A.build} id="ad-build" light />
          <div className="build">
            <div className="build-art"><BuildDrawing /></div>
            <ol role="list">
              {A.build.steps.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="ad-match">
        <div className="container">
          <Head s={A.match} id="ad-match" ghost="Match" />
          <ul className="swatches">
            {A.match.items.map((m) => (
              <li key={m.id} className={`swatch-${m.id}`}>
                <svg viewBox="0 0 240 130" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">{SWATCH[m.id]}<path className="seam" d="M120 0V130" /></svg>
                <h3>{m.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ad-checks">
        <div className="container">
          <Head s={A.checks} id="ad-checks" ghost="Measure" />
          <div className="checks-pair">
            {A.checks.lists.map((l) => (
              <div key={l.title}>
                <h3>{l.title}</h3>
                <dl>{l.items.map(([icon, name, text]) => <div key={name}><dt><RemodelIcon name={icon} />{name}</dt><dd>{text}</dd></div>)}</dl>
              </div>
            ))}
          </div>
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
