import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';
import ArrowButton from './ArrowButton';
import BuildingPlanner from './BuildingPlanner';
import { Arrive, Fresh, Keys, Lobby, Moves, Notice, Protect } from './BuildingScenes';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Commercial Exterior Painting page (owner, December 22 2026; in 3D since December 29 2026), with parts only this job needs: your building and who uses it, the walk
// up to the front door, the lift moving along an open building, a notice for tenants, what gets covered, the steps as a lobby directory and four things for the first visit.
// Words in data/commercialPaint.js; scenes in BuildingScenes.jsx and components/building/; styles in the "Commercial Exterior Painting in 3D" block of app/globals.css.
const C = COMMERCIAL_PAINT;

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
          <Fresh />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cx-arrive">
        <div className="container">
          <Head s={C.arrive} id="cx-arrive" ghost="Arrive" />
          <Arrive />
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="cx-stage">
        <div className="container">
          <Head s={C.stage} id="cx-stage" light />
          <Moves />
        </div>
      </section>

      <section className="rm" aria-labelledby="cx-notice">
        <div className="container">
          <Notice><Head s={C.notice} id="cx-notice" left ghost="Notice" />
            {C.notice.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}</Notice>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cx-protect">
        <div className="container">
          <Protect><Head s={C.protect} id="cx-protect" left ghost="Cover" /></Protect>
        </div>
      </section>

      <section className="rm" aria-labelledby="cx-steps">
        <div className="container">
          <Head s={C.steps} id="cx-steps" ghost="Lobby" />
          <Lobby />
          <p className="pt-more"><a href={C.steps.link.href}>{C.steps.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cx-ready">
        <div className="container">
          <Head s={C.ready} id="cx-ready" ghost="Keys" />
          <Keys />
          <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          <p className="pc-note sd3-drawn">{C.ready.drawn}</p>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={C.faq} path={page.path} />
      <NextServices s={C.next} path={page.path} />
      <AreaCards path={page.path} s={C.areas} plain />
    </PageShell>
  );
}
