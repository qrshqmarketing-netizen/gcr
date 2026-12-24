import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { PAVERS } from '@/data/pavers';
import ArrowButton from './ArrowButton';
import GroundUp from './GroundUp';
import { CallLink } from './HomeSections';
import PaverPlanner from './PaverPlanner';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';

// The Pavers and Cement page (owner, December 22 2026), with parts only this job needs: a pattern you lay yourself, the lot from street to
// patio, the ground built up layer by layer, pavers against concrete, five favorite stones, and the steps as stepping stones in a lawn. Words
// in data/pavers.js; styles in the "Pavers and Cement page" block of app/globals.css.
const P = PAVERS;

export default function PaversPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <PaverPlanner />

      <section className="rm rm-what" aria-labelledby="pv-what">
        <div className="container ep-two">
          <div>
            <Head s={P.what} id="pv-what" left ghost="Stone" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="pc-photo"><Image src={P.what.image} alt={P.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pv-where">
        <div className="container ep-two">
          <svg className="pv-lot" viewBox="0 0 560 500" fill="none" aria-hidden="true">
            <defs>
              <pattern id="pv-tile" width="28" height="28" patternUnits="userSpaceOnUse"><path fill="#eadfc4" d="M0 0H28V28H0Z" /><path fill="#c98d6b" d="M1 1H27V13H1Z" /><path fill="#b97c5b" d="M-13 15H13V27H-13ZM15 15H41V27H15Z" /></pattern>
            </defs>
            <path fill="#cfdcc3" d="M0 0H560V440H0Z" /><path fill="#6b7074" d="M0 440H560V500H0Z" /><path stroke="#fff" strokeWidth="5" strokeDasharray="34 24" d="M10 472H550" />
            <path fill="url(#pv-tile)" stroke="#3c4246" strokeWidth="5" d="M330 270H490V440H330ZM150 270H206V340H330V392H150ZM70 30H390V112H70Z" />
            <path fill="#fff" stroke="#3c5164" strokeWidth="7" d="M70 112H500V270H70Z" /><path stroke="#3c5164" strokeWidth="4" d="M310 112V270" />
            <path stroke="#c99d62" strokeWidth="9" d="M340 270H480M158 270H198M150 112H300" />
            {[[36, 60], [528, 70], [34, 330], [96, 414], [528, 330]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="22" fill="#8fae83" />)}
            {[[410, 362], [178, 340], [228, 70]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="24" fill="#8a680d" stroke="#fff" strokeWidth="4" /><text x={x} y={y + 8}>{i + 1}</text></g>)}
          </svg>
          <div>
            <Head s={P.where} id="pv-where" left ghost="Home" />
            <ol className="fr-do">{P.where.items.map((w) => <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p></li>)}</ol>
            <p className="pt-more pv-left"><a href={P.where.link.href}>{P.where.link.label}</a></p>
          </div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="pv-layers">
        <div className="container">
          <Head s={P.layers} id="pv-layers" light />
          <GroundUp />
        </div>
      </section>

      <section className="rm" aria-labelledby="pv-versus">
        <div className="container">
          <Head s={P.versus} id="pv-versus" ghost="Versus" />
          <table className="pv-vs">
            <thead><tr><td />{P.versus.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {P.versus.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td data-label={P.versus.heads[0]}>{r.a}</td><td data-label={P.versus.heads[1]}>{r.b}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="pv-stones">
        <div className="container">
          <Head s={P.stones} id="pv-stones" ghost="Angelus" />
          <ul className="pv-stones">{P.stones.items.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ul>
          <p className="pc-note">{P.stones.end}</p>
          <p className="pt-more"><a href={P.stones.link.href}>{P.stones.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-wall pv-lawn" aria-labelledby="pv-steps">
        <div className="container">
          <Head s={P.steps} id="pv-steps" light />
          <ol className="pv-path" role="list">{P.steps.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="rm" aria-labelledby="pv-start">
        <div className="container ep-two">
          <div className="pc-photo"><Image src={P.start.image} alt={P.start.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
          <div>
            <Head s={P.start} id="pv-start" left ghost="Begin" />
            {P.start.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={P.faq} path={page.path} />
      <NextServices s={P.next} />
      <AreaCards path={page.path} s={P.areas} plain />
    </PageShell>
  );
}
