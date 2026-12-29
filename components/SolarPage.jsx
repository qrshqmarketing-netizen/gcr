import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { SOLAR } from '@/data/solar';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SolarDay from './SolarDay';
import SolarPlanner from './SolarPlanner';
import { PageHero, PageShell } from './SubPage';

// The Solar Panels page (owner, December 22 2026), with parts only this job needs: your roof from above, one sunny day with and without a
// battery, the roof under the panels, a raised rack beside a low panel, a street in an outage, an electric bill, the steps as the cells of
// one panel and a year of washes. Words in data/solar.js; styles in the "Solar Panels page" block of app/globals.css.
const S = SOLAR;

// Rows of shingles: whole, worn (some faded) and failing (some missing)
const WORN = { good: [[], []], worn: [[3, 9, 16, 22], []], done: [[1, 5, 12, 19, 24], [3, 9, 10, 16, 22]] };
const Shingles = ({ state }) => (
  <svg viewBox="0 0 400 200" aria-hidden="true">
    <path fill="#2f2620" d="M0 0H400V200H0Z" />
    {Array.from({ length: 28 }, (_, i) => {
      const [faded, gone] = WORN[state];
      const row = Math.floor(i / 7);
      if (gone.includes(i)) return null;
      return <rect key={i} x={(i % 7) * 66 - (row % 2) * 33 + 1.5} y={row * 50 + 1.5} width="63" height="47" fill={faded.includes(i) ? '#a39a8d' : ['#565c61', '#4c5257', '#616870'][(i * 5) % 3]} />;
    })}
  </svg>
);

// A cut through the edge of the roof, seen from the side
const Profile = ({ id }) => (
  <svg viewBox="0 0 480 220" fill="none" aria-hidden="true">
    <path fill="#cfe0e6" d="M0 0H480V220H0Z" /><path fill="#efe8d8" d="M96 186H480V220H96Z" /><path fill="#565c61" d="M40 196L480 66V92L48 220Z" />
    {id === 'rack'
      ? <><path stroke="#a9b2b6" strokeWidth="7" d="M128 170V112M250 134V76M372 98V40" /><path stroke="#a9b2b6" strokeWidth="6" d="M104 124L420 30" /><path fill="#16294a" stroke="#6f8fc0" strokeWidth="2" d="M92 114L428 14L432 26L96 126Z" /></>
      : <><path fill="#16294a" stroke="#6f8fc0" strokeWidth="2" d="M96 164L428 66L431 77L99 175Z" /><path fill="#101820" d="M84 168L98 164L104 178L86 183Z" /></>}
  </svg>
);

// A street in an outage: one house has its lights on and a battery on the wall
const Street = () => (
  <svg className="sl-street" viewBox="0 0 1200 300" fill="none" aria-hidden="true">
    {[[60, 30], [210, 70], [400, 24], [560, 60], [760, 28], [930, 74], [1110, 36]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill="#fff" />)}
    <path fill="#0c121c" d="M0 268H1200V300H0Z" />
    {[0, 1, 2, 3, 4].map((i) => {
      const x = 30 + i * 236;
      const on = i === 2;
      return (
        <g key={i} transform={`translate(${x} 0)`}>
          {on ? <ellipse cx="98" cy="262" rx="150" ry="22" fill="#ffdf8c" fillOpacity=".26" /> : null}
          <path fill={on ? '#efe8d8' : '#28334a'} d="M16 164H180V268H16Z" /><path fill={on ? '#565c61' : '#1c2538'} d="M-4 168L40 98H156L200 168Z" />
          {on ? <path fill="#16294a" stroke="#8fb0e0" strokeWidth="2" d="M52 108H76L72 152H40ZM80 108H106L108 152H76ZM110 108H142L156 152H112Z" /> : null}
          <path fill={on ? '#ffd873' : '#141c2b'} d="M34 188H66V220H34ZM128 188H160V220H128Z" /><path fill={on ? '#8a5a33' : '#141c2b'} d="M82 206H114V268H82Z" />
          {on ? <rect x="186" y="214" width="26" height="46" rx="4" fill="#fff" /> : null}
        </g>
      );
    })}
  </svg>
);

