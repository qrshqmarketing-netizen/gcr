import { ESTIMATE } from '@/data/site';
import { PAVERS } from '@/data/pavers';
import ArrowButton from './ArrowButton';
import GroundUp from './GroundUp';
import { CallLink } from './HomeSections';
import PaverPlanner from './PaverPlanner';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import Favorites from './pavers/Favorites';
import { Play } from './pavers/Scene';
import Versus from './pavers/Versus';
import Walk from './pavers/Walk';
import Where from './pavers/Where';

// The Pavers and Cement page (owner, December 22 2026), with parts only this job needs: a pattern you lay yourself, the lot from street to
// patio, the ground built up layer by layer, pavers against concrete, five favorite stones, and the steps as a walk through a garden. Every part
// is a live 3D scene (owner, December 28 2026; components/pavers/, pictures of the same scenes stand in without WebGL). Words in data/pavers.js; styles in the "Pavers and Cement page" block of app/globals.css.
const P = PAVERS;

export default function PaversPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <PaverPlanner />

      <section className="rm rm-what" aria-labelledby="pv-what">
        <div className="container ep-two">
          <div>
            <Head s={P.what} id="pv-what" left ghost="Stone" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <Play name="setting" what="the stone setting" className="pv3-frame" />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pv-where">
        <Where head={<Head s={P.where} id="pv-where" left ghost="Home" />}>
          <p className="pt-more pv-left"><a href={P.where.link.href}>{P.where.link.label}</a></p>
        </Where>
      </section>

      <section className="rm rm-wall" aria-labelledby="pv-layers">
        <div className="container">
          <Head s={P.layers} id="pv-layers" light />
          <GroundUp />
        </div>
      </section>

      <section className="rm" aria-labelledby="pv-versus">
        <div className="container">
          <Head s={P.versus} id="pv-versus" ghost="Versus" />
          <Versus />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pv-stones">
        <div className="container">
          <Head s={P.stones} id="pv-stones" ghost="Angelus" />
          <Favorites />
          <p className="pc-note">{P.stones.end}</p>
          <p className="pt-more"><a href={P.stones.link.href}>{P.stones.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-wall pv-lawn" aria-labelledby="pv-steps">
        <div className="container">
          <Head s={P.steps} id="pv-steps" light />
          <Walk />
          <p className="pv3-note">{P.drawn}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="pv-start">
        <div className="container ep-two">
          <Play name="rain" what="the rain" className="pv3-frame" />
          <div>
            <Head s={P.start} id="pv-start" left ghost="Begin" />
            {P.start.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={P.faq} path={page.path} />
      <NextServices s={P.next} path={page.path} />
      <AreaCards path={page.path} s={P.areas} plain />
    </PageShell>
  );
}
