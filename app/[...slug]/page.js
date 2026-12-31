import Anchor from '@/components/Anchor';
import { markdownFor } from '@/data/knowledge';
import Image from '@/components/Img';
import { altOf } from '@/data/alt';
import Missing from '@/components/Missing';
import Blocks, { makeLinker } from '@/components/Blocks';
import { AreaCards } from '@/components/ServiceParts';
import { heroOne } from '@/data/heroSlides';
import { Aside, ContentPage, PageHero, PageShell, RelatedServices } from '@/components/SubPage';
import GalleryPage from '@/components/GalleryPage';
import AduPage from '@/components/AduPage';
import AdditionsPage from '@/components/AdditionsPage';
import AboutPage from '@/components/AboutPage';
import RoofingPage from '@/components/RoofingPage';
import BathroomPage from '@/components/BathroomPage';
import LandscapePage from '@/components/LandscapePage';
import PoolsPage from '@/components/PoolsPage';
import KitchenPage from '@/components/KitchenPage';
import RemodelPage from '@/components/RemodelPage';
import '../globals.css';
import RemodelIcon, { iconForPath } from '@/components/RemodelIcon';
import { SHOWN_PHOTOS } from '@/data/gallery';
import { PAGES } from '@/data/pages';
import { PATHS } from '@/data/paths';
import { POSTS } from '@/data/posts';
import { POST_SERVICES, morePosts } from '@/data/links';
import { PAGE_FAQS } from '@/data/faqs';
import { AREA_CITIES, BUSINESS, MENU, SERVICE_GROUPS, SITE_URL, placeDescription, placeTitle } from '@/data/site';

// Metadata follows gemini.google's pattern (owner, December 15 2026): "Topic — what it does for you" titles with no brand suffix,
// verb-led descriptions, and the same title and description in Open Graph and the X card. Every page other than the home page, at the same address it has on the current site (next.config.mjs adds the trailing slash):
// the service, city and company pages (data/pages.js), the blog posts (data/posts.js), and five pages built here: /gallery/ (photos), /services/ (residential
// and commercial services), /blogs/ (every post), /contact-us/ and /free-estimates/ (the contact panel and form). Anything else is a 404.

const SPECIAL = {
  'services': {
    title: 'Luxury home remodeling services — remodel, add on, go outside',
    crumb: 'Services',
    description: 'Compare luxury home remodeling services: full remodels, room additions, ADUs, kitchens, bathrooms, landscapes, pools and roofing.',
  },
  'blogs': {
    title: 'Home improvement guides — roofing, patios and paving',
    crumb: 'Blog',
    description: 'Read home improvement guides that compare roofing materials, patio roofs and paving stones before you start your next project.',
  },
  'gallery': {
    title: 'Luxury home remodeling gallery — kitchens, bathrooms, pools',
    crumb: 'Gallery',
    description: 'Browse our luxury home remodeling gallery: kitchens, bathrooms, living spaces, ADUs, patios, pools and whole homes, with ideas for yours.',
    image: '/images/wood-clad-home-pool-glass-doors.webp',
    imageAlt: 'A home with vertical wood siding and glass doors open to a pool',
  },
  'contact-us': {
    title: 'Contact Golden City Remodeling — phone and office hours',
    crumb: 'Contact us',
    description: 'Contact Golden City Remodeling by phone or form. Find office hours and numbers, or ask about your luxury remodeling project.',
  },
  'free-estimates': {
    title: 'Free luxury remodeling consultation — schedule a visit',
    crumb: 'Free consultation',
    description: 'Book a free luxury remodeling consultation at home for your remodel, addition, ADU, kitchen, bathroom or pool.',
  },
};

