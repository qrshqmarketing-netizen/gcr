import Anchor from '@/components/Anchor';
import Image from '@/components/Img';
import { HOME } from '@/data/site';
import { POSTS } from '@/data/posts';
import { ArrowLink } from './ArrowButton';

// "Our journal": the three newest articles as photo cards (category, title, date), with a link to the full list
const fmt = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export default function Journal() {
  const posts = POSTS.slice(0, 3);
  return (
    <section className="journal" aria-labelledby="journal-title">
      <div className="container">
        <div className="listing-head journal-head">
          <h2 className="h2" id="journal-title" data-split>
            {HOME.journal.title}
          </h2>
          <ArrowLink href={HOME.journal.link.href}>{HOME.journal.link.label}</ArrowLink>
        </div>
        <ul className="journal-grid">
          {posts.map((p, i) => (
            <li key={p.path} data-reveal data-reveal-delay={i * 0.12}>
              <Anchor className="jcard" href={p.path} data-cursor="Read">
                <span className="jcard-photo img-zoom" data-image-reveal>
                  <Image src={p.image} alt="" fill sizes="(min-width: 1200px) 420px, (min-width: 810px) 33vw, 100vw" quality={70} />
                </span>
                <span className="jcard-meta">
                  {p.category} · <time dateTime={p.date}>{fmt(p.date)}</time>
                </span>
                <span className="jcard-title">{p.title}</span>
              </Anchor>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
