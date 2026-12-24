import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_REMODEL } from '@/data/commercialRemodel';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import OrderPath from './OrderPath';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SpacePlanner from './SpacePlanner';
import { PageHero, PageShell } from './SubPage';

// The Commercial Remodeling page (owner, December 22 2026), with parts only this job needs: a floor plan with your problem drawn on it, one
// number for the whole job, an order's walk through a restaurant kitchen, three kinds of office work, a building with homes added, a hotel
// stay on key cards, the open or closed choice and the steps on an elevator panel. Words in data/commercialRemodel.js; styles in the
// "Commercial Remodeling page" block of app/globals.css.
const C = COMMERCIAL_REMODEL;

const Sitter = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><circle cy="-46" r="13" fill="#e9c6a2" /><path fill={c} d="M-16 -30H16L20 14H-20Z" /></g>;
const OFFICE = {
  focus: <><path fill="#cfdcd6" d="M0 0H360V230H0Z" /><g fill="#7f9f92"><path d="M28 26H112V118H28ZM124 26H208V118H124ZM220 26H304V118H220Z" /></g><Sitter x={150} y={156} c="#4c6f8a" /><path fill="#3c5164" d="M192 104H252V144H192ZM216 144H228V156H216Z" /><path fill="#a9763d" d="M80 156H296V168H80ZM92 168H102V214H92ZM274 168H284V214H274Z" /><path fill="#8fb09f" d="M0 214H360V230H0Z" /></>,
  talk: <><path fill="#e8d9b8" d="M0 0H360V230H0Z" /><path fill="#fff" stroke="#8b969c" strokeWidth="5" d="M112 22H248V88H112Z" /><path stroke="#c9961a" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" d="M130 72L160 52L186 62L228 36" /><Sitter x={84} y={164} c="#b9694a" /><Sitter x={150} y={164} c="#4c7f8a" /><Sitter x={210} y={164} c="#6b5b84" /><Sitter x={276} y={164} c="#3f7a63" /><path fill="#8a5a33" d="M44 158H316V174H44ZM170 174H190V214H170Z" /><path fill="#cdb98e" d="M0 214H360V230H0Z" /></>,
  rest: <><path fill="#f6e3b4" d="M0 0H360V230H0Z" /><path fill="#bfe0ec" stroke="#fff" strokeWidth="8" d="M40 20H320V120H40Z" /><path stroke="#fff" strokeWidth="6" d="M180 20V120" /><circle cx="264" cy="58" r="19" fill="#f4c430" /><Sitter x={126} y={172} c="#c9694a" /><Sitter x={236} y={172} c="#4c7f8a" /><path fill="#fff" d="M168 146H194V162H168Z" /><path stroke="#b9ad90" strokeWidth="4" strokeLinecap="round" d="M176 138V128M186 138V128" /><path fill="#a9763d" d="M96 162H266V172H96ZM176 172H186V214H176Z" /><path fill="#6f9460" d="M312 214C296 180 304 168 316 150C330 168 336 184 324 214Z" /><path fill="#dfc88d" d="M0 214H360V230H0Z" /></>,
};

export default function CommercialRemodelPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <SpacePlanner />

      <section className="rm rm-what" aria-labelledby="cm-what">
        <div className="container ep-two">
          <div>
            <Head s={C.what} id="cm-what" left ghost="Business" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="cm-phone">
            <p>{C.what.ask}</p>
            <dl>{C.what.rows.map((r) => <div key={r}><dt>{r}</dt><dd>{C.what.answer}</dd></div>)}</dl>
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="cm-order">
        <div className="container">
          <Head s={C.order} id="cm-order" light />
          <OrderPath />
        </div>
      </section>

      <section className="rm" aria-labelledby="cm-office">
        <div className="container">
          <Head s={C.office} id="cm-office" ghost="Office" />
          <ul className="cm-office">{C.office.items.map((o) => <li key={o.id}><svg viewBox="0 0 360 230" fill="none" aria-hidden="true">{OFFICE[o.id]}</svg><h3>{o.title}</h3><p>{o.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cm-units">
        <div className="container ep-two">
          <svg className="cm-units" viewBox="0 0 560 440" fill="none" aria-hidden="true">
            <path fill="#dcebf0" d="M0 0H560V440H0Z" /><path fill="#b9cba9" d="M0 370H560V440H0Z" /><path fill="#a7aba8" d="M0 404H560V440H0Z" />
            <path fill="#d8bfa2" d="M40 96H330V370H40Z" /><path fill="#6a5846" d="M30 82H340V98H30Z" />
            {[122, 206, 290].map((y) => [64, 156, 248].map((x) => (y === 290 && x === 156 ? null : <path key={`${x}${y}`} fill="#4e7385" stroke="#fff" strokeWidth="6" d={`M${x} ${y}h58v48h-58Z`} />)))}
            <path fill="#3c5164" stroke="#fff" strokeWidth="6" d="M160 294H210V370H160Z" />
            <path fill="#f3ead3" stroke="#c9961a" strokeWidth="6" strokeDasharray="14 10" d="M333 180H524V370H333Z" />
            {[206, 290].map((y) => <path key={y} fill="#8fb0bd" stroke="#c9961a" strokeWidth="5" d={`M356 ${y}h54v48h-54Z`} />)}<path fill="#8fb0bd" stroke="#c9961a" strokeWidth="5" d="M446 206h54v48h-54Z" /><path fill="#c9961a" d="M448 290H498V370H448Z" />
            <circle cx="428" cy="140" r="30" fill="#8a680d" /><path stroke="#fff" strokeWidth="7" strokeLinecap="round" d="M413 140H443M428 125V155" />
            <g fill="#7f9a6b"><circle cx="70" cy="366" r="18" /><circle cx="98" cy="362" r="22" /><circle cx="296" cy="364" r="20" /></g>
          </svg>
          <div>
            <Head s={C.units} id="cm-units" left ghost="Homes" />
            <ol className="fr-do">{C.units.items.map((u) => <li key={u.title}><h3>{u.title}</h3><p>{u.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="cm-stay">
        <div className="container">
          <Head s={C.stay} id="cm-stay" ghost="Stay" />
          <ol className="cm-keys" role="list">{C.stay.items.map((s, i) => <li key={s.time}><span aria-hidden="true">{C.stay.card} {i + 1}</span><h3>{s.time}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cm-open">
        <div className="container">
          <Head s={C.open} id="cm-open" ghost="Open" />
          <ul className="cm-signs">
            {C.open.items.map((o) => (
              <li key={o.id} className={o.id}>
                <p aria-hidden="true">{o.sign}</p>
                <h3>{o.title}</h3>
                <ul>{o.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ul>
          <p className="pc-note">{C.open.note}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="cm-steps">
        <div className="container">
          <Head s={C.steps} id="cm-steps" ghost="Floors" />
          <ol className="cm-lift" role="list">{C.steps.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={C.faq} path={page.path} />
      <NextServices s={C.next} />
      <AreaCards path={page.path} s={C.areas} plain />
    </PageShell>
  );
}
