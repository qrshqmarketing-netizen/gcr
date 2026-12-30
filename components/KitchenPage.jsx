import { RawImg } from '@/components/Img';
import Image from '@/components/Img';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { KITCHEN } from '@/data/kitchen';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import InView from './InView';
import KitchenMove from './KitchenMove';
import KitchenPlanner from './KitchenPlanner';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import PhotoVideo from './PhotoVideo';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import WallStory from './WallStory';

// The Kitchen Remodeling page (owner, December 22 2026), laid out after roofreplacementca.com/roof-leak-repair/ with parts only a kitchen
// needs: a layout planner, close-ups that trace an annoyance to its cause, a sink and range you can move, the appliance wall, one kitchen
// through the seven steps, and notes on a fridge. The pictures are rendered (owner, December 23 2026: "high end luxurious quality"; see
// scripts/kitchen-remodeling/). Words in data/kitchen.js; styles in the "Kitchen page" block of app/globals.css.
const K = KITCHEN;

const PICS = '/images/kitchen-remodeling/';
// One wall with every appliance in place: a gold line draws round each one. The boxes are pixels on the picture.
const SPOTS = [['M6 190H266V752H6Z', [136, 480]], ['M838 60H1156V282H838ZM855 480H1142V752H855Z', [998, 372]], ['M1409 236H1666V603H1409Z', [1538, 306]], ['M283 500H452V722H283Z', [368, 640]]];
function ApplianceWall() {
  return (
    <InView className="kx-appl" amount={0.4} aria-hidden="true">
      <RawImg src={`${PICS}appliances.webp`} srcSet={`${PICS}appliances-s.webp 900w, ${PICS}appliances.webp 1680w`} sizes="(min-width: 1400px) 1312px, 130vw" alt="A kitchen wall with the fridge, range, ovens and dishwasher in place" loading="lazy" decoding="async" />
      <svg viewBox="0 0 1680 800" fill="none">
        {SPOTS.map(([d, [x, y]], i) => <g key={d} style={{ '--i': i }}><path d={d} pathLength="1" /><g><circle cx={x} cy={y} r="27" /><text x={x} y={y + 10}>{i + 1}</text></g></g>)}
      </svg>
    </InView>
  );
}

export default function KitchenPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === K.bring.review);
  const steps = K.steps.phases.flatMap((p) => p.items.map(([title, text]) => ({ title, text, tag: p.name, out: p.out })));
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <KitchenPlanner />

      <section className="rm rm-what" aria-labelledby="kt-what">
        <div className="container welcome">
          <div>
            <Head s={K.what} id="kt-what" left ghost="Kitchen" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><PhotoVideo image={K.what.image} alt={K.what.alt} video={K.what.video} sizes="(min-width: 1200px) 1600px, (min-width: 810px) 170vw, 280vw" /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="kt-causes">
        <div className="container">
          <Head s={K.causes} id="kt-causes" ghost="Why" />
          <ul className="kx-causes">
            {K.causes.items.map((c, i) => (
              <InView as="li" key={c.title} amount={0.25} style={{ '--i': i % 3 }}>
                <div><RawImg src={`${PICS}look-${c.pic}.webp`} srcSet={`${PICS}look-${c.pic}-s.webp 640w, ${PICS}look-${c.pic}.webp 1020w`} sizes="(min-width: 1200px) 430px, (min-width: 810px) 48vw, 100vw" alt={`Close-up: ${c.title}`} loading="lazy" decoding="async" /></div>
                <h3>{c.title}</h3><p><b>{K.causes.look}</b>{c.text}</p>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="kt-move">
        <div className="container">
          <Head s={K.move} id="kt-move" light />
          <KitchenMove />
        </div>
      </section>

      <section className="rm" aria-labelledby="kt-appliances">
        <div className="container">
          <Head s={K.appliances} id="kt-appliances" ghost="Measure" />
          <ApplianceWall />
          <ol className="kx-list" role="list">{K.appliances.items.map((a, i) => <li key={a.title}><span aria-hidden="true">{i + 1}</span><h3>{a.title}</h3><p>{a.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="rm rm-wall kx-steps" aria-labelledby="kt-steps">
        <div className="container">
          <Head s={K.steps} id="kt-steps" light />
          <WallStory src={`${PICS}step`} steps={steps} play={K.steps.play} pause={K.steps.pause} />
          <div className="kx-camp"><h3>{K.steps.camp.title}</h3><ul>{K.steps.camp.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
          <p className="al-note">{K.steps.note}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="kt-bring">
        <div className="container">
          <div className="bt-wide" data-image-reveal=""><PhotoVideo image={K.bring.image} alt={K.bring.alt} video={K.bring.video} sizes="(min-width: 1400px) 1312px, (min-width: 810px) 100vw, 140vw" /></div>
        </div>
        <div className="container kt-bring">
          <div>
            <Head s={K.bring} id="kt-bring" left ghost="Visit" />
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
            {review ? (
              <figure className="visit-review">
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.name}, Google review</figcaption>
              </figure>
            ) : null}
          </div>
          <InView as="ul" className="kx-fridge" amount={0.35}>{K.bring.notes.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</InView>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={K.faq} path={page.path} />
      <NextServices s={K.next} path={page.path} />
      <AreaCards path={page.path} s={K.areas} plain />
    </PageShell>
  );
}