export default function SolarPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <SolarPlanner />

      <section className="rm rm-what" aria-labelledby="sl-what">
        <div className="container ep-two">
          <div>
            <Head s={S.what} id="sl-what" left ghost="Solar" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="pc-photo"><Image src={S.what.image} alt={S.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="sl-day">
        <div className="container">
          <Head s={S.day} id="sl-day" light />
          <SolarDay />
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sl-roof">
        <div className="container">
          <Head s={S.roof} id="sl-roof" ghost="Roof" />
          <ul className="sl-shingles">{S.roof.items.map((r) => <li key={r.id}><Shingles state={r.id} /><h3>{r.title}</h3><p>{r.text}</p></li>)}</ul>
          <p className="pt-more"><a href={S.roof.link.href}>{S.roof.link.label}</a></p>
        </div>
      </section>

      <section className="rm" aria-labelledby="sl-look">
        <div className="container">
          <Head s={S.look} id="sl-look" ghost="Low" />
          <ul className="pc-ground">{S.look.items.map((l) => <li key={l.id}><Profile id={l.id} /><h3>{l.title}</h3><p>{l.text}</p></li>)}</ul>
        </div>
      </section>

      <section className="rm rm-wall sl-dark" aria-labelledby="sl-outage">
        <div className="container">
          <Head s={S.outage} id="sl-outage" light />
          <Street />
          <p className="pt-more pc-more"><a href={S.outage.link.href}>{S.outage.link.label}</a></p>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sl-bill">
        <div className="container ep-two">
          <div className="sl-bill" aria-hidden="true">
            <p>{S.bill.head}</p>
            <div><i>1</i><span className="wide" /><b>kWh</b></div>
            <div className="bars"><i>2</i>{[34, 30, 32, 38, 48, 66, 88, 96, 80, 52, 36, 38].map((h, i) => <span key={i} className={h > 79 ? 'top' : undefined} style={{ height: `${h}%` }} />)}</div>
            <div><i>3</i><span /><span className="short" /></div>
            <div className="memo"><i>4</i><svg viewBox="0 0 200 60" fill="none"><path fill="#3c5164" d="M20 42Q20 30 34 28L50 14H86L104 28Q118 30 118 42Z" /><circle cx="42" cy="44" r="9" fill="#26282a" /><circle cx="96" cy="44" r="9" fill="#26282a" /><path stroke="#8a680d" strokeWidth="4" strokeLinecap="round" d="M118 36H140V20H158" /><path fill="#8a680d" d="M158 10H180V30H158Z" /></svg></div>
          </div>
          <div>
            <Head s={S.bill} id="sl-bill" left ghost="Bill" />
            <ol className="fr-do">{S.bill.items.map((b) => <li key={b.id}><h3>{b.title}</h3><p>{b.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="sl-steps">
        <div className="container">
          <Head s={S.steps} id="sl-steps" ghost="Switch" />
          <ol className="sl-cells" role="list">{S.steps.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sl-care">
        <div className="container ep-two">
          <div>
            <Head s={S.care} id="sl-care" left ghost="Care" />
            {S.care.paras.map((t) => <p key={t} className="pt-p">{t}</p>)}
            <div className="cta-row ep-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Free Consultation</ArrowButton><CallLink /></div>
          </div>
          <div className="sl-year" aria-hidden="true">
            <p>{S.care.caption}</p>
            <ul>{S.care.months.map((m, i) => <li key={m} className={S.care.wash.includes(i) ? 'on' : undefined}>{m}{S.care.wash.includes(i) ? <svg viewBox="0 0 24 30"><path fill="#4f8fb0" d="M12 1Q23 15 23 20A11 9 0 0 1 1 20Q1 15 12 1Z" /></svg> : null}</li>)}</ul>
          </div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={S.faq} path={page.path} />
      <NextServices s={S.next} path={page.path} />
      <AreaCards path={page.path} s={S.areas} plain />
    </PageShell>
  );
}
