import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { HOME } from '@/data/site';
import { ArrowRight } from './icons';

// "Tailored solutions": the three sides of the business as tall photo tiles side by side (stacked on phones), each a link to its page.
// Under the pointer the tile's photo zooms in, its shade lifts, and the line and arrow slide up into view.
export default function Tiles() {
  return (
    <section className="tiles" aria-labelledby="tiles-title">
      <div className="container">
        <h2 className="h2 center" id="tiles-title" data-split>
          {HOME.tiles.title}
        </h2>
      </div>
      <ul className="tiles-row">
        {HOME.tiles.items.map((t, i) => (
          <li key={t.label} data-reveal data-reveal-delay={i * 0.12}>
            <Anchor className="tile" href={t.href} data-cursor="View">
              <Image src={t.image} alt={t.alt} fill sizes="(min-width: 810px) 34vw, 100vw" quality={75} />
              <span className="tile-body">
                <span className="tile-title">{t.label}</span>
                <span className="tile-text">{t.text}</span>
                <span className="tile-arrow" aria-hidden="true">
                  <ArrowRight />
                </span>
              </span>
            </Anchor>
          </li>
        ))}
      </ul>
    </section>
  );
}
