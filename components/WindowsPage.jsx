import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { WINDOWS } from '@/data/windows';
import ArrowButton from './ArrowButton';
import GlassPicker from './GlassPicker';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import WindowPlanner from './WindowPlanner';

// The Window Replacement page (owner, December 22 2026), with parts only windows need: a window you open, the glass seen edge on, signs in the
// panes of one window, four windows on one wall, what stays out and in on either side of a sill, the label on a new window, and the two ways a
// job can run. Words in data/windows.js; styles in the "Window Replacement page" block of app/globals.css.
const W = WINDOWS;

// Each room's window as it sits on the wall, with one thing from the room under it
const ROOM = {
  kitchen: <><path className="ww-glass" d="M70 60H210V160H70Z" /><path d="M140 60V160M128 170H152M152 170L164 163" /><path className="ww-thing" d="M20 214H260V228H20ZM120 214V196Q120 184 132 184Q144 184 144 198" /></>,
  bedroom: <><path className="ww-glass" d="M80 40H200V170H80Z" /><path d="M80 105H200M140 94V66M132 74L140 66L148 74" /><path className="ww-thing" d="M34 250V200Q34 192 44 192H236Q246 192 246 200V250M34 226H246M58 192V178H124V192M156 192V178H222V192" /></>,
  bath: <><path className="ww-frost" d="M84 34H196V92H84Z" /><path d="M84 34H196V92H84Z" /><path className="ww-thing" d="M40 196H240Q236 246 206 246H74Q44 246 40 196ZM62 196V166Q62 154 74 154Q84 154 84 166" /></>,
  living: <><path className="ww-glass" d="M74 40H206V170H74ZM24 40H62V170H24ZM218 40H256V170H218Z" /><path d="M24 105H62M218 105H256" /><path className="ww-thing" d="M60 250V216Q60 208 70 208H210Q220 208 220 216V250ZM60 230H220M82 208V192H198V208" /></>,
};

export default function WindowsPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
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
          <ul className="wr-panes">{W.signs.items.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="rm" aria-labelledby="wr-rooms">
        <div className="container">
          <Head s={W.rooms} id="wr-rooms" ghost="Rooms" />
          <ul className="wr-rooms">
            {W.rooms.items.map((r) => <li key={r.id}><svg viewBox="0 0 280 260" fill="none" aria-hidden="true">{ROOM[r.id]}</svg><h3>{r.name}</h3><p>{r.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="wr-sides">
        <div className="container">
          <Head s={W.sides} id="wr-sides" ghost="Inside" />
          <div className="wr-sides">
            {[W.sides.out, W.sides.in].map((s) => <div key={s.title}><h3>{s.title}</h3><ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul></div>)}
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="wr-label">
        <div className="container ep-two">
          <div className="wr-label">
            <h3>{W.label.sheet}</h3>
            <dl>{W.label.items.map((l) => <div key={l.name}><dt>{l.name}</dt><dd>{l.say}<b>{l.best}</b></dd></div>)}</dl>
          </div>
          <div>
            <Head s={W.label} id="wr-label" left ghost="Label" />
            <h3 className="wr-brands">{W.label.brandsTitle}</h3>
            <ul className="wr-brand-list">{W.label.brands.map((b) => <li key={b}>{b}</li>)}</ul>
            <p className="pt-p">{W.label.brandsText}</p>
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="wr-path">
        <div className="container">
          <Head s={W.path} id="wr-path" ghost="Steps" />
          <ol className="wr-first" role="list">{W.path.first.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol>
          <div className="wr-ways">
            {W.path.ways.map((w) => <div key={w.title}><h3>{w.title}</h3><ol role="list">{w.steps.map((s, i) => <li key={s}><span aria-hidden="true">{i + 3}</span>{s}</li>)}</ol></div>)}
          </div>
        </div>
      </section>

      <Questions s={W.faq} path={page.path} />
      <NextServices s={W.next} />
      <AreaCards s={W.areas} plain />
    </PageShell>
  );
}
