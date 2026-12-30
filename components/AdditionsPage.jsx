import { RawImg } from '@/components/Img';
import Anchor from '@/components/Anchor';
import { ESTIMATE } from '@/data/site';
import { ADDITIONS } from '@/data/additions';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import InView from './InView';
import LotPlanner from './LotPlanner';
import PhotoVideo from './PhotoVideo';
import PrepReveal from './PrepReveal';
import RemodelIcon, { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import WallStory from './WallStory';
import { ArrowRight } from './icons';

// The Room Additions page (owner, December 22 2026), laid out after roofreplacementca.com/new-roofs/ with parts only an addition needs: a
// lot to place the room on, a growth chart of signs, bump-out vs. full addition, the build in six stages, and materials that carry across the
// seam. Realistic pictures and slow motion since December 23 2026 (scripts/room-additions/). Words in data/additions.js; styles in the "Room
// Additions page" block of app/globals.css.
const A = ADDITIONS;

const PICS = '/images/room-additions';

export default function AdditionsPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <LotPlanner />

      <section className="rm rm-what" aria-labelledby="ad-what">
        <div className="container welcome">
          <div>
            <Head s={A.what} id="ad-what" left ghost="Add on" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><PhotoVideo image={A.what.image} alt={A.what.alt} video={A.what.video} sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ad-signs">
        <div className="container signs">
          <div>
            <Head s={A.signs} id="ad-signs" left ghost="Signs" />
            <p className="signs-note">{A.signs.note}</p>
            <Anchor className="signs-link" href={A.signs.link.href}>{A.signs.link.label}<ArrowRight /></Anchor>
          </div>
          <InView as="ul" className="growth" amount={0.25}>{A.signs.items.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}</InView>
        </div>
      </section>

      <section className="rm" aria-labelledby="ad-kinds">
        <div className="container">
          <Head s={A.kinds} id="ad-kinds" ghost="Add on" />
          <div className="kinds">
            {A.kinds.items.map((k) => (
              <div key={k.id}>
                <PrepReveal src={`${PICS}/${k.image}`} from={`${PICS}/house-a`} {...k.split} />
                <h3>{k.title}</h3>
                <p>{k.text}</p>
                <ul>{k.points.map((t) => <li key={t}><RemodelIcon name="check" />{t}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="ad-build">
        <div className="container">
          <Head s={A.build} id="ad-build" light />
          <WallStory src={`${PICS}/build`} steps={A.build.steps} />
          <p className="al-note">{A.build.note}</p>
        </div>
      </section>

      <section className="rm" aria-labelledby="ad-match">
        <div className="container">
          <Head s={A.match} id="ad-match" ghost="Match" />
          <ul className="swatches">
            {A.match.items.map((m, i) => (
              <InView as="li" key={m.id} amount={0.45} style={{ '--i': i % 3 }}>
                <div aria-hidden="true">
                  {['old', 'new'].map((half) => <span key={half}><RawImg src={`${PICS}/match-${m.id}.webp`} alt={`${m.title}, ${half === 'old' ? 'on the house' : 'on the addition'}`} width="800" height="533" loading="lazy" decoding="async" /></span>)}
                  <i />
                </div>
                <h3>{m.title}</h3>
              </InView>
            ))}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="ad-checks">
        <div className="container">
          <Head s={A.checks} id="ad-checks" ghost="Measure" />
          <div className="checks-pair">
            {A.checks.lists.map((l) => (
              <div key={l.title}>
                <h3>{l.title}</h3>
                <dl>{l.items.map(([icon, name, text]) => <div key={name}><dt><RemodelIcon name={icon} />{name}</dt><dd>{text}</dd></div>)}</dl>
              </div>
            ))}
          </div>
          <aside className="offer-strip" aria-label="Free consultation">
            <div><h3>{A.strip.title}</h3><p>{A.strip.text}</p></div>
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </aside>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={A.faq} path={page.path} />
      <NextServices s={A.next} path={page.path} />
      <AreaCards path={page.path} s={A.areas} plain />
    </PageShell>
  );
}
