import { ABOUT, REVIEWS } from '@/data/site';
import { Stars } from './icons';
import Accent from './Accent';

// Testimonials (December 11 2026 design, after formed.framer.media): two rows of square cards drifting sideways in opposite directions, the
// Google reviews on white cards (quoted word for word) mixed with the company's numbers on black and gold cards. A second copy of each row
// closes the loop (hidden from screen readers and the keyboard); the rows pause under the pointer and stand still, scrollable by hand, for
// reduced motion. CSS only: globals.css, "Testimonials".
const reviews = REVIEWS.items;
const stats = ABOUT.stats;

// Row 1: stat, review, review, stat, review ...; row 2 takes the rest, so every review and number appears once
const ROWS = [
  [{ s: 0 }, { r: 0 }, { r: 1 }, { s: 1 }, { r: 2 }, { r: 3 }],
  [{ r: 4 }, { s: 2 }, { r: 5 }, { r: 6 }, { s: 3 }],
];

function Card({ item, i }) {
  if (item.s !== undefined) {
    const s = stats[item.s];
    return (
      <li className={'tcard tcard-stat ' + (i % 2 ? 'gold' : 'dark')}>
        <p className="tcard-number">
          {s.value}
          {s.suffix}
        </p>
        <p className="tcard-title">{s.title}</p>
        <p className="tcard-small mono">{s.text}</p>
      </li>
    );
  }
  const r = reviews[item.r];
  return (
    <li className="tcard tcard-review">
      <figure>
        <span className="tcard-mark mono" aria-hidden="true">
          “
        </span>
        <blockquote>{r.text}</blockquote>
        <figcaption>
          <span className="avatar" aria-hidden="true">
            {r.name.charAt(0)}
          </span>
          <span>
            <span className="mono">{r.name}</span>
            <small className="mono">
              Google review <Stars />
            </small>
          </span>
        </figcaption>
      </figure>
    </li>
  );
}

// Short home page (owner, December 15 2026): three Google reviews side by side, no marquee (the rows above are kept for reference, unused)
export default function Testimonials() {
  return (
    <section className="testimony" id="testimonials" aria-labelledby="testimony-title">
      <div className="container section-head">
        <p className="eyebrow center" data-reveal>{REVIEWS.badge}</p>
        <h2 className="h2" id="testimony-title" data-ghost="Reviews" data-split>
          <Accent text={REVIEWS.title} accent={REVIEWS.accent} />
        </h2>
        <p className="lead" data-reveal>{REVIEWS.text}</p>
      </div>
      <div className="container">
        <ul className="testimony-grid">
          {[5, 3].map((r) => (
            <Card item={{ r }} i={r} key={r} />
          ))}
        </ul>
      </div>
    </section>
  );
}
