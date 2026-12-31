import { ABOUT } from '@/data/site';
import { Counter } from './Motion';
import Image from './Img';
import RemodelIcon from './RemodelIcon';
import Accent from './Accent';

// About (December 22 2026, after roofreplacementca.com's welcome section): the heading and text with a gold rule at the left, one photo at the
// right, and the numbers under them, counting up as they scroll in.
export default function About() {
  const { photo } = ABOUT;
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="welcome">
          <div>
            <p className="eyebrow">{ABOUT.badge}</p>
            <h2 className="h2 about-title" data-ghost="About" data-split><Accent text={ABOUT.title} accent={ABOUT.accent} /></h2>
            <p className="ruled fill"><span>{ABOUT.text}</span></p>
            <p>{ABOUT.text2}</p>
          </div>
          <div className="welcome-photo" data-image-reveal="">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 810px) 860px, 130vw" quality={80} style={{ objectPosition: photo.at }} />
          </div>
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
    </section>
  );
}
