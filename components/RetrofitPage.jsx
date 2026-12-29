import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { RETROFIT } from '@/data/retrofit';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import HouseCheck from './HouseCheck';
import InView from './InView';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import ShakeTest from './ShakeTest';
import { PageHero, PageShell } from './SubPage';
import WallStory from './WallStory';

// The Earthquake Retrofitting page (owner, December 22 2026), with parts only this job needs: a house cut open, the crawl space photo with its
// parts pinned, two models on a moving carriage, a seismograph paper, one foundation in three steps, what a flashlight shows, retrofit or
// repair, and three folders. The pictures are rendered (owner, December 23 2026: "high end luxurious quality"; see
// scripts/earthquake-retrofitting/). Words in data/retrofit.js; styles in the "Earthquake Retrofitting page" block of app/globals.css.
const R = RETROFIT;
const PICS = '/images/earthquake-retrofitting/';
const Pic = ({ name }) => <InView amount={0.35}><img src={`${PICS}${name}.webp`} alt="" loading="lazy" decoding="async" /></InView>;

// The seismograph line, in the pixels of its paper (1600 x 560, the pen at 1484): small wiggles with a few bumps on the left half, one long
// burst on the right (fixed numbers, the same every build)
const TRACE = Array.from({ length: 372 }, (_, n) => {
  const i = n * 0.648;
  const bump = (at, wide, high) => high * Math.exp(-(((i - at) / wide) ** 2));
  const size = 1.6 + bump(24, 5, 11) + bump(58, 6, 15) + bump(96, 5, 10) + bump(172, 11, 74) + bump(196, 16, 34) * Math.min(1, (241 - i) / 20);
  return `${n ? 'L' : 'M'}${n * 4} ${(280 + (n % 2 ? 1 : -1) * size * 1.75 * (0.62 + 0.38 * Math.sin(n * 1.7) * Math.sin(n * 0.37 + 1))).toFixed(1)}`;
}).join('');

export default function RetrofitPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <HouseCheck />

      <section className="rm rm-what" aria-labelledby="eq-what">
        <div className="container ep-two">
          <div>
            <Head s={R.what} id="eq-what" left ghost="Hold" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div>
            <div className="eq-photo">
              <Image src={R.what.image} alt={R.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} />
              {R.what.pins.map((p, i) => <b key={p.name} aria-hidden="true" style={{ left: `${p.x}%`, top: `${p.y}%` }}>{i + 1}</b>)}
            </div>
            <ol className="eq-pins">{R.what.pins.map((p) => <li key={p.name}><b>{p.name}</b>{p.text}</li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="eq-shake">
        <div className="container">
          <Head s={R.shake} id="eq-shake" light />
          <ShakeTest />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="eq-quakes">
        <div className="container">
          <Head s={R.quakes} id="eq-quakes" ghost="Tremor" />
          <div className="eq-paper">
            <InView className="eq-strip" amount={0.5} aria-hidden="true">
              <img src={`${PICS}paper-x.webp`} alt="" loading="lazy" decoding="async" />
              <svg viewBox="0 0 1600 560" fill="none"><path className="eq-grid" d={Array.from({ length: 39 }, (_, i) => `M${40 + i * 40} 102V458`).join('') + Array.from({ length: 9 }, (_, i) => `M0 ${120 + i * 40}H1600`).join('')} /><path className="eq-line" d={TRACE} /></svg>
              <i />
            </InView>
            <ul>{R.quakes.items.map((q) => <li key={q.title}><h3>{q.title}</h3><p>{q.text}</p></li>)}</ul>
          </div>
          <p className="pt-more"><a href={R.quakes.link.href}>{R.quakes.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="eq-steps">
        <div className="container">
          <Head s={R.steps} id="eq-steps" light />
          <div className="eq-steps"><WallStory steps={R.steps.items} src={`${PICS}step`} play={R.steps.play} pause={R.steps.pause} /></div>
          <p className="pw-scale eq-illus">{R.steps.note}</p>
        </div>
      </section>

      <section className="rm rm-wall eq-dark" aria-labelledby="eq-look">
        <div className="container">
          <Head s={R.look} id="eq-look" light />
          <ul className="eq-look">{R.look.items.map((l) => <li key={l.id}><Pic name={`look-${l.id}`} /><h3>{l.title}</h3><p>{l.text}</p></li>)}</ul>
          <p className="eq-end">{R.look.end}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="eq-which">
        <div className="container">
          <Head s={R.which} id="eq-which" ghost="Which" />
          <div className="eq-which">
            {R.which.items.map((w) => (
              <div key={w.title}>
                <Pic name={`house-${w.id}`} />
                <h3>{w.title}</h3>
                <p>{w.say}</p>
                <ul>{w.points.map((t) => <li key={t}>{t}</li>)}</ul>
                {w.link ? <a href={w.link.href}>{w.link.label}</a> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="eq-paper">
        <div className="container">
          <Head s={R.paper} id="eq-paper" ghost="Paper" />
          <ul className="eq-folders">{R.paper.items.map((p, i) => <li key={p.tab}><img src={`${PICS}folder-${i + 1}.webp`} alt="" loading="lazy" decoding="async" /><span aria-hidden="true">{p.tab}</span><div><h3>{p.title}</h3><p>{p.text}</p></div></li>)}</ul>
          <div className="cta-row eq-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={R.faq} path={page.path} />
      <NextServices s={R.next} path={page.path} />
      <AreaCards path={page.path} s={R.areas} plain />
    </PageShell>
  );
}
