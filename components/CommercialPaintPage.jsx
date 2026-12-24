import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';
import ArriveView from './ArriveView';
import ArrowButton from './ArrowButton';
import BuildingPlanner from './BuildingPlanner';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import SwingStage from './SwingStage';

// The Commercial Exterior Painting page (owner, December 22 2026), with parts only this job needs: your building and who uses it, the walk
// up to the front door, the lift moving along an open building, a notice for tenants, what gets covered, the steps as a lobby directory and
// four key tags. Words in data/commercialPaint.js; styles in the "Commercial Exterior Painting page" block of app/globals.css.
const C = COMMERCIAL_PAINT;

const COVER = {
  plants: <><path fill="#a5553c" d="M50 104H130L122 136H58Z" /><g fill="#6f9460"><circle cx="66" cy="78" r="26" /><circle cx="112" cy="78" r="26" /><circle cx="90" cy="54" r="28" /></g></>,
  cars: <><path fill="#4e7385" d="M16 112Q16 88 40 86L60 58H118L140 86Q164 88 164 112V122H16Z" /><path fill="#dbe8ed" d="M66 66H86V84H54ZM94 66H113L127 84H94Z" /><circle cx="50" cy="122" r="15" fill="#26282a" /><circle cx="130" cy="122" r="15" fill="#26282a" /></>,
  signs: <><path stroke="#6b5334" strokeWidth="8" d="M90 90V138" /><path fill="#fff" stroke="#3c5164" strokeWidth="5" d="M28 34H152V94H28Z" /><path stroke="#c9961a" strokeWidth="8" d="M46 54H134M46 74H104" /></>,
  near: <><path fill="#b9694a" d="M22 62L62 34L102 62Z" /><path fill="#e2d3ab" d="M30 62H94V134H30Z" /><path fill="#3c5164" d="M50 90H74V134H50Z" /><path fill="#fff" stroke="#8b969c" strokeWidth="3" d="M106 134V82L114 72L122 82V134ZM126 134V82L134 72L142 82V134ZM146 134V82L154 72L162 82V134Z" /></>,
};

export default function CommercialPaintPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <BuildingPlanner />

      <section className="rm rm-what" aria-labelledby="cx-what">
        <div className="container ep-two">
          <div>
            <Head s={C.what} id="cx-what" left ghost="Paint" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="pc-photo"><Image src={C.what.image} alt={C.what.alt} fill sizes="(min-width: 1200px) 760px, 125vw" quality={80} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cx-arrive">
        <div className="container">
          <Head s={C.arrive} id="cx-arrive" ghost="Arrive" />
          <ArriveView />
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="cx-stage">
        <div className="container">
          <Head s={C.stage} id="cx-stage" light />
          <SwingStage />
        </div>
      </section>

      <section className="rm" aria-labelledby="cx-notice">
        <div className="container ep-two">
          <div>
            <Head s={C.notice} id="cx-notice" left ghost="Notice" />
            {C.notice.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
          </div>
          <div className="cx-door">
            <div className="cx-paper">
              <p>{C.notice.paper.top}</p>
              <dl>{C.notice.paper.rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
            <small>{C.notice.paper.foot}</small>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cx-protect">
        <div className="container">
          <Head s={C.protect} id="cx-protect" ghost="Cover" />
          <ul className="cx-cover">{C.protect.items.map((p) => <li key={p.id}><svg viewBox="0 0 180 150" fill="none" aria-hidden="true">{COVER[p.id]}</svg><h3>{p.title}</h3><p>{p.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="cx-steps">
        <div className="container">
          <Head s={C.steps} id="cx-steps" ghost="Lobby" />
          <div className="cx-board">
            <p aria-hidden="true">{C.steps.head}</p>
            <ol role="list">{C.steps.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          </div>
          <p className="pt-more"><a href={C.steps.link.href}>{C.steps.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cx-ready">
        <div className="container">
          <Head s={C.ready} id="cx-ready" ghost="Keys" />
          <ul className="cx-keys">{C.ready.items.map((r) => <li key={r.title}><h3>{r.title}</h3><p>{r.text}</p></li>)}</ul>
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
