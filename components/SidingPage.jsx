import { ESTIMATE } from '@/data/site';
import { SIDING } from '@/data/siding';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SidingPlanner from './SidingPlanner';
import { Behind, Coat, Job, Lap, Mend, Order, Swap } from './SidingScenes';
import { PageHero, PageShell } from './SubPage';

// The Siding Replacement page (owner, December 22 2026; in 3D since December 29 2026), with parts only this job needs: your wall and what's wrong with it, one house in
// vinyl or stucco, a panel swapped beside a crack patched, the wall opened up, a lap around the house, what goes first when windows and paint are due too, and the job.
// Words in data/siding.js; scenes in SidingScenes.jsx and components/siding/; styles in the "Siding Replacement in 3D" block of app/globals.css.
const S = SIDING;

export default function SidingPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <SidingPlanner />

      <section className="rm rm-what" aria-labelledby="sd-what">
        <div className="container ep-two">
          <div>
            <Head s={S.what} id="sd-what" left ghost="Siding" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <Coat />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sd-swap">
        <div className="container">
          <Head s={S.swap} id="sd-swap" ghost="Choose" />
          <Swap />
        </div>
      </section>

      <section className="rm" aria-labelledby="sd-fix">
        <div className="container">
          <Head s={S.fix} id="sd-fix" ghost="Mend" />
          <Mend />
          <p className="pc-note">{S.fix.note}</p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="sd-behind">
        <div className="container">
          <Behind><Head s={S.behind} id="sd-behind" light left /></Behind>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sd-walk">
        <div className="container">
          <Lap><Head s={S.walk} id="sd-walk" left ghost="Look" /></Lap>
        </div>
      </section>

      <section className="rm" aria-labelledby="sd-order">
        <div className="container">
          <Head s={S.order} id="sd-order" ghost="Order" />
          <Order />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sd-steps">
        <div className="container">
          <Head s={S.steps} id="sd-steps" ghost="Boards" />
          <Job />
          <p className="pc-note">{S.steps.cta}</p>
          <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          <p className="pc-note sd3-drawn">{S.steps.drawn}</p>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={S.faq} path={page.path} />
      <NextServices s={S.next} path={page.path} />
      <AreaCards path={page.path} s={S.areas} plain />
    </PageShell>
  );
}
