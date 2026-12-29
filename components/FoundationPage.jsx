import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { FOUNDATION } from '@/data/foundation';
import ArrowButton from './ArrowButton';
import CrackReader from './CrackReader';
import FloorTilt from './FloorTilt';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SignFinder from './SignFinder';
import { PageHero, PageShell } from './SubPage';

// The Foundation Repair page (owner, December 22 2026), with parts only this job needs: signs on a cut-open house, four cracks to compare, a
// floor that tilts under a marble, the weight stacked from roof to ground, a crack with dated pencil marks, four checks after a quake and our
// inspection sheet. Words in data/foundation.js; styles in the "Foundation Repair page" block of app/globals.css.
const F = FOUNDATION;

const MORE = {
  door: <><path fill="#ece5d5" d="M0 0H320V200H0Z" /><path fill="#fff" stroke="#3c5164" strokeWidth="6" d="M112 200V54H208V200" /><path fill="#c99d62" d="M120 200L112 62L200 56L206 200Z" /><circle cx="190" cy="132" r="5" fill="#3c5164" /><path stroke="#4a463e" strokeWidth="5" strokeLinejoin="round" d="M206 52L222 36L216 24L238 4" /></>,
  joint: <><path fill="#c4c2bb" d="M0 40H142V200H0ZM178 52H320V200H178Z" /><path fill="#3b3a37" d="M142 40H178V200H142Z" /><path fill="#8a7657" d="M150 92L168 84L172 200H146Z" /><path stroke="#8a680d" strokeWidth="4" strokeLinecap="round" d="M126 20H88M98 10L88 20L98 30M194 20H232M222 10L232 20L222 30" /></>,
};

export default function FoundationPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <SignFinder />

      <section className="rm rm-what" aria-labelledby="fr-what">
        <div className="container ep-two">
          <div>
            <Head s={F.what} id="fr-what" left ghost="Solid" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="fr-photo"><Image src={F.what.image} alt={F.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="fr-cracks">
        <div className="container">
          <Head s={F.cracks} id="fr-cracks" light />
          <CrackReader />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="fr-level">
        <div className="container">
          <Head s={F.level} id="fr-level" ghost="Level" />
          <FloorTilt />
          <ul className="fr-more">
            {F.level.more.map((m) => <li key={m.id}><svg viewBox="0 0 320 200" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{MORE[m.id]}</svg><div><h3>{m.title}</h3><p>{m.text}</p></div></li>)}
          </ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="fr-load">
        <div className="container">
          <Head s={F.load} id="fr-load" ghost="Weight" />
          <ol className="fr-stack" role="list">{F.load.items.map((l) => <li key={l.name}><h3>{l.name}</h3><p>{l.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="fr-diary">
        <div className="container ep-two">
          <svg className="fr-diary" viewBox="0 0 560 400" fill="none" aria-hidden="true">
            <path fill="#c4c2bb" d="M0 0H560V400H0Z" />
            <path fill="#4a463e" d="M60 330L122 286L148 300L214 240L244 252L300 196L326 206L372 158L396 164L436 120L399 171L376 167L330 216L302 207L248 264L216 253L152 312L124 298Z" />
            {[[300, 196], [372, 158], [436, 120]].map(([x, y], i) => <g key={x}><path stroke="#26384a" strokeWidth="4" strokeLinecap="round" d={`M${x - 13} ${y - 22}L${x + 15} ${y + 20}`} /><text x={x - 24} y={y - 30} textAnchor="end">{F.diary.marks[i]}</text></g>)}
            <circle cx="236" cy="322" r="32" fill="#d9b45a" stroke="#a8842c" strokeWidth="4" /><circle cx="236" cy="322" r="23" stroke="#a8842c" strokeWidth="2" />
            <path fill="#e6b93a" d="M404 262L520 330L510 347L394 279Z" /><path fill="#f0dcb4" d="M404 262L394 279L376 256Z" /><path fill="#26384a" d="M384 261L381 266L376 256Z" />
          </svg>
          <div>
            <Head s={F.diary} id="fr-diary" left ghost="Record" />
            <ol className="fr-do">{F.diary.items.map((d) => <li key={d.title}><h3>{d.title}</h3><p>{d.text}</p></li>)}</ol>
            <p className="fr-wait">{F.diary.end}</p>
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="fr-quake">
        <div className="container">
          <Head s={F.quake} id="fr-quake" light />
          <ol className="fr-quake" role="list">{F.quake.items.map((q, i) => <li key={q.title}><span aria-hidden="true">{i + 1}</span><h3>{q.title}</h3><p>{q.text}</p></li>)}</ol>
          <p className="fr-end">{F.quake.end}</p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="fr-report">
        <div className="container ep-two">
          <div>
            <Head s={F.report} id="fr-report" left ghost="Repair" />
            <div className="fr-side"><h3>{F.report.side.title}</h3><p>{F.report.side.text}</p><a href={F.report.side.link.href}>{F.report.side.link.label}</a></div>
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
          <div className="fr-sheet">
            <p>{F.report.sheet}</p>
            <ol role="list">{F.report.items.map((r) => <li key={r.title}><h3>{r.title}</h3><p>{r.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={F.faq} path={page.path} />
      <NextServices s={F.next} path={page.path} />
      <AreaCards path={page.path} s={F.areas} plain />
    </PageShell>
  );
}