// Pages with their own layout; every other page in data/pages.js uses ContentPage
const OWN_LAYOUT = { '/roofing/': RoofingPage, '/landscape-hardscape/': LandscapePage, '/pools/': PoolsPage, '/about-us/': AboutPage, '/residential-remodeling/': RemodelPage, '/room-additions/': AdditionsPage, '/adu-garage-conversions/': AduPage, '/kitchen-remodeling/': KitchenPage, '/bathroom-remodeling/': BathroomPage };
const BADGE = { roofing: 'Roofing', residential: 'Residential services', commercial: 'Commercial services', areas: 'Service area' };
const POST_BY_SLUG = Object.fromEntries(POSTS.map((p) => [p.slug, p]));

function find(slug) {
  const key = slug.join('/');
  if (SPECIAL[key]) {
    // The services list and the estimate page name the office cities too
    const m = SPECIAL[key];
    const meta = ['services', 'free-estimates'].includes(key) ? { ...m, title: placeTitle(m.title), description: placeDescription(m.description) } : m;
    return { kind: key, meta, path: `/${key}/` };
  }
  const page = PAGES[`/${key}/`];
  if (page) {
    // Service pages name the cities around the offices in their title and description (owner, December 18 2026; data/site.js)
    const local = SERVICE_GROUPS.includes(page.group);
    return { kind: 'page', page, path: page.path, meta: { title: local ? placeTitle(page.metaTopic ?? page.title) : page.title, description: local ? placeDescription(page.description) : page.description } };
  }
  const post = slug.length === 1 && POST_BY_SLUG[key];
  if (post) return { kind: 'post', post, path: post.path, meta: { title: post.metaTitle, description: post.description } };
  return null;
}

export function generateStaticParams() {
  // proxy.js answers 404 for any address not in data/paths.js, so that list has to match the pages here
  const all = [...Object.keys(SPECIAL).map((k) => `/${k}/`), ...Object.keys(PAGES), ...POSTS.map((p) => p.path)].sort();
  if (JSON.stringify(all) !== JSON.stringify([...PATHS].sort())) throw new Error('data/paths.js is out of date: it must list every page in data/pages.js, data/posts.js and SPECIAL');
  return [
    ...Object.keys(SPECIAL).map((k) => ({ slug: [k] })),
    ...Object.keys(PAGES).map((p) => ({ slug: p.split('/').filter(Boolean) })),
    ...POSTS.map((p) => ({ slug: [p.slug] })),
  ];
}

const firstImage = (page) => [...page.intro, ...page.sections.flatMap((s) => s.blocks)].find((b) => b.img)?.img || page.image || page.gallery[0]?.src;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const f = find(slug);
  if (!f) return { title: 'Page not found', robots: { index: false }, alternates: {} };
  const image = f.kind === 'page' ? f.page.image || firstImage(f.page) : f.kind === 'post' ? f.post.image : f.meta.image;
  return {
    title: { absolute: f.meta.title },
    description: f.meta.description,
    alternates: { canonical: f.path, types: { ...(markdownFor(f.path) ? { 'text/markdown': markdownFor(f.path) } : {}), ...(f.kind === 'post' || f.path === '/blogs/' ? { 'application/rss+xml': '/feed.xml' } : {}) } },
    openGraph: { type: f.kind === 'post' ? 'article' : 'website', siteName: BUSINESS.name, title: f.meta.title, description: f.meta.description, url: f.path, ...(image ? { images: [image] } : {}) },
    twitter: { card: 'summary_large_image', title: f.meta.title, description: f.meta.description, ...(image ? { images: [image] } : {}) },
  };
}

function crumbsFor(f) {
  const home = { label: 'Home', href: '/' };
  if (f.kind === 'post') return [home, { label: 'Blog', href: '/blogs/' }, { label: f.post.title }];
  if (f.kind !== 'page') return [home, { label: f.meta.crumb }];
  const p = f.page;
  if (p.group === 'roofing') return p.path === '/roofing/' ? [home, { label: 'Roofing' }] : [home, { label: 'Roofing', href: '/roofing/' }, { label: p.label }];
  if (p.group === 'residential' || p.group === 'commercial') return [home, { label: 'Services', href: '/services/' }, { label: p.label }];
  if (p.group === 'areas') return [home, { label: 'Service areas' }, { label: p.label }];
  return [home, { label: p.label }];
}

