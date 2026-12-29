import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { WINDOWS } from '@/data/windows';
import ArrowButton from './ArrowButton';
import GlassPicker from './GlassPicker';
import { CallLink } from './HomeSections';
import InView from './InView';
import PrepReveal from './PrepReveal';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import WindowPlanner from './WindowPlanner';

// The Window Replacement page (owner, December 22 2026), with parts only windows need: a window that opens the way you pick, the glass seen
// edge on, six signs up close, four rooms, one room with its old and new windows, the label on a new window, and the two ways a job can run.
// The pictures are rendered (owner, December 23 2026: "high end luxurious quality"; see scripts/window-replacement/). Words in
// data/windows.js; styles in the "Window Replacement page" block of app/globals.css.
const W = WINDOWS;
const PICS = '/images/window-replacement/';
const Pic = ({ name }) => <InView amount={0.35}><img src={`${PICS}${name}.webp`} alt="" loading="lazy" decoding="async" /></InView>;

export default function WindowsPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <WindowPlanner />

      <section className="rm rm-what" aria-labelledby="wr-what">
        <div className="container ep-two">
          <div>
            <Head s={W.what} id="wr-what" left ghost="Light" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="wr-view"><Image src={W.what.image} alt={W.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="wr-glass">
        <div className="container">
          <Head s={W.glass} id="wr-glass" light />
          <GlassPicker />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="wr-signs">
        <div className="container">
          <Head s={W.signs} id="wr-signs" ghost="Signs" />
          <ul className="ww-signs">{W.signs.items.map((s) => <li key={s.id}><Pic name={`sign-${s.id}`} /><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="wr-rooms">
        <div className="container">
          <Head s={W.rooms} id="wr-rooms" ghost="Rooms" />
          <ul className="ww-rooms">
            {W.rooms.items.map((r) => <li key={r.id}><Pic name={`room-${r.id}`} /><h3>{r.name}</h3><p>{r.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="wr-sides">
        <div className="container">
          <Head s={W.sides} id="wr-sides" ghost="Inside" />
          <div className="ww-before"><PrepReveal to={`${PICS}wall-new`} from={`${PICS}wall-old`} label={W.sides.slide} before={W.sides.before} after={W.sides.after} /></div>
          <div className="wr-sides">
            {[W.sides.out, W.sides.in].map((s) => <div key={s.title}><h3>{s.title}</h3><ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul></div>)}
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="wr-label">
        <div className="container ep-two">
          <InView className="ww-label" amount={0.4}><div>
            <h3>{W.label.sheet}</h3>
            <dl>{W.label.items.map((l) => <div key={l.name}><dt>{l.name}</dt><dd>{l.say}<b>{l.best}</b></dd></div>)}</dl>
          </div></InView>
          <div>
            <Head s={W.label} id="wr-label" left ghost="Label" />
            <h3 className="wr-brands">{W.label.brandsTitle}</h3>
            <ul className="wr-brand-list">{W.label.brands.map((b) => <li key={b}>{b}</li>)}</ul>
            <p className="pt-p">{W.label.brandsText}</p>
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="wr-path">
        <div className="container">
          <Head s={W.path} id="wr-path" ghost="Steps" />
          <ol className="wr-first" role="list">{W.path.first.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
          <div className="wr-ways">
            {W.path.ways.map((w) => <div key={w.title}><Pic name={`wall-${w.id}`} /><h3>{w.title}</h3><ol role="list">{w.steps.map((s, i) => <li key={s}><span aria-hidden="true">{i + 3}</span>{s}</li>)}</ol></div>)}
          </div>
          <p className="pw-scale ww-note">{W.path.note}</p>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={W.faq} path={page.path} />
      <NextServices s={W.next} path={page.path} />
      <AreaCards path={page.path} s={W.areas} plain />
    </PageShell>
  );
}
