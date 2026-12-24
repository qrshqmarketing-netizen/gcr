import Image from 'next/image';
import { ESTIMATE } from '@/data/site';
import { SIDING } from '@/data/siding';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import { iconForPath } from './RemodelIcon';
import ServiceGallery from './ServiceGallery';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import SidingPlanner from './SidingPlanner';
import SidingSwap from './SidingSwap';
import { PageHero, PageShell } from './SubPage';

// The Siding Replacement page (owner, December 22 2026), with parts only this job needs: your wall and what's wrong with it, one house in
// vinyl or stucco, a panel swapped beside a crack patched, the wall opened up, a lap around the house, what goes first when windows and paint
// are due too, and the steps as lapped boards. Words in data/siding.js; styles in the "Siding Replacement page" block of app/globals.css.
const S = SIDING;

// Three small drawings a row: the damage, the wall open, the fix
const LAPS = [0, 1, 2, 3].map((i) => <path key={i} fill={i % 2 ? '#9fb8bd' : '#a9c0c4'} stroke="#7f9ba1" strokeWidth="3" d={`M0 ${i * 45}H240V${i * 45 + 45}H0Z`} />);
const SPECKS = Array.from({ length: 46 }, (_, i) => <circle key={i} cx={(i * i * 31 + i * 17) % 240} cy={(i * 4) % 180} r="2.4" fill="#d3c096" />);
const HOLE = 'M84 56L122 40L168 58L176 98L142 132L98 122L74 92Z';
const FIX = {
  vinyl: [
    <>{LAPS}<path stroke="#4a3a2c" strokeWidth="4" d="M70 90L92 104L88 118L112 135M156 90L148 112L164 135" /></>,
    <>{LAPS}<path fill="#b98b5a" d="M0 90H240V135H0Z" /><path stroke="#946b41" strokeWidth="3" d="M60 90V135M120 90V135M180 90V135" /></>,
    <>{LAPS}<path fill="#c3d6d9" stroke="#c9961a" strokeWidth="4" d="M2 90H238V135H2Z" /></>,
  ],
  stucco: [
    <><path fill="#ecdcb9" d="M0 0H240V180H0Z" />{SPECKS}<path stroke="#4a3a2c" strokeWidth="4" strokeLinejoin="round" d="M60 0L82 38L74 66L116 88L124 124L164 140L176 180M116 88L152 72L170 40" /></>,
    <><path fill="#ecdcb9" d="M0 0H240V180H0Z" />{SPECKS}<path fill="#b98b5a" stroke="#8a6b45" strokeWidth="3" d={HOLE} /><path stroke="#6d7478" strokeWidth="2" d="M92 64L160 108M84 88L134 124M112 48L172 86M160 62L92 112M172 92L128 126M128 46L80 82" /></>,
    <><path fill="#ecdcb9" d="M0 0H240V180H0Z" />{SPECKS}<path fill="#f3e6c8" stroke="#c9961a" strokeWidth="4" d={HOLE} /><path stroke="#d3c096" strokeWidth="4" strokeLinecap="round" d="M100 80Q124 66 150 80M96 102Q124 88 156 104" /></>,
  ],
};

