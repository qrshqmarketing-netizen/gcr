import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { altOf } from '@/data/alt';
import { BUSINESS, ESTIMATE, FACTS, HOME, OFFICES, PLANNER, SERVICES, WHY } from '@/data/site';
import { POSTS } from '@/data/posts';
import Accent from './Accent';
import ArrowButton, { ArrowLink } from './ArrowButton';
import Flip from './Flip';
import RemodelIcon from './RemodelIcon';
import { ArrowRight } from './icons';

// Home page sections laid out after roofreplacementca.com (owner, December 22 2026: "adapt the context and layout for GCR home remodeling
// context"): patterns only, our own words, facts from data/site.js. Styles: "Home layout after roofreplacementca.com" in app/globals.css.

export function CallLink({ light = false }) {
  return <Anchor className={'call-link' + (light ? ' light' : '')} href={BUSINESS.tel}><Flip text={`Call ${BUSINESS.phone}`} /></Anchor>;
}

// The band under the hero (the reference's roof calculator promo): leads into the free consultation steps. The drawing is a plan with a new room.
export function Planner() {
  return (
    <section className="planner" aria-labelledby="planner-title">
      <div className="container planner-grid">
        <div>
          <p className="eyebrow light">{PLANNER.badge}</p>
          <h2 className="h2" id="planner-title"><Accent text={PLANNER.title} accent={PLANNER.accent} /></h2>
          <ul className="planner-points">
            {PLANNER.points.map((p) => <li key={p.text}><RemodelIcon name={p.icon} />{p.text}</li>)}
          </ul>
        </div>
        <div className="plan" data-reveal="" aria-hidden="true">
          <svg viewBox="0 0 440 230" fill="none">
            <g className="plan-walls">
              <path pathLength="1" d="M20 20H270V210H20Z" />
              <path pathLength="1" d="M20 118H92M126 118H164M164 20V84M164 118V210M164 152H200M236 152H270" />
            </g>
            <path className="plan-new" pathLength="1" d="M270 52H420V178H270" />
            <g className="plan-fine">
              <path d="M34 34H150M34 34V70M184 34H256V62H184Z M34 196H80V166H34Z M176 198H216V174H176Z" />
              <path d="M126 118V84A34 34 0 0 0 92 118M236 152V188A36 36 0 0 1 200 152" />
              <path d="M270 40V32M420 40V32M270 36H420" />
            </g>
            <g className="plan-text"><text x="70" y="98">Kitchen</text><text x="217" y="108">Living</text><text x="106" y="142">Bedroom</text><text x="244" y="174">Bath</text></g>
            <text className="plan-new-text" x="345" y="120">New room</text>
          </svg>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={ESTIMATE.href} tone="gold">{PLANNER.button}</ArrowButton></div>
    </section>
  );
}

// Every main service as a photo card, then the "not sure" strip that overlaps the band's lower edge
const CARD_SIZES = '(min-width: 1200px) 600px, (min-width: 810px) 70vw, 100vw';
export function ServiceGrid() {
  return (
    <section className="offer" id="services" aria-labelledby="offer-title">
      <div className="container">
        <div className="offer-head">
          <p className="eyebrow center">{SERVICES.badge}</p>
          <h2 className="h2" id="offer-title" data-ghost="Services"><Accent text={SERVICES.gridTitle} accent={SERVICES.gridAccent} /></h2>
          <p className="lead fill"><span>{SERVICES.gridText}</span></p>
        </div>
        <ul className="offer-grid">
          {SERVICES.cards.map((c, i) => (
            <li key={c.href} data-reveal="" data-reveal-delay={(i % 4) * 0.08}>
              <Anchor href={c.href}>
                <span className="offer-photo"><Image src={c.image} alt={altOf(c.image)} fill sizes={CARD_SIZES} quality={75} /></span>
                <span className="offer-name">{c.title}<i aria-hidden="true"><ArrowRight /></i></span>
              </Anchor>
            </li>
          ))}
        </ul>
        <p className="offer-all"><ArrowLink href="/services/">View all services</ArrowLink></p>
        <aside className="offer-strip" aria-label="Free consultation">
          <div>
            <h3>{SERVICES.strip.title}</h3>
            <p>{SERVICES.strip.text}</p>
          </div>
          <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
        </aside>
      </div>
    </section>
  );
}

