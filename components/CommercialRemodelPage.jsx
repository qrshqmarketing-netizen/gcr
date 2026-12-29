import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_REMODEL } from '@/data/commercialRemodel';
import ArrowButton from './ArrowButton';
import { Call, Floors, Kitchen, Offices, OpenClose, Stay, Units } from './BusinessScenes';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SpacePlanner from './SpacePlanner';
import { PageHero, PageShell } from './SubPage';

// The Commercial Remodeling page (owner, December 22 2026; live 3D scenes in place of the drawings since December 29): a space planner, one name for the whole job, an order's walk
// through a restaurant kitchen, three kinds of office work, a building with homes added, a hotel stay, open or closed while we build, and the steps as a ride up five floors.
// Words in data/commercialRemodel.js, sections in BusinessScenes.jsx, scenes in components/business/; styles .cm-* and .cm3-* in app/globals.css.
const C = COMMERCIAL_REMODEL;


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
          <Call />
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="cm-order">
        <div className="container">
          <Head s={C.order} id="cm-order" light />
          <Kitchen />
        </div>
      </section>

      <section className="rm" aria-labelledby="cm-office">
        <div className="container">
          <Head s={C.office} id="cm-office" ghost="Office" />
          <Offices />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cm-units">
        <div className="container">
          <Units><Head s={C.units} id="cm-units" left ghost="Homes" /></Units>
        </div>
      </section>

      <section className="rm" aria-labelledby="cm-stay">
        <div className="container">
          <Head s={C.stay} id="cm-stay" ghost="Stay" />
          <Stay />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="cm-open">
        <div className="container">
          <Head s={C.open} id="cm-open" ghost="Open" />
          <OpenClose />
          <p className="pc-note">{C.open.note}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="cm-steps">
        <div className="container">
          <Head s={C.steps} id="cm-steps" ghost="Floors" />
          <Floors />
          <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          <p className="pc-note sd3-drawn">{C.steps.drawn}</p>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={C.faq} path={page.path} />
      <NextServices s={C.next} path={page.path} />
      <AreaCards path={page.path} s={C.areas} plain />
    </PageShell>
  );
}
