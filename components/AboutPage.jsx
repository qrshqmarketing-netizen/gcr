import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { altOf } from '@/data/alt';
import PhotoVideo from './PhotoVideo';
import { ABOUT_PAGE as A } from '@/data/about';
import { PageHero, PageShell } from './SubPage';

// The About page (owner, December 28 2026, after sherritt.com/about-us: its sections and patterns, our words and photos). Under the hero: a small menu
// beside one statement and a short story, a quote across a photo, the guarantee and how we work on a soft tint, and three cards with cut corners.
// Words: data/about.js. Styles: "About page" block at the end of app/globals.css (every class starts with `ab-`).
export default function AboutPage({ page, crumbs, badge }) {
  const { statement, lead, text, photo } = A.overview;
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} title={page.h1} image={page.image} imageAlt={page.imageAlt} />

      <section className="ab-over" id="overview">
        <div className="container ab-grid">
          <nav className="ab-nav" aria-label="More about us">
            <ul>
              <li><Anchor href="#overview" aria-current="true">Overview</Anchor></li>
              {A.menu.map(([label, href]) => <li key={href}><Anchor href={href}>{label}</Anchor></li>)}
            </ul>
          </nav>
          <div className="ab-body">
            <h2><em>{statement[0]}</em> {statement[1]}</h2>
            <div className="ab-story">
              <div>
                <p className="ab-lead">{lead}</p>
                {text.map((t) => <p key={t}>{t}</p>)}
              </div>
              <div className="ab-photo">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 810px) 30vw, 100vw" style={{ objectPosition: photo.position }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-quote">
        <PhotoVideo image={A.quote.image} alt={altOf(A.quote.image)} video={A.quote.video} sizes="(min-width: 810px) 100vw, 200vw" />
        <div className="container">
          <blockquote><em>{A.quote.text[0]}</em> {A.quote.text[1]}</blockquote>
        </div>
      </section>

      <section className="ab-values">
        <div className="container">
          <h2>{A.promise.title}</h2>
          <p>{A.promise.text}</p>
          <h2>{A.values.title}</h2>
          <dl>
            {A.values.items.map(([title, line]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{line}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="ab-pages" aria-label="See more of Golden City Remodeling">
        <ul className="container">
          {A.cards.map((c) => (
            <li key={c.href}>
              <Anchor href={c.href}>
                <Image src={c.image} alt={altOf(c.image)} fill sizes="(min-width: 810px) 33vw, 100vw" style={{ objectPosition: c.position }} />
                <span className="ab-card">
                  <b>{c.title}</b>
                  <span className="ab-more"><span>{c.text}</span><i>Learn more</i></span>
                </span>
              </Anchor>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