export function Why() {
  return (
    <section className="why" aria-labelledby="why-title">
      <div className="container">
        <div className="offer-head">
          <p className="eyebrow light center">{WHY.badge}</p>
          <h2 className="h2" id="why-title"><Accent text={WHY.title} accent={WHY.accent} /></h2>
        </div>
        <ul className="why-grid">
          {WHY.items.map((w, i) => (
            <li key={w.title} data-reveal="" data-reveal-delay={i * 0.08}>
              <span className="why-icon"><RemodelIcon name={w.icon} /></span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// What the first visit is for, beside the company's facts on a charcoal card
export function QuickFacts() {
  const main = OFFICES[0];
  const rows = [
    ['Business', BUSINESS.legalName],
    ['Main office', `${main.street}, ${main.city}, ${main.region} ${main.zip}`],
    ['Phone', <Anchor key="tel" href={BUSINESS.tel}>{BUSINESS.phone}</Anchor>],
    ['License', `CSLB #${BUSINESS.license} (${BUSINESS.licenseClasses})`],
    ['Hours', BUSINESS.hours.map((h) => <span key={h.days}>{h.days}: {h.time}</span>)],
    ['Experience', `30+ years in the trades, founded in ${BUSINESS.founded}`],
    ['Offices', `${OFFICES.length} in California`],
  ];
  return (
    <section className="facts" aria-labelledby="facts-title">
      <div className="container facts-grid">
        <div>
          <p className="eyebrow">{FACTS.badge}</p>
          <h2 className="h2" id="facts-title" data-ghost="Visit"><Accent text={FACTS.title} accent={FACTS.accent} /></h2>
          <p className="ruled">{FACTS.text}</p>
          <p>{FACTS.text2}</p>
          <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
        </div>
        <div className="facts-card" data-reveal="">
          <h3>Quick facts</h3>
          <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}

export function Articles() {
  const posts = HOME.articles.posts.map((path) => POSTS.find((p) => p.path === path)).filter(Boolean);
  return (
    <section className="articles" aria-labelledby="articles-title">
      <div className="container">
        <div className="offer-head">
          <p className="eyebrow center">{HOME.articles.badge}</p>
          <h2 className="h2" id="articles-title" data-ghost="Articles"><Accent text={HOME.articles.title} accent={HOME.articles.accent} /></h2>
        </div>
        <ul className="article-grid">
          {posts.map((p, i) => (
            <li key={p.path} data-reveal="" data-reveal-delay={i * 0.08}>
              <Anchor href={p.path}>
                <span className="offer-photo"><Image src={p.image} alt={altOf(p.image)} fill sizes="(min-width: 810px) 480px, 110vw" quality={75} /></span>
                <span className="article-tag">{p.category}</span>
                <span className="article-title">{p.title}</span>
              </Anchor>
            </li>
          ))}
        </ul>
        <p className="offer-all"><ArrowLink href="/blogs/">Read all articles</ArrowLink></p>
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="home-faq" aria-labelledby="home-faq-title">
      <div className="container">
        <div className="offer-head">
          <p className="eyebrow center">{HOME.faq.badge}</p>
          <h2 className="h2" id="home-faq-title" data-ghost="Answers"><Accent text={HOME.faq.title} accent={HOME.faq.accent} /></h2>
        </div>
        <div className="page-faq home-faq-list">
          {HOME.faq.items.map((f, i) => <details key={f.q} name="faq" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </div>
    </section>
  );
}
