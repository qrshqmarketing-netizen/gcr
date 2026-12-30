import { RawImg } from '@/components/Img';
import { ESTIMATE } from '@/data/site';
import { BATHROOM } from '@/data/bathroom';
import AccessTour from './AccessTour';
import ArrowButton from './ArrowButton';
import BathroomPlanner from './BathroomPlanner';
import { CallLink } from './HomeSections';
import InView from './InView';
import PrepReveal from './PrepReveal';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import TilePeel from './TilePeel';
import WallStory from './WallStory';

// The Bathroom Remodeling page (owner, December 22 2026), laid out after roofreplacementca.com/roof-inspections/ with parts only a bathroom
// needs: a planner, where the water goes, signs on a fogged mirror, a shower wall you peel back, a room for easier access, choices at the
// mirror, one bathroom through the eight steps and what to bring, on towels. The pictures are rendered (owner, December 23 2026: "high end
// luxurious quality"; see scripts/bathroom-remodeling/). Words in data/bathroom.js; styles in the "Bathroom page" block of app/globals.css.
const B = BATHROOM;

const PICS = '/images/bathroom-remodeling/';

// The house cut open: light runs along the water coming in, the water going out and the damp air going up. The lines are pixels on the
// picture (WATER in scripts/bathroom-remodeling/scenes.js), so work them out again if it changes.
function WaterCut() {
  return (
    <InView className="bx-cut" amount={0.35} aria-hidden="true">
      <div>
        <RawImg src={`${PICS}water.webp`} srcSet={`${PICS}water-s.webp 720w, ${PICS}water.webp 1200w`} sizes="(min-width: 1400px) 760px, 100vw" alt="A house cut open to show the bathroom’s water, drain and vent lines" loading="lazy" decoding="async" />
        <svg viewBox="0 0 1200 1080" fill="none">
          <path className="bx-in" d="M0 916H909L877 881V470" pathLength="100" />
          <path className="bx-rain" d="M866 482V772M880 490V782M894 482V776" />
          <path className="bx-out" d="M858 790V937L876 969L1204 983" pathLength="100" />
          <path className="bx-up" d="M617 372V16" pathLength="100" />
          {[[330, 916], [1050, 977], [617, 268]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="27" /><text x={x} y={y + 10}>{i + 1}</text></g>)}
        </svg>
      </div>
    </InView>
  );
}

export default function BathroomPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <BathroomPlanner />

      <section className="rm rm-what" aria-labelledby="bt-what">
        <div className="container bx-what">
          <div>
            <Head s={B.what} id="bt-what" left ghost="Water" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'bt-p' : 'bt-p ruled'}>{b.p}</p>)}
          </div>
          <div>
            <WaterCut />
            <ol role="list">{B.what.items.map((w, i) => <li key={w.title}><h3><span aria-hidden="true">{i + 1}</span>{w.title}</h3><p>{w.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="bt-signs">
        <div className="container bx-signs">
          <div>
            <Head s={B.signs} id="bt-signs" left ghost="Signs" />
            <p className="bt-p">{B.signs.note}</p>
          </div>
          <InView className="bx-mirror" amount={0.4}><ul>{B.signs.items.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</ul></InView>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="bt-layers">
        <div className="container">
          <Head s={B.layers} id="bt-layers" light />
          <TilePeel />
        </div>
      </section>

      <section className="rm" aria-labelledby="bt-access">
        <div className="container">
          <Head s={B.access} id="bt-access" ghost="Access" />
          <AccessTour />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="bt-choices">
        <div className="container">
          <Head s={B.choices} id="bt-choices" ghost="Choose" />
          <ul className="bx-pairs">
            {B.choices.pairs.map((p) => (
              <li key={p.a}>
                <PrepReveal id={p.icon} src={`${PICS}choice-${p.icon}`} label={`${p.a} ${B.choices.or} ${p.b}`} before={p.a} after={p.b} />
                <h3>{p.a} <i>{B.choices.or}</i> {p.b.toLowerCase()}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm rm-wall bx-steps" aria-labelledby="bt-steps">
        <div className="container">
          <Head s={B.steps} id="bt-steps" light />
          <WallStory src={`${PICS}step`} steps={B.steps.items.map(([title, text]) => ({ title, text }))} play={B.steps.play} pause={B.steps.pause} />
          <div className="bx-only"><h3>{B.steps.only.title}</h3><p>{B.steps.only.text}</p></div>
          <p className="al-note">{B.steps.note}</p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="bt-bring">
        <div className="container">
          <Head s={B.bring} id="bt-bring" ghost="Visit" />
          <InView as="ul" className="bx-towels" amount={0.35}>{B.bring.items.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</InView>
          <div className="cta-row bt-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={B.faq} path={page.path} />
      <NextServices s={B.next} path={page.path} />
      <AreaCards path={page.path} s={B.areas} plain />
    </PageShell>
  );
}
