import ArrowButton from '@/components/ArrowButton';
import About from '@/components/About';
import { Contact, Footer } from '@/components/Contact';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import { RevealRoot } from '@/components/Motion';
import ProcessSteps from '@/components/ProcessSteps';
import Services from '@/components/Services';
import RemodelIcon, { iconForPath } from '@/components/RemodelIcon';
import Testimonials from '@/components/Testimonials';
import Trust from '@/components/Trust';
import { AREA_CITIES, BUSINESS, HERO, META, OFFICES, SERVICES, SITE_URL } from '@/data/site';

// The home page, short (owner, December 15 2026, after franciscosroofinginc.co): hero, trust strip, about (intro, numbers, photo row),
// three Google reviews, services, contact, footer. The longer sections (Roofing, Tiles, Expertise, Approach, Locations, Journal, Faq) stay in
// components/, unused here.
// All wording and facts are in data/site.js. The year in the footer is fixed here (update it each January): reading the clock while the
// page is prerendered isn't allowed with Cache Components on.
const YEAR = 2026;

const DAYS = { 'Monday – Thursday': ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], Friday: ['Friday'], Sunday: ['Sunday'] };
const TIME = (t) => {
  const [, h, ap] = t.match(/(\d+) (AM|PM)/);
  return `${String((Number(h) % 12) + (ap === 'PM' ? 12 : 0)).padStart(2, '0')}:00`;
};

// Structured data: the business (with its offices, hours and services), and the site, from the same data the page shows
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'GeneralContractor',
      '@id': `${SITE_URL}/#business`,
      name: BUSINESS.legalName,
      alternateName: [BUSINESS.name, BUSINESS.short],
      url: `${SITE_URL}/`,
      telephone: BUSINESS.phoneIntl,
      image: HERO.image,
      logo: `${SITE_URL}/images/gcr-logo-ink.webp`, // search results show it on white
      description: META.description,
      areaServed: AREA_CITIES.map((name) => ({ '@type': 'City', name })), // the cities around the three offices (data/site.js)
      foundingDate: String(BUSINESS.founded),
      address: { '@type': 'PostalAddress', streetAddress: OFFICES[0].street, addressLocality: OFFICES[0].city, addressRegion: OFFICES[0].region, postalCode: OFFICES[0].zip, addressCountry: 'US' },
      geo: { '@type': 'GeoCoordinates', latitude: OFFICES[0].geo[0], longitude: OFFICES[0].geo[1] },
      location: OFFICES.slice(1).map((o) => ({
        '@type': 'Place',
        name: `${BUSINESS.name}, ${o.name}`,
        telephone: o.tel.replace('tel:', ''),
        address: { '@type': 'PostalAddress', streetAddress: o.street, addressLocality: o.city, addressRegion: o.region, postalCode: o.zip, addressCountry: 'US' },
      })),
      openingHoursSpecification: BUSINESS.hours
        .filter((h) => h.time !== 'Closed')
        .map((h) => {
          const [opens, closes] = h.time.split(' – ');
          return { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[h.days], opens: TIME(opens), closes: TIME(closes) };
        }),
      hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'license', name: `CSLB License #${BUSINESS.license} (${BUSINESS.licenseClasses})` },
      makesOffer: SERVICES.items.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.text } })),
      sameAs: BUSINESS.social.map((s) => s.href),
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: BUSINESS.name, publisher: { '@id': `${SITE_URL}/#business` }, inLanguage: 'en-US' },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: META.title,
      description: META.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#business` },
      primaryImageOfPage: HERO.image,
      inLanguage: 'en-US',
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Header />
      <main>
        <Hero />
        <Trust />
        <Services icons={SERVICES.items.map((s) => <RemodelIcon key={s.href} name={iconForPath(s.href)} />)} />
        <About />
        <ProcessSteps />
        <section className="visit-guide" aria-labelledby="visit-title">
          <div className="container visit-columns">
            <div>
              <p className="eyebrow light">Your first visit</p>
              <h2 className="h2" id="visit-title" data-ghost="Estimate">What goes into your <em className="accent">remodeling estimate?</em></h2>
              <p>Walk us through a typical day at home. Show us the kitchen doorway everyone squeezes through or the garage you’d like to turn into a place for a parent. That’s where we start.</p>
              <ArrowButton href="#contact" tone="gold">Request a free visit</ArrowButton>
            </div>
            <div>
              {SERVICES.questions.map(([question, answer], i) => (
                <details key={question} open={i === 0}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Testimonials />
        <Contact />
      </main>
      <Footer year={YEAR} />
      <RevealRoot />
    </>
  );
}