function jsonLd(f, crumbs) {
  const url = `${SITE_URL}${f.path}`;
  const graph = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: c.href ? `${SITE_URL}${c.href}` : url })),
    },
  ];
  if (f.kind === 'post') {
    graph.push({
      '@type': 'BlogPosting',
      headline: f.post.title,
      description: f.post.description,
      datePublished: f.post.date,
      image: f.post.image,
      url,
      author: { '@type': 'Organization', name: BUSINESS.legalName, url: `${SITE_URL}/` },
      publisher: { '@id': `${SITE_URL}/#business` },
    });
  } else if (f.kind === 'page' && ['roofing', 'residential', 'commercial', 'areas'].includes(f.page.group)) {
    graph.push({
      '@type': 'Service',
      name: f.page.group === 'areas' ? `Roofing in ${f.page.label}, CA` : f.page.label,
      description: f.page.description,
      url,
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: f.page.group === 'areas' ? { '@type': 'City', name: f.page.label } : AREA_CITIES.map((name) => ({ '@type': 'City', name })),
    });
  } else {
    graph.push({ '@type': f.kind === 'gallery' ? 'ImageGallery' : 'WebPage', name: f.meta.title, description: f.meta.description, url, about: { '@id': `${SITE_URL}/#business` }, ...(f.kind === 'gallery' ? { image: SHOWN_PHOTOS.map((x) => ({ '@type': 'ImageObject', contentUrl: `${SITE_URL}${x.src}`, caption: x.alt, width: x.w, height: x.h })) } : {}) });
  }
  const faqs = f.kind === 'page' ? PAGE_FAQS[f.path] : null;
  if (faqs?.length) {
    graph.push({ '@type': 'FAQPage', url, mainEntity: faqs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

const fmtDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

function ServicesHub() {
  const groups = [MENU.find((g) => g.label === 'Services')];
  return (
    <div className="container hub">
      {groups.map((g) => (
        <section key={g.label} className="hub-group">
          <h2 className="sub-h2" data-reveal>
            Our services
          </h2>
          <ul className="card-grid">
            {g.items
              .filter((i) => PAGES[i.href])
              .map((i, n) => {
                const p = PAGES[i.href];
                const img = i.cardImage || firstImage(p);
                return (
                  <li key={i.href} data-reveal data-reveal-delay={(n % 3) * 0.06}>
                    <Anchor className="card" href={i.href}>
                      <span className="card-photo">{img ? <Image src={img} alt={altOf(img)} fill sizes="(min-width: 1200px) 400px, (min-width: 810px) 45vw, 100vw" quality={70} /> : null}</span>
                      <span className="card-title">
                        <span className="card-icon"><RemodelIcon name={iconForPath(i.href)} /></span>
                        {p.label}
                      </span>
                    </Anchor>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}

// /blogs/: every post, newest first
function BlogIndex() {
  return (
    <div className="container hub">
      <ul className="card-grid">
        {POSTS.map((p, n) => (
          <li key={p.slug} data-reveal data-reveal-delay={(n % 3) * 0.06}>
            <Anchor className="card" href={p.path}>
              <span className="card-photo">
                <Image src={p.image} alt={altOf(p.image)} fill sizes="(min-width: 1200px) 400px, (min-width: 810px) 45vw, 100vw" quality={70} />
              </span>
              <span className="card-meta">
                {p.category} · <time dateTime={p.date}>{fmtDate(p.date)}</time>
              </span>
              <span className="card-title">{p.title}</span>
              <span className="card-text">{p.description}</span>
            </Anchor>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Post({ post, crumbs }) {
  const link = makeLinker(post.path);
  const more = morePosts(post, POSTS);
  return (
    <>
      <PageHero crumbs={crumbs} badge={post.category} title={post.title} meta={<time dateTime={post.date}>{fmtDate(post.date)}</time>} text={post.description} image={post.image} imageAlt={post.imageAlt} actions={false} />
      <div className="container sub-body">
        <article className="prose">
          <div className="prose-section">
            <Blocks blocks={post.intro} link={link} />
          </div>
          {post.sections.map((s, i) => (
            <section className="prose-section" key={i}>
              <h2>{s.heading}</h2>
              <Blocks blocks={s.blocks} link={link} />
            </section>
          ))}
          <RelatedServices paths={POST_SERVICES[post.slug]} heading="Get help with this" />
        </article>
        <Aside
          path={post.path}
          extra={
            <nav className="aside-card aside-links" aria-label="More articles">
              <h2>More articles</h2>
              <ul>
                {more.map((p) => (
                  <li key={p.slug}>
                    <Anchor href={p.path}>{p.title}</Anchor>
                  </li>
                ))}
              </ul>
              <Anchor className="aside-all" href="/blogs/">
                All articles
              </Anchor>
            </nav>
          }
        />
      </div>
    </>
  );
}

export default async function Page({ params }) {
  const { slug } = await params;
  const f = find(slug);
  if (!f) return <Missing />;
  const crumbs = crumbsFor(f);
  const ld = <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(f, crumbs)).replace(/</g, '\\u003c') }} />;

  if (f.kind === 'page') {
    const p = f.page;
    const Own = OWN_LAYOUT[p.path];
    const gallery = p.group === 'areas' ? `Our work near ${p.label}` : p.group === 'company' ? 'Our work' : `${p.label} projects`;
    return (
      <>
        {ld}
        {Own ? <Own page={p} crumbs={crumbs} badge={BADGE[p.group]} /> : <ContentPage page={p} crumbs={crumbs} badge={BADGE[p.group]} galleryTitle={gallery} />}
      </>
    );
  }

  return (
    <>
      {ld}
      <PageShell path={f.path}>
        {f.kind === 'post' ? (
          <Post post={f.post} crumbs={crumbs} />
        ) : f.kind === 'services' ? (
          <>
            <PageHero path="/services/" crumbs={crumbs} badge="Services" title="Luxury home remodeling services, inside and out." text={f.meta.description} />
            <ServicesHub />
          </>
        ) : f.kind === 'blogs' ? (
          <>
            <PageHero kw={f.path} short image={heroOne('/blogs/').src} imageAlt={heroOne('/blogs/').alt} crumbs={crumbs} badge="Blog" title="Home improvement guides for your next project." text={f.meta.description} actions={false} />
            <BlogIndex />
          </>
        ) : f.kind === 'gallery' ? (
          <>
            <PageHero crumbs={crumbs} badge="Gallery" kw={f.path} title="Luxury home remodeling gallery: looks we’d love to build." text={f.meta.description} image={f.meta.image} imageAlt={f.meta.imageAlt} />
            <GalleryPage />
            <AreaCards name="Luxury remodels, additions and ADUs" s={{ badge: 'Where we work', title: 'Every city we cover.', accent: 'we cover.', text: 'Three offices, one phone call away from each of these cities.' }} />
          </>
        ) : f.kind === 'contact-us' ? (
          <PageHero kw={f.path} short image={heroOne('/contact-us/').src} imageAlt={heroOne('/contact-us/').alt} crumbs={crumbs} badge="Contact" title="Contact Golden City Remodeling." text={f.meta.description} />
        ) : (
          <PageHero kw={f.path} short image={heroOne('/free-estimates/').src} imageAlt={heroOne('/free-estimates/').alt} crumbs={crumbs} badge="Free consultation" title="Book a free luxury remodeling consultation." text={f.meta.description} />
        )}
      </PageShell>
    </>
  );
}
