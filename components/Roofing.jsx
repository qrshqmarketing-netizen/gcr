import Image from '@/components/Img';
import { HOME, ROOFING } from '@/data/site';
import { ArrowLink } from './ArrowButton';
import { RoofIcon } from './icons';

// Roofing, the company's specialty, as the reference's listing row: the heading and a "view all" link, then the three kinds of roofs we
// install as tall photo cards (each photo settles from a 1.25 zoom as it scrolls in and zooms gently under the pointer), with their details
// in a strip over the bottom of the photo. Under them, the brands we install and the roofing services as a row of pills.

// The two details on each card, from the material's own description (data/site.js, ROOFING.materials)
const META = [
  ['Homes', '3-tab · dimensional · luxury'],
  ['Homes', 'Clay · concrete · slate'],
  ['Homes & businesses', 'CertainTeed systems'],
];

export default function Roofing() {
  return (
    <section className="listing" id="roofing">
      <div className="container">
        <div className="listing-head">
          <div>
            <p className="eyebrow" data-reveal>{ROOFING.badge}</p>
            <h2 className="h2" data-split>{ROOFING.title}</h2>
          </div>
          <div className="listing-side" data-reveal data-reveal-delay="0.1">
            <p className="lead">{ROOFING.text}</p>
            <ArrowLink href={HOME.listingLink.href}>{HOME.listingLink.label}</ArrowLink>
          </div>
        </div>
        <div className="listing-grid">
          {ROOFING.materials.map((m, i) => (
            <article className="lcard" key={m.title} data-reveal data-reveal-delay={i * 0.12}>
              <div className="lcard-photo img-zoom" data-image-reveal>
                <Image src={m.image} alt={m.alt} fill sizes="(min-width: 1200px) 420px, (min-width: 810px) 33vw, 100vw" quality={75} />
              </div>
              <div className="lcard-meta">
                <span>
                  <RoofIcon />
                  {META[i]?.[0]}
                </span>
                <span>{META[i]?.[1]}</span>
              </div>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </article>
          ))}
        </div>
        <p className="listing-brands" data-reveal>{ROOFING.brands}</p>
        <ul className="pill-row" aria-label="Roofing services" data-reveal>
          {ROOFING.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
