import { ESTIMATE } from '@/data/site';
import { ROOFING } from '@/data/roofing';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import RoofPlanner from './RoofPlanner';
import { Inspect, Layers, Pair, Relay, Reroof, Trace } from './RoofingScenes';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Roofing page (owner, December 29 2026: its own page in 3D for "shingle and clay tile roofs": "Repair, replacement, inspections, lift & relay"). Words in
// data/roofing.js, questions in data/faqs.js; scenes in RoofingScenes.jsx and components/roof/; styles in the "Roofing page in 3D" block of app/globals.css.
const R = ROOFING;
const More = ({ links, center }) => <ul className={center ? 'rf-more is-center' : 'rf-more'}>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>;

export default function RoofingPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <div className="rf">
        <RoofPlanner />

        <section className="rm rm-what" aria-labelledby="rf-what">
          <div className="container">
            <Layers><Head s={R.what} id="rf-what" left ghost="Roof" />{page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}</Layers>
          </div>
        </section>

        <section className="rm rm-cream" aria-labelledby="rf-pair">
          <div className="container"><Head s={R.pair} id="rf-pair" ghost="Choose" /><Pair /></div>
        </section>

        <section className="rm" id="inspections" aria-labelledby="rf-inspect">
          <div className="container"><Inspect><Head s={R.inspect} id="rf-inspect" left ghost="Look" /></Inspect><More links={R.inspect.links} /></div>
        </section>

        <section className="rm rm-cream" id="repair" aria-labelledby="rf-repair">
          <div className="container"><Trace><Head s={R.repair} id="rf-repair" left ghost="Fix" /></Trace><More links={R.repair.links} /></div>
        </section>

        <section className="rm" id="replacement" aria-labelledby="rf-replace">
          <div className="container"><Head s={R.replace} id="rf-replace" ghost="Renew" /><Reroof /><More links={R.replace.links} center /></div>
        </section>

        <section className="rm rm-cream" id="lift-and-relay" aria-labelledby="rf-relay">
          <div className="container">
            <Head s={R.relay} id="rf-relay" ghost="Relay" />
            <Relay />
            <p className="pc-note">{R.relay.cta}</p>
            <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
            <p className="pc-note sd3-drawn">{R.relay.drawn}</p>
          </div>
        </section>
      </div>

      <ServiceGallery path={page.path} />
      <Questions s={R.faq} path={page.path} />
      <NextServices s={R.next} path={page.path} />
      <AreaCards path={page.path} s={R.areas} plain />
    </PageShell>
  );
}