export default function SidingPage({ page, crumbs, badge }) {
  return (
    <PageShell path={page.path}>
      <PageHero path={page.path} crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <SidingPlanner />

      <section className="rm rm-what" aria-labelledby="sd-what">
        <div className="container ep-two">
          <div>
            <Head s={S.what} id="sd-what" left ghost="Siding" />
            {page.intro.map((b, i) => <p key={i} className={i ? 'pt-p' : 'pt-p ruled'}>{b.p}</p>)}
          </div>
          <div className="pc-photo"><Image src={S.what.image} alt={S.what.alt} fill sizes="(min-width: 1200px) 620px, 100vw" quality={80} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sd-swap">
        <div className="container">
          <Head s={S.swap} id="sd-swap" ghost="Choose" />
          <SidingSwap />
          <table className="pv-vs sd-vs">
            <thead><tr><td />{S.swap.heads.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>
              {S.swap.rows.map((r) => <tr key={r.name}><th scope="row">{r.name}</th><td data-label={S.swap.heads[0]}>{r.a}</td><td data-label={S.swap.heads[1]}>{r.b}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rm" aria-labelledby="sd-fix">
        <div className="container">
          <Head s={S.fix} id="sd-fix" ghost="Mend" />
          {S.fix.items.map((f) => (
            <div className="sd-fix" key={f.id}>
              <h3>{f.title}</h3>
              <ol role="list">{f.steps.map((t, i) => <li key={t}><svg viewBox="0 0 240 180" fill="none" aria-hidden="true">{FIX[f.id][i]}</svg><p>{t}</p></li>)}</ol>
            </div>
          ))}
          <p className="pc-note">{S.fix.note}</p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="sd-behind">
        <div className="container ep-two">
          <div>
            <Head s={S.behind} id="sd-behind" light left />
            <ol className="sd-behind" role="list">{S.behind.items.map((b, i) => <li key={b.title}><span aria-hidden="true">{i + 1}</span><div><h3>{b.title}</h3><p>{b.text}</p></div></li>)}</ol>
          </div>
          <svg className="sd-open" viewBox="0 0 560 460" fill="none" aria-hidden="true">
            <path fill="#c79a66" d="M0 0H560V460H0Z" /><path stroke="#a67b4a" strokeWidth="3" d="M0 92H560M0 184H560M0 276H560M0 368H560M140 0V92M330 92V184M90 184V276M260 276V368M120 368V460" />
            <path fill="#5f4a30" fillOpacity=".55" d="M66 300Q100 262 142 290T206 330Q214 392 160 398T72 372Q40 336 66 300Z" />
            <path fill="#e7ecee" d="M250 0H560V460H214L236 380L222 300L256 220L238 120Z" /><path stroke="#c5ced2" strokeWidth="3" d="M246 70H560M244 170H560M232 280H560M226 390H560" />
            <path stroke="#8a9499" strokeWidth="4" d="M286 196L304 216L296 236L320 254" />
            <path fill="#a9c0c4" d="M400 0H560V460H376V400H392V340H376V280H396V220H380V160H398V100H382V40H400Z" />{Array.from({ length: 8 }, (_, i) => <path key={i} fill="#7f9ba1" d={`M${i % 2 ? 392 : 382} ${i * 60 + 34}H560V${i * 60 + 41}H${i % 2 ? 392 : 382}Z`} />)}
            <path fill="#fff" d="M452 130H560V320H452Z" /><path fill="#3c5164" d="M468 146H560V304H468Z" /><path stroke="#c9961a" strokeWidth="6" strokeDasharray="12 9" d="M560 126H448V324H560" />
            {[[330, 130], [132, 340], [448, 352]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="22" fill="#8a680d" stroke="#fff" strokeWidth="4" /><text x={x} y={y + 7}>{i + 1}</text></g>)}
          </svg>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sd-walk">
        <div className="container ep-two">
          <svg className="sd-lap" viewBox="0 0 560 440" fill="none" aria-hidden="true">
            <path fill="#dcebf0" d="M0 0H560V440H0Z" /><path fill="#b9cba9" d="M0 366H560V440H0Z" />
            <path stroke="#c9961a" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 14" d="M40 402Q280 456 520 402" /><path fill="#c9961a" d="M512 388L540 396L518 416Z" />
            <path fill="#f3ead3" d="M100 176H460V366H100Z" />{Array.from({ length: 9 }, (_, i) => <path key={i} stroke="#d9ccaa" strokeWidth="3" d={`M100 ${196 + i * 20}H460`} />)}
            <path fill="#565c61" d="M64 176L166 66H394L496 176Z" /><path fill="#fff" d="M60 172H500V186H60ZM96 186H110V366H96ZM450 186H464V366H450Z" />
            <path fill="#fff" d="M146 216H254V306H146Z" /><path fill="#3c5164" d="M156 226H196V296H156ZM204 226H244V296H204Z" /><path fill="#8a5a33" d="M316 232H378V366H316Z" />
            <g fill="#7f9a6b"><circle cx="420" cy="360" r="22" /><circle cx="140" cy="364" r="18" /><circle cx="166" cy="362" r="22" /></g>
            {[[280, 178], [254, 216], [458, 268], [214, 366]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="20" fill="#8a680d" stroke="#fff" strokeWidth="4" /><text x={x} y={y + 7}>{i + 1}</text></g>)}
          </svg>
          <div>
            <Head s={S.walk} id="sd-walk" left ghost="Look" />
            <ol className="fr-do">{S.walk.items.map((w) => <li key={w.title}><h3>{w.title}</h3><p>{w.text}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <section className="rm" aria-labelledby="sd-order">
        <div className="container">
          <Head s={S.order} id="sd-order" ghost="Order" />
          <ol className="sd-order" role="list">
            {S.order.items.map((o, i) => (
              <li key={o.title}>
                <svg viewBox="0 0 360 220" fill="none" aria-hidden="true">
                  {i ? <><path fill="#a9c0c4" d="M0 0H360V220H0Z" />{Array.from({ length: 8 }, (_, n) => <path key={n} fill="#7f9ba1" d={`M0 ${n * 28 + 23}H360V${n * 28 + 28}H0Z`} />)}</> : <><path fill="#e7ecee" d="M0 0H360V220H0Z" /><path stroke="#c5ced2" strokeWidth="3" d="M0 54H360M0 110H360M0 166H360" /></>}
                  <path fill={i > 1 ? '#8a3f2c' : '#fff'} d="M108 36H252V178H108Z" /><path fill="#3c5164" d="M122 50H176V164H122ZM184 50H238V164H184Z" />
                  {i > 1 ? <><path fill="#8a3f2c" d="M98 176H262V190H98Z" /><path stroke="#c99d62" strokeWidth="13" strokeLinecap="round" d="M322 210L292 178" /><path fill="#59636a" d="M282 156L302 176L288 190L268 170Z" /><path fill="#8a3f2c" d="M282 156L268 170L254 162L272 144Z" /></> : null}
                </svg>
                <span aria-hidden="true">{i + 1}</span><h3>{o.title}</h3><p>{o.text}</p>
                {o.href ? <a href={o.href}>{o.label}</a> : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="sd-steps">
        <div className="container">
          <Head s={S.steps} id="sd-steps" ghost="Boards" />
          <ol className="sd-laps" role="list">{S.steps.items.map((s, i) => <li key={s.title}><span aria-hidden="true">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          <p className="pc-note">{S.steps.cta}</p>
          <div className="cta-row ep-cta sd-cta"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
        </div>
      </section>

      <ServiceGallery path={page.path} />
      <Questions s={S.faq} path={page.path} />
      <NextServices s={S.next} />
      <AreaCards path={page.path} s={S.areas} plain />
    </PageShell>
  );
}
