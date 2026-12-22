import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { PATIO } from '@/data/patio';
import ArrowButton from './ArrowButton';
import CoverWeather from './CoverWeather';
import { CallLink } from './HomeSections';
import PatioPlanner from './PatioPlanner';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Patio Covers page (owner, December 22 2026), with parts only this job needs: a yard you furnish, the three covers in sun, rain and dark,
// a yard plan with four things to try, the ground under the posts, the steps on a string of lights, and carports. Words in data/patio.js;
// styles in the "Patio Covers page" block of app/globals.css.
const P = PATIO;

// A cut through the ground: the post on the patio that's there, or on new pavers over a fresh base
const GROUND = {
  keep: <><path fill="#cfe0e6" d="M0 0H480V126H0Z" /><path fill="#7c6a4f" d="M0 158H480V240H0Z" /><path fill="#bdbab1" d="M0 126H480V158H0Z" /><path stroke="#9a978e" strokeWidth="3" d="M160 126V158M330 126V158" /><path fill="#a9763d" d="M228 0H252V116H228Z" /><path fill="#59636a" d="M214 114H266V126H214Z" /></>,
  new: <><path fill="#cfe0e6" d="M0 0H480V126H0Z" /><path fill="#7c6a4f" d="M0 194H480V240H0Z" /><path fill="#a59a86" d="M0 170H480V194H0Z" /><path fill="#e0cfa4" d="M0 156H480V170H0Z" />{Array.from({ length: 8 }, (_, i) => <path key={i} fill={['#b98b6a', '#a9785a', '#c79d7c'][i % 3]} d={`M${i * 60 + 2} 126h56v28h-56Z`} />)}<path fill="#a9763d" d="M228 0H252V116H228Z" /><path fill="#59636a" d="M214 114H266V126H214Z" /></>,
};

export default function PatioPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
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
          <svg className="pc-plan" viewBox="0 0 560 440" fill="none" aria-hidden="true">
            <path fill="#dfe6d6" d="M0 0H560V440H0Z" /><path fill="#fff" stroke="#3c5164" strokeWidth="7" d="M0 -10H560V84H0Z" />
            <path fill="#e7dcc4" d="M70 88H490V330H70Z" /><path stroke="#c9b993" strokeWidth="2" d="M70 148H490M70 208H490M70 268H490M154 88V330M238 88V330M322 88V330M406 88V330" />
            <path stroke="#fff" strokeWidth="9" d="M120 84H196" /><path stroke="#3c5164" strokeWidth="4" d="M120 84V160" /><path stroke="#3c5164" strokeWidth="2" strokeDasharray="6 6" d="M120 160A76 76 0 0 0 196 84" />
            <circle cx="318" cy="214" r="46" fill="#c99d62" />
            {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a} 318 214)`} fill="#fff" stroke="#3c5164" strokeWidth="4" d="M300 118H336V146H300Z" />)}
            {[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a} 318 214)`} stroke="#8a680d" strokeWidth="3" d="M318 162V150M312 156L318 150L324 156" />)}
            <path stroke="#4c8a4e" strokeWidth="9" strokeLinecap="round" d="M52 352Q160 336 270 354T508 346" /><circle cx="516" cy="372" r="30" stroke="#4c8a4e" strokeWidth="9" />
            <circle cx="524" cy="214" r="20" fill="#e6b93a" /><path stroke="#e6b93a" strokeWidth="5" strokeLinecap="round" d="M492 200L436 184M492 220L436 228M494 236L446 262" />
            {[[222, 124], [402, 146], [524, 160], [150, 386]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="19" fill="#8a680d" /><text x={x} y={y + 7}>{i + 1}</text></g>)}
          </svg>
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
                <svg viewBox="0 0 480 240" fill="none" aria-hidden="true">{GROUND[g.id]}</svg>
                <h3>{g.title}</h3><p>{g.text}</p>
                {g.link ? <a href={g.link.href}>{g.link.label}</a> : null}
              </li>
            ))}
          </ul>
          <p className="pc-note">{P.ground.note}</p>
        </div>
      </section>

      <section className="rm rm-wall pc-night" aria-labelledby="pc-steps">
        <div className="container">
          <Head s={P.steps} id="pc-steps" light />
          <ol className="pc-lights" role="list">{P.steps.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pc-carport">
        <div className="container ep-two">
          <div className="pc-photo"><Image src={P.carport.image} alt={P.carport.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
          <div>
            <Head s={P.carport} id="pc-carport" left ghost="Carport" />
            {P.carport.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
        </div>
      </section>

      <Questions s={P.faq} path={page.path} />
      <NextServices s={P.next} />
      <AreaCards s={P.areas} plain />
    </PageShell>
  );
}
