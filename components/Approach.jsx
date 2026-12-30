import Image from '@/components/Img';
import { APPROACH } from '@/data/site';
import { StackCards } from './Motion';
import { QuoteMark } from './icons';

// "How we work", as formed.framer.media's project panels: each part of our approach fills the screen, its photo darkened behind and shown again
// sharp in a frame at the right; at the left the step number, the heading, the text, the tags as a numbered list and a Google review. From
// 810px each panel sticks to the top of the screen and the next slides over it (the one underneath shrinks a little and dims, set by
// StackCards in Motion.jsx).

export default function Approach() {
  return (
    <section className="featured" id="approach">
      <div className="container featured-head">
        <p className="eyebrow" data-reveal>{APPROACH.badge}</p>
        <h2 className="h2" data-split>{APPROACH.title}</h2>
        <p className="lead" data-reveal data-reveal-delay="0.1">{APPROACH.text}</p>
      </div>
      <StackCards className="featured-stack">
        {APPROACH.items.map((item, i) => (
          <article className="stack-card fcard" key={item.title} style={{ '--n': i }}>
            <Image className="fcard-bg" src={item.image} alt="" fill sizes="100vw" quality={60} />
            <div className="fcard-body">
              <div className="fcard-copy">
                <p className="mono fcard-n">Step [{String(i + 1).padStart(3, '0')}]</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <dl className="fcard-meta">
                  {item.tags.map((t, j) => (
                    <div key={t}>
                      <dt className="mono">[{String(j + 1).padStart(2, '0')}]</dt>
                      <dd>{t}</dd>
                    </div>
                  ))}
                </dl>
                <figure className="fcard-quote">
                  <QuoteMark />
                  <blockquote>{item.quote}</blockquote>
                  <figcaption className="mono">
                    {item.name} <small>Google review</small>
                  </figcaption>
                </figure>
              </div>
              <div className="fcard-inset">
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 810px) 40vw, 100vw" quality={75} />
              </div>
            </div>
          </article>
        ))}
      </StackCards>
    </section>
  );
}
