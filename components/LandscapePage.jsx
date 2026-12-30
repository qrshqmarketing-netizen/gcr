import { ESTIMATE } from '@/data/site';
import { OUTDOOR } from '@/data/outdoor';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { Draft, ReadYard, Steps, Under, YardPlanner } from './LandscapeScenes';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Landscape & Hardscape page (owner, December 30 2026: "make the images into three js or webgl … represent the section/tab instead of the images … no fluff content"): one
// back yard in 3D, all the way down the page. Words in data/outdoor.js; scenes in LandscapeScenes.jsx and components/garden/. `rf` gives the daylight look of the Roofing page.
const O = OUTDOOR['/landscape-hardscape/'];
export default function LandscapePage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <div className="rf gd">
        <YardPlanner />

        <section className="rm rm-what" aria-labelledby="od-what">
          <div className="container"><Under><Head s={O.what} id="od-what" left ghost="Outside" />{page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}</Under></div>
        </section>

        <section className="rm rm-cream" aria-labelledby="od-look">
          <div className="container"><ReadYard><Head s={O.look} id="od-look" left ghost="Look" /></ReadYard></div>
        </section>

        <section className="rm" aria-labelledby="od-render">
          <div className="container"><Head s={{ ...O.renderings, text: O.renderings.paras.join(' ') }} id="od-render" ghost="Render" /><Draft /></div>
        </section>

        <section className="rm rm-cream" aria-labelledby="od-steps">
          <div className="container">
            <Head s={O.steps} id="od-steps" ghost="Steps" />
            <Steps />
            <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
            <p className="pc-note sd3-drawn">{O.steps.drawn}</p>
          </div>
        </section>
      </div>

      <ServiceGallery path={page.path} />
      <Questions s={O.faq} path={page.path} />
      <NextServices s={O.next} path={page.path} />
      <AreaCards path={page.path} s={O.areas} plain />
    </PageShell>
  );
}
