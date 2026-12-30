import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { altOf } from '@/data/alt';
import { ESTIMATE } from '@/data/site';
import { OUTDOOR } from '@/data/outdoor';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import { ArrowRight } from './icons';

// Landscape & Hardscape and Pools (owner, December 29 2026): what it is, what we build as photo cards that zoom on hover, what we look at first, the
// renderings, and the steps. Words in data/outdoor.js; styles .od-* at the end of app/globals.css.
export default function OutdoorPage({ page, crumbs, badge }) {
  const O = OUTDOOR[page.path];
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />

      <section className="rm" aria-labelledby="od-what">
        <div className="container ep-two">
          <div>
            <Head s={O.what} id="od-what" left ghost="Outside" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><Image src={O.what.image} alt={O.what.alt} fill sizes="(min-width: 1200px) 860px, 160vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="od-kinds">
        <div className="container">
          <Head s={O.kinds} id="od-kinds" ghost="Build" />
          <ul className="od-kinds">
            {O.kinds.items.map((k) => (
              <li key={k.title}>
                <Image src={k.image} alt={altOf(k.image)} fill sizes="(min-width: 1200px) 900px, (min-width: 810px) 90vw, 170vw" quality={75} />
                <div><h3>{k.href ? <Anchor href={k.href}>{k.title}<ArrowRight /></Anchor> : k.title}</h3><p>{k.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="od-look">
        <div className="container">
          <Head s={O.look} id="od-look" ghost="Look" />
          <ul className="od-look">{O.look.items.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="od-render">
        <div className="container ep-two">
          <div className="welcome-photo" data-image-reveal=""><Image src={O.renderings.image} alt={O.renderings.alt} fill sizes="(min-width: 1200px) 860px, 160vw" quality={75} /></div>
          <div>
            <Head s={O.renderings} id="od-render" left ghost="Render" />
            {O.renderings.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="od-steps">
        <div className="container">
          <Head s={O.steps} id="od-steps" ghost="Steps" />
          <ol className="od-steps" role="list">{O.steps.items.map((x, i) => <li key={x.title}><span aria-hidden="true">{i + 1}</span><h3>{x.title}</h3><p>{x.text}</p></li>)}</ol>
          <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={O.faq} path={page.path} />
      <NextServices s={O.next} path={page.path} />
      <AreaCards path={page.path} s={O.areas} plain />
    </PageShell>
  );
}
