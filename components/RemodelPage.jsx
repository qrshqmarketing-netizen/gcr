import Image from 'next/image';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { REMODEL } from '@/data/remodel';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import InView from './InView';
import PhotoVideo from './PhotoVideo';
import PrepReveal from './PrepReveal';
import RemodelIcon, { iconForPath } from './RemodelIcon';
import RoomPicker from './RoomPicker';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import WallStory from './WallStory';
import { ArrowRight, Stars } from './icons';

// The Full Home Remodel page (owner, December 22 2026), laid out after roofreplacementca.com/roof-replacement/ with parts that only make
// sense for a remodel: a house whose rooms light up, whole home vs. room by room, one wall in six stages, keep or change. Realistic pictures and
// slow motion since December 23 2026 (scripts/residential-remodeling/). Words in data/remodel.js; styles in the "Full Home Remodel page"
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
          <InView as="table" className="versus" role="table" amount={0.2}>
            <thead role="rowgroup">
              <tr role="row"><td role="cell" /><th role="columnheader" scope="col">{R.compare.whole}</th><th role="columnheader" scope="col">{R.compare.single}</th></tr>
            </thead>
            <tbody role="rowgroup">
              {R.compare.rows.map((r, i) => (
                <tr role="row" key={r.name} style={{ '--i': i }}>
                  <th role="rowheader" scope="row"><RemodelIcon name={r.icon} />{r.name}</th>
                  <td role="cell"><b aria-hidden="true">{R.compare.whole}</b>{r.whole}</td>
                  <td role="cell"><b aria-hidden="true">{R.compare.single}</b>{r.single}</td>
                </tr>
              ))}
            </tbody>
          </InView>
          <p className="versus-note">
            {R.compare.note} {R.compare.links.map((l) => <a key={l.href} href={l.href}>{l.label}<ArrowRight /></a>)}
          </p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="rm-wall">
        <div className="container">
          <Head s={R.wall} id="rm-wall" light />
          <WallStory src="/images/residential-remodeling/wall" {...R.wall} />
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
              <PrepReveal src="/images/residential-remodeling/room" {...R.keep.split} />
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
        <div className="container choose">
          <div className="choose-head">
            <Head s={R.choose} id="rm-choose" left ghost="Ask" />
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
          <dl className="choose-list">
            {R.choose.rows.map((r) => <InView key={r.q} amount={0.5}><dt>{r.q}</dt><dd>{r.a}</dd></InView>)}
          </dl>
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
          <InView className="rl-clip">
            <div>
              <h3>{R.visit.card}</h3>
              <ul>{R.visit.items.map((t, i) => <li key={t} style={{ '--i': i }}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 3H21V21H3Z" /><path d="M7 12.5L11 16.5L20 5" /></svg>{t}</li>)}</ul>
            </div>
          </InView>
        </div>
      </section>

      <AreaCards path={page.path} s={R.areas} />
      <ServiceGallery path={page.path} />
      <Questions s={R.faq} path={page.path} />
      <NextServices s={R.next} />
    </PageShell>
  );
}
