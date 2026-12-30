import Anchor from '@/components/Anchor';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { REMODEL } from '@/data/remodel';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import InView from './InView';
import PhotoVideo from './PhotoVideo';
import RemodelIcon, { iconForPath } from './RemodelIcon';
import { ChooseDesk, KeepRoom, Pair, VisitClip, WallSteps } from './RemodelScenes';
import RoomPicker from './RoomPicker';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import { ArrowRight, Stars } from './icons';

// The Full Home Remodel page (owner, December 22 2026), laid out after roofreplacementca.com/roof-replacement/ with parts that only make
// sense for a remodel: a house whose rooms change, whole home vs. room by room, one wall in six stages, keep or change. In 3D since December 28
// 2026 (RoomPicker.jsx, RemodelScenes.jsx, components/remodel/). Words in data/remodel.js; styles in the "Full Home Remodel page"
// block of app/globals.css.
const R = REMODEL;

export default function RemodelPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === R.visit.review);
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <RoomPicker />

      <section className="rm rm-what" aria-labelledby="rm-what">
        <div className="container welcome">
          <div>
            <Head s={R.what} id="rm-what" left ghost="Remodel" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><PhotoVideo image={R.what.image} alt={R.what.alt} video={R.what.video} sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="rm-compare">
        <div className="container">
          <Head s={R.compare} id="rm-compare" ghost="Compare" />
          <Pair icons={R.compare.rows.map((r) => <RemodelIcon key={r.icon} name={r.icon} />)} />
          <p className="versus-note">
            {R.compare.note} {R.compare.links.map((l) => <Anchor key={l.href} href={l.href}>{l.label}<ArrowRight /></Anchor>)}
          </p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="rm-wall">
        <div className="container">
          <Head s={R.wall} id="rm-wall" light />
          <WallSteps />
          <p className="pv3-note">{R.drawn}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="rm-keep">
        <div className="container">
          <div className="lx-top">
            <Head s={{ ...R.keep, text: null }} id="rm-keep" left ghost="Keep" />
            <p className="lead">{R.keep.text}</p>
          </div>
          <div className="rl-keep">
            <figure>
              <KeepRoom />
              <figcaption>{R.keep.note}</figcaption>
            </figure>
            {R.keep.lists.map((l, i) => (
              <InView key={l.title} className={i ? 'rl-list is-change' : 'rl-list'}>
                <h3>{l.title}</h3>
                <ul>{l.items.map((t, n) => <li key={t} style={{ '--i': n }}><RemodelIcon name={i ? 'hammer' : 'check'} />{t}</li>)}</ul>
              </InView>
            ))}
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="rm-choose">
        <div className="container">
          <div className="lx-top rh-ask">
            <Head s={R.choose} id="rm-choose" left ghost="Ask" />
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
          <ChooseDesk />
        </div>
      </section>

      <section className="rm" aria-labelledby="rm-visit">
        <div className="container visit">
          <div>
            <Head s={R.visit} id="rm-visit" left ghost="Visit" />
            {review ? (
              <figure className="visit-review">
                <Stars />
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.name}, Google review</figcaption>
              </figure>
            ) : null}
          </div>
          <VisitClip />
        </div>
      </section>

      <AreaCards path={page.path} s={R.areas} />
      <ServiceGallery path={page.path} />
      <Questions s={R.faq} path={page.path} />
      <NextServices s={R.next} path={page.path} />
    </PageShell>
  );
}
