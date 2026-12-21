import Image from 'next/image';
import { ABOUT } from '@/data/site';
import { Counter } from './Motion';
import RemodelIcon from './RemodelIcon';
import Accent from './Accent';

// About, as the reference's intro: a large heading across the left, then two short paragraphs side by side under it at the right, and the
// numbers that count up as they scroll in. Under it, a row of photos drifts sideways (a second copy closes the loop; it pauses under the
// pointer and stands still for reduced motion).
export default function About() {
  const row = (hidden) =>
    ABOUT.photos.map((p, i) => (
      <div className="ticker-item" key={(hidden ? 'b' : 'a') + i} aria-hidden={hidden || undefined}>
        <Image src={p.src} alt={hidden ? '' : p.alt} fill sizes="(min-width: 810px) 420px, 80vw" quality={70} />
      </div>
    ));
  return (
    <section className="about" id="about">
      <div className="container">
        <p className="eyebrow" data-reveal>{ABOUT.badge}</p>
        <h2 className="h2 about-title" data-ghost="About" data-split><Accent text={ABOUT.title} accent={ABOUT.accent} /></h2>
        <div className="about-cols">
          <p data-reveal>{ABOUT.text}</p>
        </div>
        <div className="stats">
          {ABOUT.stats.map((s, i) => (
            <div className="stat" key={s.title} data-reveal data-reveal-delay={i * 0.08}>
              {s.icon ? <RemodelIcon name={s.icon} className="stat-icon" /> : null}
              <p className="stat-number">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="ticker" data-reveal>
        <div className="ticker-track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
