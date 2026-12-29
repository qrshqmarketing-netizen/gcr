import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { PATIO } from '@/data/patio';
import ArrowButton from './ArrowButton';
import CoverWeather from './CoverWeather';
import { CallLink } from './HomeSections';
import InView from './InView';
import PatioPlanner from './PatioPlanner';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import WallStory from './WallStory';

// The Patio Covers page (owner, December 22 2026), with parts only this job needs: a yard you furnish, the three covers in sun, rain and dark,
// a yard plan with four things to try, the ground under the posts, one yard in five steps, and carports. The pictures are rendered (owner,
// December 23 2026: "high end luxurious quality"; see scripts/patio-covers/). Words in data/patio.js; styles in the "Patio Covers page"
// block of app/globals.css.
const P = PATIO;
const PICS = '/images/patio-covers/';

// Lines and numbers over the plan, in its pixels (1280 x 1000): the door's swing, the chairs, the low sun, the hose
const PLAN = { lines: ['M418 170L417 183L415 195L412 207L409 219L404 231L399 242L393 253L386 264L378 274L370 283L361 292L352 300L342 308L331 315L320 321L309 326L297 331L285 334L273 337', 'M640 723L640 800M623 779L640 800L657 779M958 491L1042 491M1021 508L1042 491L1021 475M322 491L238 491M259 475L238 491L259 508', 'M1275 430L1082 360M1107 351L1082 360L1096 383M1274 350L1114 291M1139 282L1114 291L1128 314', 'M0 901L50 909L100 915L150 920L201 922L251 922L301 920L351 915L402 908L452 899L502 890L552 882L603 874L653 868L703 865L753 865L804 866L854 871L904 877L954 884L1005 891L1055 898L1105 903L1155 906'], marks: [[399, 296], [640, 832], [1206, 446], [125, 890]] };

export default function PatioPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <PatioPlanner />

      <section className="rm rm-what" aria-labelledby="pc-what">
        <div className="container ep-two">
          <div>
            <Head s={P.what} id="pc-what" left ghost="Shade" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="pc-photo"><Image src={P.what.image} alt={P.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="pc-weather">
        <div className="container">
          <Head s={P.weather} id="pc-weather" light />
          <CoverWeather />
          <p className="pt-more pc-more"><a href={P.weather.link.href}>{P.weather.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pc-measure">
        <div className="container ep-two">
          <InView className="pc-plan" amount={0.4} aria-hidden="true">
            <img src={`${PICS}plan-x.webp`} alt="" loading="lazy" decoding="async" />
            <svg viewBox="0 0 1280 1000" fill="none">
              {PLAN.lines.map((d, i) => <path key={d} d={d} pathLength="100" style={{ '--i': i }} />)}
              {PLAN.marks.map(([x, y], i) => <g key={x} style={{ '--i': i }}><circle cx={x} cy={y} r="34" /><text x={x} y={y + 12}>{i + 1}</text></g>)}
            </svg>
          </InView>
          <div>
            <Head s={P.measure} id="pc-measure" left ghost="Yard" />
            <ol className="fr-do">{P.measure.items.map((m) => <li key={m.title}><h3>{m.title}</h3><p>{m.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="pc-ground">
        <div className="container">
          <Head s={P.ground} id="pc-ground" ghost="Ground" />
          <ul className="pc-ground">
            {P.ground.items.map((g) => (
              <li key={g.id}>
                <InView amount={0.35}><img src={`${PICS}ground-${g.id}.webp`} alt="" loading="lazy" decoding="async" /></InView>
                <h3>{g.title}</h3><p>{g.text}</p>
                {g.link ? <a href={g.link.href}>{g.link.label}</a> : null}
              </li>
            ))}
          </ul>
          <p className="pc-note">{P.ground.note}</p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="pc-steps">
        <div className="container">
          <Head s={P.steps} id="pc-steps" light />
          <div className="pc-steps"><WallStory steps={P.steps.items} src={`${PICS}step`} play={P.steps.play} pause={P.steps.pause} /></div>
          <p className="pw-scale pc-illus">{P.steps.note}</p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pc-carport">
        <div className="container ep-two">
          <div className="pc-photo"><Image src={P.carport.image} alt={P.carport.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
          <div>
            <Head s={P.carport} id="pc-carport" left ghost="Carport" />
            {P.carport.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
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
