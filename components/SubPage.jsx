import Image from 'next/image';
import { AREA_OFFICES, BUSINESS, ESTIMATE, MENU, SERVICE_GROUPS, areaSentence, offered, pageTopic, serviceName } from '@/data/site';
import { PAGE_FAQS } from '@/data/faqs';
import { RELATED, navFor, postsForService } from '@/data/links';
import { PAGES } from '@/data/pages';
import { POSTS } from '@/data/posts';
import ArrowButton from './ArrowButton';
import Blocks, { makeLinker } from './Blocks';
import { heroSlides } from '@/data/heroSlides';
import HeroPhoto from './HeroPhoto';
import HeroSlides from './HeroSlides';
import { AreaCards } from './ServiceParts';
import RemodelIcon, { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { Contact, Footer } from './Contact';
import Header from './Header';
import { RevealRoot } from './Motion';

// The frame every page other than the home page shares: the header over the hero, a page hero, the page, the contact panel with the
// form, the footer. The hero is a dark rounded card like the home hero: breadcrumbs, a badge, the headline, a line, the two actions, and a
// photo at the right when the page has one.

// `path`: a service page's address, for its three photos (data/heroSlides.js) in place of `image`; `short`: a photo without the tall hero
export function PageHero({ crumbs, badge, title, text, image, imageAlt, actions = true, meta, icon, path, short }) {
  const slides = path ? heroSlides(path) : null;
  return (
    <section className={'sub-hero' + (slides ? ' has-slides' : image ? '' : ' no-media') + (short ? ' is-short' : '')}>
      <div className="sub-hero-copy">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            {crumbs.map((c, i) => (
              <li key={i}>{c.href && i < crumbs.length - 1 ? <a href={c.href}>{c.label}</a> : <span aria-current={i === crumbs.length - 1 ? 'page' : undefined}>{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        {badge ? (
          <p className="badge badge-light">
            {icon ? <RemodelIcon name={icon} className="badge-icon" /> : null}
            {badge}
          </p>
        ) : null}
        <h1>{title}</h1>
        {meta ? <p className="sub-hero-meta">{meta}</p> : null}
        {text ? <p className="sub-hero-text">{text}</p> : null}
        {actions ? (
          <div className="sub-hero-actions">
            <ArrowButton href="#contact" tone="gold">
              Free Consultation
            </ArrowButton>
            <a className="sub-hero-call" href={BUSINESS.tel}>
              or call {BUSINESS.phone}
            </a>
          </div>
        ) : null}
      </div>
      {slides ? <HeroSlides photos={slides} /> : image ? (
        <div className="sub-hero-media">
          <HeroPhoto src={image} alt={imageAlt || ''} priority sizes="(min-width: 1200px) 115vw, (min-width: 810px) 160vw, 260vw" />
          <div className="hero-film" aria-hidden="true" />
        </div>
      ) : <div className="hero-film" aria-hidden="true" />}
    </section>
  );
}

// The side column: the free consultation card, then the other pages in the same menu group (roofing and commercial pages, which aren't in the
// header menu, get their own list from data/links.js)
export function Aside({ path, group, extra, areas = false, nav }) {
  const g = nav || MENU.find((m) => m.items && m.items.some((i) => i.href === path)) || (group === 'residential' && MENU.find((m) => m.label === 'Services'));
  const siblings = g ? g.items.filter((i) => !i.external) : [];
  return (
    <aside className="sub-aside">
      <div className="aside-card aside-estimate">
        <h2>
          <RemodelIcon name="calendar-check" className="aside-icon" />
          Free in-person consultations
        </h2>
        <p>One of our team visits, looks at the job and gives you a clear price that covers materials, installation and cleanup. No charge, no obligation.</p>
        <ArrowButton href={ESTIMATE.href} tone="dark">
          Free Consultation
        </ArrowButton>
        <a className="aside-phone" href={BUSINESS.tel}>
          {BUSINESS.phone}
        </a>
        <p className="aside-license">
          Licensed, bonded and insured · CSLB #{BUSINESS.license} ({BUSINESS.licenseClasses})
        </p>
      </div>
      {siblings.length ? (
        <nav className="aside-card aside-links" aria-label={`${g.label} pages`}>
          <h2>{g.label === 'About' ? 'More about us' : g.label === 'Service Areas' ? 'Areas we serve' : g.label === 'Services' ? 'Our services' : `${g.label} services`}</h2>
          <ul>
            {siblings.map((s) => (
              <li key={s.href}>
                <a href={s.href} aria-current={s.href === path ? 'page' : undefined}>
                  {iconForPath(s.href) ? <RemodelIcon name={iconForPath(s.href)} className="link-icon" /> : null}
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
      {areas ? <AreasCard /> : null}
      {extra}
    </aside>
  );
}

// The cities around each office (owner, December 18 2026: service pages target them), with the office's own number
export function AreasCard() {
  return (
    <section className="aside-card aside-areas" aria-label="Where we work">
      <h2>Where we work</h2>
      {AREA_OFFICES.map((o) => (
        <div className="aside-area" key={o.name}>
          <h3>
            <span>
              <RemodelIcon name="map-pin" className="link-icon" />
              {o.area}
            </span>{' '}
            <a href={o.tel}>{o.phone}</a>
          </h3>
          <p>{o.nearby.join(' · ')}</p>
        </div>
      ))}
    </section>
  );
}

export function Gallery({ photos, title }) {
  if (!photos?.length) return null;
  return (
    <section className="sub-gallery" aria-label={title}>
      <div className="container">
        <h2 className="sub-h2" data-reveal>
          {title}
        </h2>
        <ul className="gallery-grid">
          {photos.slice(0, 12).map((p, i) => (
            <li key={p.src} data-reveal data-reveal-delay={(i % 4) * 0.06}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1200px) 320px, (min-width: 810px) 33vw, 50vw" quality={70} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Page length (owner, December 18 2026: "enough content not to be seen as thin, but not long"; replaces the December 15 first-paragraph-only
// cut): every page first keeps its core (the intro's first paragraph; each section's heading and first paragraph, a section of "Label: text"
// points as a list of the labels, its lists and photos), then the rest of its text in page order while the page stays within WORD_BUDGET
// words, so a page with more written shows more and none runs long. Legal pages (LONG) keep their full text; blog posts render elsewhere.
const LONG = ['/privacy-policy/', '/terms-and-conditions/', '/accessibility/'];
const WORD_BUDGET = 620;
const LABEL = /^([A-Z][^:.!?]{1,48}):\s+(.+)$/;
const labelOf = (b) => {
  const m = b.p && LABEL.exec(b.p);
  return m && m[1].split(' ').length <= 7 ? m[1] : null;
};
const wordsOf = (b) => ((b.p || b.h3 || b.h4 || (b.list || []).join(' ')).match(/\S+/g) || []).length;

// groups: [{ blocks, intro }]; returns the blocks to show for each group, in their own order
function fitBlocks(groups) {
  const shown = groups.map(() => new Set());
  const extra = groups.map(() => []);
  let total = 0;
  const add = (g, b) => {
    shown[g].add(b);
    total += wordsOf(b);
  };
  groups.forEach(({ blocks, intro }, g) => {
    const paras = blocks.filter((b) => b.p);
    const labelled = paras.filter(labelOf);
    const firstPlain = paras.find((b) => !labelOf(b));
    if (firstPlain) add(g, firstPlain);
    if (!intro && labelled.length >= 2) {
      const list = { list: labelled.map(labelOf) };
      extra[g].push(list);
      total += wordsOf(list);
    } else if (!firstPlain && paras[0]) add(g, paras[0]);
    for (const b of blocks) if (b.list || b.img) add(g, b);
  });
  // then the rest, in page order, while it fits: a subheading only together with the paragraph after it
  groups.forEach(({ blocks, intro }, g) => {
    const listed = !intro && blocks.filter(labelOf).length >= 2;
    blocks.forEach((b, i) => {
      if (shown[g].has(b) || b.img || b.list) return;
      if (b.h3 || b.h4) {
        const next = blocks[i + 1];
        if (next?.p && !shown[g].has(next) && !(listed && labelOf(next)) && total + wordsOf(b) + wordsOf(next) <= WORD_BUDGET) {
          add(g, b);
          add(g, next);
        }
        return;
      }
      if (b.p && !(listed && labelOf(b)) && total + wordsOf(b) <= WORD_BUDGET) add(g, b);
    });
  });
  // a section shown as a list of its labels gets its full points back when they fit
  groups.forEach(({ blocks }, g) => {
    if (!extra[g].length) return;
    const points = blocks.filter((b) => labelOf(b) && !shown[g].has(b));
    const more = points.reduce((n, b) => n + wordsOf(b), 0) - wordsOf(extra[g][0]);
    if (total + more > WORD_BUDGET) return;
    extra[g] = [];
    points.forEach((b) => shown[g].add(b));
    total += more;
  });
  return groups.map(({ blocks }, g) => {
    const keep = blocks.filter((b) => shown[g].has(b));
    // a section turned into a list of its labels shows the list after its first paragraph
    if (extra[g].length) keep.splice(Math.min(1, keep.length), 0, ...extra[g]);
    return keep;
  });
}

// A whole content page from data/pages.js: the first photo becomes the hero photo (and leaves the text), the intro and sections fill the
// main column, the project photos follow.
export function ContentPage({ page, crumbs, badge, heroText, galleryTitle, children }) {
  const short = !LONG.includes(page.path);
  const all = [...page.intro, ...page.sections.flatMap((s) => s.blocks)];
  const first = all.find((b) => b.img);
  const hero = first ? { src: first.img, alt: first.alt } : page.image ? { src: page.image, alt: page.imageAlt } : page.gallery[0] ? { src: page.gallery[0].src, alt: page.gallery[0].alt } : null;
  const drop = (blocks) => blocks.filter((b) => b !== first);
  const gallery = hero && !first && !page.image ? page.gallery.slice(1) : page.gallery;
  const link = makeLinker(page.path);
  const local = SERVICE_GROUPS.includes(page.group);
  const services = local && RELATED[page.path];
  const groups = [{ blocks: drop(page.intro), intro: true }, ...page.sections.map((s) => ({ blocks: drop(s.blocks), intro: false }))];
  const [introBlocks, ...sectionBlocks] = short ? fitBlocks(groups) : groups.map((g) => g.blocks);
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={heroText ?? page.description} image={hero?.src} imageAlt={hero?.alt} />
      <div className="container sub-body">
        <article className="prose">
          {page.intro.length ? (
            <div className="prose-section" data-reveal>
              <Blocks blocks={introBlocks} link={link} />
              {local ? <p className="prose-areas">{areaSentence(pageTopic(page.title))}</p> : null}
            </div>
          ) : null}
          {page.sections.map((s, i) => (
            <section className="prose-section" key={i} data-reveal>
              <h2>{s.heading}</h2>
              <Blocks blocks={sectionBlocks[i]} link={link} />
            </section>
          ))}
          <PageFaq items={PAGE_FAQS[page.path]} />
          {services ? <RelatedServices paths={RELATED[page.path]} /> : null}
          {services ? <RelatedPosts posts={postsForService(page.path, POSTS)} /> : null}
          {children}
        </article>
        <Aside path={page.path} nav={navFor(page.path, page.group)} />
      </div>
      {local ? <AreaCards path={page.path} name={serviceName(page.path) ?? pageTopic(page.title)} s={{ badge: 'Where we work', title: 'We work around our three offices.', accent: 'our three offices.' }} plain /> : null}
      {local ? <ServiceGallery path={page.path} /> : <Gallery photos={gallery} title={galleryTitle || 'Project photos'} />}
    </PageShell>
  );
}

// Internal links (data/links.js): the services to look at next, with each page's own headline as its line
export function RelatedServices({ paths, heading = 'Plan your next step' }) {
  const pages = (paths || []).filter(offered).map((h) => PAGES[h]).filter(Boolean);
  if (!pages.length) return null;
  return (
    <section className="prose-section related-links" data-reveal>
      <h2>{heading}</h2>
      <ul>
        {pages.map((p) => (
          <li key={p.path}>
            <a href={p.path}>
              {iconForPath(p.path) ? <RemodelIcon name={iconForPath(p.path)} className="related-icon" /> : null}
              <span>
                <strong>{p.path === '/roofing/' ? 'Roofing services' : p.label}</strong>
                <span>{p.h1}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The blog posts written for a service page
export function RelatedPosts({ posts, heading = 'Learn more before you decide' }) {
  if (!posts?.length) return null;
  return (
    <section className="prose-section related-links related-posts" data-reveal>
      <h2>{heading}</h2>
      <ul>
        {posts.map((p) => (
          <li key={p.slug}>
            <a href={p.path}>
              <span>
                <strong>{p.title}</strong>
                <span>{p.description}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// The page's FAQs (data/faqs.js) as native disclosure rows: every answer is in the HTML, so the FAQPage structured data matches the page,
// and no script is needed to open them.
function PageFaq({ items }) {
  if (!items?.length) return null;
  return (
    <section className="prose-section page-faq" data-reveal>
      <h2>Frequently asked questions</h2>
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}

export function PageShell({ children, path, year = 2026 }) {
  return (
    <>
      <Header path={path} />
      <main className="sub">
        {children}
        <Contact path={path} />
      </main>
      <Footer year={year} />
      <RevealRoot />
    </>
  );
}
