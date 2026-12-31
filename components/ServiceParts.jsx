import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { altOf } from '@/data/alt';
import { AREA_OFFICES, SERVICES, serviceName } from '@/data/site';
import { PAGE_FAQS } from '@/data/faqs';
import Accent from './Accent';
import RemodelIcon from './RemodelIcon';
import { ArrowRight } from './icons';

// The parts the service pages with their own layout share (RemodelPage.jsx, AdditionsPage.jsx). `s` is a section from the page's data file.
export function Head({ s, id, light = false, left = false, ghost }) {
  return (
    <div className={left ? 'rm-head' : 'offer-head'}>
      <p className={'eyebrow' + (light ? ' light' : '') + (left ? '' : ' center')}>{s.badge}</p>
      <h2 className="h2" id={id} data-ghost={ghost}><Accent text={s.title} accent={s.accent} /></h2>
      {s.text ? <p className="lead fill"><span>{s.text}</span></p> : null}
    </div>
  );
}

// Every city we cover, by office (data/site.js OFFICES), under the page's own service name
export function AreaCards({ s, plain = false, path, name = serviceName(path) }) {
  return (
    <section className={plain ? 'rm' : 'rm rm-cream'} aria-labelledby="rm-areas">
      <div className="container">
        <Head s={s} id="rm-areas" ghost="Nearby" />
        <ul className="area-cards">
          {AREA_OFFICES.map((o) => (
            <li key={o.name}>
              {name ? <p className="area-service">{name}</p> : null}
              <h3>{o.area.charAt(0).toUpperCase() + o.area.slice(1)}</h3>
              <Anchor href={o.tel}>{o.phone}</Anchor>
              <ul>{o.nearby.map((c) => <li key={c}><RemodelIcon name="map-pin" />{c}</li>)}</ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Questions({ s, path }) {
  return (
    <section className="rm" aria-labelledby="rm-faq">
      <div className="container">
        <Head s={s} id="rm-faq" ghost="Answers" />
        <div className="page-faq home-faq-list">
          {PAGE_FAQS[path].map((f, i) => <details key={f.q} name="faq" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div>
    </section>
  );
}

// Related services as the home page's photo cards: a path takes its photo and name from SERVICES.cards, or give { title, href, image }
export function NextServices({ s, path }) {
  // The rest of the menu fills any gap
  const named = s.services.map((x) => (typeof x === 'string' ? SERVICES.cards.find((c) => c.href === x) : x)).filter(Boolean);
  const cards = [...named, ...SERVICES.cards.filter((c) => c.href !== path && !named.some((n) => n.href === c.href))].slice(0, 4);
  return (
    <section className="rm rm-cream rm-next" aria-labelledby="rm-next">
      <div className="container">
        <Head s={s} id="rm-next" ghost="Next" />
        <ul className="offer-grid">
          {cards.map((c) => (
            <li key={c.href}>
              <Anchor href={c.href}>
                <span className="offer-photo"><Image src={c.image} alt={altOf(c.image)} fill sizes="(min-width: 1200px) 420px, (min-width: 810px) 60vw, 70vw" quality={75} /></span>
                <span className="offer-name">{c.title}<i aria-hidden="true"><ArrowRight /></i></span>
              </Anchor>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
