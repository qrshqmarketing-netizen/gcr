import Image from '@/components/Img';
import { TRUST } from '@/data/site';

// The strip under the hero: the review sites and badges the current site shows, the license line and the discounts it offers
export default function Trust() {
  return (
    <section className="trust" aria-label="Reviews, license and discounts">
      <div className="container trust-inner" data-reveal>
        <ul className="trust-logos">
          {TRUST.logos.map((l) => (
            <li key={l.alt}>
              <Image src={l.src} alt={l.alt} width={l.w} height={l.h} sizes="(max-width: 809px) 45vw, (max-width: 1199px) 24vw, 190px" quality={75} />
            </li>
          ))}
        </ul>
        <div className="trust-text">
          <p>{TRUST.license}</p>
          <p>{TRUST.discounts}</p>
        </div>
      </div>
    </section>
  );
}
