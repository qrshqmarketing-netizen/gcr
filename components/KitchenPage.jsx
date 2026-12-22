import Image from 'next/image';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { KITCHEN } from '@/data/kitchen';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import KitchenMove from './KitchenMove';
import KitchenPlanner from './KitchenPlanner';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Kitchen Remodeling page (owner, December 22 2026), laid out after roofreplacementca.com/roof-leak-repair/ with parts only a kitchen
// needs: a layout planner, recipe cards that trace an annoyance to its cause, a sink and range you can move, the appliance wall, the steps
// split by whether you can cook, and notes on a fridge. Words in data/kitchen.js; styles in the "Kitchen page" block of app/globals.css.
const K = KITCHEN;

const MARKS = [[92, 200], [372, 78], [606, 170], [270, 268]];
function ApplianceWall() {
  return (
    <svg viewBox="0 0 700 370" fill="none" aria-hidden="true">
      <path className="kw-cab" d="M150 60H300V150H150ZM444 60H540V150H444ZM150 226H230V340H150ZM444 226H540V340H444ZM310 226H324V340H310Z" />
      <path className="kw-line" d="M200 60V150M250 60V150M492 60V150M492 226V340M190 226V340M138 218H324M420 218H540M162 218V192Q162 180 174 180Q184 180 184 192M0 340H700" />
      <g className="kw-slot">
        <path d="M40 60H138V340H40ZM40 150H138" />
        <path d="M344 30H400L424 116H320ZM324 214H420V340H324ZM340 252H404V322H340Z" />
        <path d="M552 60H660V340H552ZM566 112H646V190H566ZM566 214H646V292H566Z" />
        <path d="M230 226H310V340H230ZM242 240H298" />
      </g>
      {MARKS.map(([x, y], i) => <g key={i} className="kw-mark"><circle cx={x} cy={y} r="19" /><text x={x} y={y + 7}>{i + 1}</text></g>)}
    </svg>
  );
}

export default function KitchenPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === K.bring.review);
  // Each phase carries on counting where the one before it stopped
  const starts = K.steps.phases.map((_, i) => 1 + K.steps.phases.slice(0, i).reduce((n, p) => n + p.items.length, 0));
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <KitchenPlanner />

      <section className="rm rm-what" aria-labelledby="kt-what">
        <div className="container welcome">
          <div>
            <Head s={K.what} id="kt-what" left ghost="Kitchen" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><Image src={K.what.image} alt={K.what.alt} fill sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="kt-causes">
        <div className="container">
          <Head s={K.causes} id="kt-causes" ghost="Why" />
          <ul className="kt-cards">
            {K.causes.items.map((c) => <li key={c.title}><h3>{c.title}</h3><p><b>{K.causes.look}</b>{c.text}</p></li>)}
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
          <div className="kt-wall">
            <ApplianceWall />
            <ol role="list">{K.appliances.items.map((a, i) => <li key={a.title}><span aria-hidden="true">{i + 1}</span><div><h3>{a.title}</h3><p>{a.text}</p></div></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="kt-steps">
        <div className="container">
          <Head s={K.steps} id="kt-steps" ghost="Steps" />
          <div className="kt-track">
            {K.steps.phases.map((p, i) => (
              <div key={p.name} className={p.out ? 'kt-out' : undefined} style={{ '--n': p.items.length }}>
                <h3>{p.name}</h3>
                <ol start={starts[i]} role="list">
                  {p.items.map(([name, text], j) => <li key={name}><span aria-hidden="true">{starts[i] + j}</span><h4>{name}</h4><p>{text}</p></li>)}
                </ol>
              </div>
            ))}
          </div>
          <div className="kt-camp"><h3>{K.steps.camp.title}</h3><ul>{K.steps.camp.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
        </div>
      </section>

      <section className="rm" aria-labelledby="kt-bring">
        <div className="container kt-bring">
          <div>
            <Head s={K.bring} id="kt-bring" left ghost="Visit" />
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
            {review ? (
              <figure className="visit-review">
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.name}, Google review</figcaption>
              </figure>
            ) : null}
          </div>
          <ul className="kt-fridge">{K.bring.notes.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <Questions s={K.faq} path={page.path} />
      <NextServices s={K.next} />
      <AreaCards s={K.areas} plain />
    </PageShell>
  );
}
