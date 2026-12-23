import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { BATHROOM } from '@/data/bathroom';
import ArrowButton from './ArrowButton';
import BathroomPlanner from './BathroomPlanner';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import TilePeel from './TilePeel';

// The Bathroom Remodeling page (owner, December 22 2026), laid out after roofreplacementca.com/roof-inspections/ with parts only a bathroom
// needs: a planner that draws the room, where the water goes, signs on a fogged mirror, a shower wall you peel back, a room for easier
// access, choices at the mirror, the steps as a tiled wall and what to bring on towels. Words in data/bathroom.js; styles in the "Bathroom
// page" block of app/globals.css.
const B = BATHROOM;

const Mark = ({ x, y, n }) => <g className="kw-mark"><circle cx={x} cy={y} r="19" /><text x={x} y={y + 7}>{n}</text></g>;

// A cut through the house: water in, water out, damp air up
function WaterDrawing() {
  return (
    <svg viewBox="0 0 560 440" fill="none" aria-hidden="true">
      <path className="bw-attic" d="M40 130L280 30L520 130Z" />
      <path className="bw-house" d="M16 140L280 30L544 140M60 122V340M500 122V340M60 130H500" />
      <path className="bw-floor" d="M60 326H310L400 338L490 326H500V350H60Z" />
      <path className="bw-glass" d="M310 160V326" />
      <path className="bw-in" d="M0 384H476V176H440" /><path className="bw-in" d="M420 176H460M440 176V190" />
      <path className="bw-drops" d="M426 204V236M440 210V250M454 204V236M426 252V284M440 266V304M454 252V284" />
      <path className="bw-out" d="M400 338V416H560" />
      <path className="bw-air" d="M230 130V24M230 24L220 38M230 24L240 38" /><path className="bw-fan" d="M206 122H254V138H206Z" />
      <path className="bw-steam" d="M200 250Q188 232 200 214T200 178M230 250Q218 232 230 214T230 178M260 250Q248 232 260 214T260 178" />
      <path className="bw-house" d="M96 326V262H170V326M88 260H178M132 260V240Q132 232 140 232Q147 232 147 241M106 214V176A27 27 0 0 1 160 176V214Z" />
      <Mark x={210} y={384} n={1} /><Mark x={470} y={416} n={2} /><Mark x={230} y={84} n={3} />
    </svg>
  );
}

function AccessDrawing() {
  return (
    <svg viewBox="0 0 700 390" fill="none" aria-hidden="true">
      <path className="bw-house" d="M0 340H420M20 40H680V340" />
      <path className="bw-floor" d="M420 340L560 350L680 340V360H420Z" />
      <path className="bw-door" d="M50 340V100H170V340" /><path className="bw-line" d="M50 330H170" strokeDasharray="6 6" />
      <path className="bw-fix" d="M250 190H282V262H250ZM282 250H342Q340 292 304 296V340H262V262M282 250H344" />
      <path className="bw-glass" d="M420 80V340" />
      <path className="bw-block" d="M450 196H600V240H450ZM216 214H246V250H216Z" />
      <path className="bw-bar" d="M464 218H586M464 218V208M586 218V208" />
      <path className="bw-fix" d="M650 100V260M650 130L622 116M616 108L632 124" /><path className="bw-line" d="M650 250Q600 290 622 118" />
      <path className="bw-fix" d="M546 350H574" />
      {[[110, 72], [312, 222], [525, 168], [640, 76], [490, 316]].map(([x, y], i) => <Mark key={i} x={x} y={y} n={i + 1} />)}
    </svg>
  );
}

// Small drawings for the either/or choices: the left half is the first option, the right half the second
const PAIR = {
  sinks: <path d="M10 48H90V78H10ZM42 48V38Q42 32 48 32Q53 32 53 38M130 48H210V78H130ZM150 48V38Q150 32 156 32Q161 32 161 38M184 48V38Q184 32 190 32Q195 32 195 38" />,
  drawers: <path d="M15 18H85V82H15ZM15 39H85M15 60H85M42 28H58M42 50H58M42 71H58M135 18H205V82H135ZM170 18V82M163 46V56M177 46V56" />,
  shelves: <path d="M20 14H80V86H20ZM20 14L50 14V86M56 46V56M130 34H210M130 62H210M130 86H210M142 34V20H154V34M162 34V24H176V34M146 62V46H166V62M182 62V50H194V62M150 86V74H190V86" />,
  lights: <path d="M34 86V44A16 16 0 0 1 66 44V86ZM16 46H24V72H16ZM76 46H84V72H76ZM154 86V60A16 16 0 0 1 186 60V86ZM154 14H186L192 24H148ZM156 32L150 42M170 32V40M184 32L190 42" />,
};

export default function BathroomPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <BathroomPlanner />

      <section className="rm rm-what" aria-labelledby="bt-what">
        <div className="container bt-what">
          <div>
            <Head s={B.what} id="bt-what" left ghost="Water" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'bt-p' : 'bt-p ruled'}>{b.p}</p>)}
          </div>
          <div>
            <WaterDrawing />
            <ol role="list">{B.what.items.map((w, i) => <li key={w.title}><h3><span aria-hidden="true">{i + 1}</span>{w.title}</h3><p>{w.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="bt-signs">
        <div className="container bt-signs">
          <div>
            <Head s={B.signs} id="bt-signs" left ghost="Signs" />
            <p className="bt-p">{B.signs.note}</p>
          </div>
          <div className="bt-tilewall"><ul>{B.signs.items.map((t) => <li key={t}>{t}</li>)}</ul></div>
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
          <div className="kt-wall">
            <AccessDrawing />
            <ol role="list">{B.access.items.map((a, i) => <li key={a.title}><span aria-hidden="true">{i + 1}</span><div><h3>{a.title}</h3><p>{a.text}</p></div></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="bt-choices">
        <div className="container">
          <Head s={B.choices} id="bt-choices" ghost="Choose" />
          <div className="bt-duo">
            {B.choices.photos.map((p) => <div key={p.image} data-image-reveal=""><Image src={p.image} alt={p.alt} fill sizes="(min-width: 1400px) 1130px, (min-width: 810px) 86vw, 172vw" quality={80} /></div>)}
          </div>
          <ul className="bt-pairs">
            {B.choices.pairs.map((p) => (
              <li key={p.a}>
                <svg viewBox="0 0 220 100" fill="none" aria-hidden="true">{PAIR[p.icon]}</svg>
                <h3><span>{p.a}</span> <i>{B.choices.or}</i> <span>{p.b}</span></h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="bt-steps">
        <div className="container">
          <Head s={B.steps} id="bt-steps" ghost="Steps" />
          <div className="bt-wide" data-image-reveal=""><Image src={B.steps.image} alt={B.steps.alt} fill sizes="(min-width: 1400px) 1312px, (min-width: 810px) 100vw, 140vw" quality={80} /></div>
          <ol className="bt-steps" role="list">
            {B.steps.items.map(([name, text], i) => <li key={name}><span aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}
          </ol>
          <div className="bt-only"><h3>{B.steps.only.title}</h3><p>{B.steps.only.text}</p></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="bt-bring">
        <div className="container">
          <Head s={B.bring} id="bt-bring" ghost="Visit" />
          <ul className="bt-towels">{B.bring.items.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="cta-row bt-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
        </div>
      </section>

      <Questions s={B.faq} path={page.path} />
      <NextServices s={B.next} />
      <AreaCards s={B.areas} plain />
    </PageShell>
  );
}
