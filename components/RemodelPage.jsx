import Image from 'next/image';
import { ESTIMATE, REVIEWS } from '@/data/site';
import { REMODEL } from '@/data/remodel';
import ArrowButton from './ArrowButton';
import { CallLink } from './HomeSections';
import RemodelIcon, { iconForPath } from './RemodelIcon';
import RoomPicker from './RoomPicker';
import { AreaCards, Head, NextServices, Questions } from './ServiceParts';
import { PageHero, PageShell } from './SubPage';
import { ArrowRight, Stars } from './icons';

// The Full Home Remodel page (owner, December 22 2026), laid out after roofreplacementca.com/roof-replacement/ with parts that only make
// sense for a remodel: a floor plan to mark up, whole home vs. room by room, one wall drawn in six steps, keep or change. Words in
// data/remodel.js; styles in the "Full Home Remodel page" block of app/globals.css.
const R = REMODEL;

// One wall, six drawings: each step keeps what the one before it built
const STUDS = [14, 46, 178, 210];
function WallDrawing({ step }) {
  const closed = step >= 4;
  return (
    <svg viewBox="0 0 240 170" fill="none" aria-hidden="true">
      <path className="w-line" d="M4 8H236V156H4ZM0 162H240" />
      {step === 0 ? (
        <>
          <path className="w-soft" d="M4 8H56L48 24L62 40L46 62L60 84L44 106L58 130L50 156H4ZM236 8H188L196 28L180 48L194 70L182 96L196 120L186 156H236Z" />
          <path className="w-new w-dash" d="M75 42H165V156H75Z" />
          <path className="w-line" d="M96 150L112 138L124 150L138 142L146 150" />
        </>
      ) : null}
      {step >= 1 && !closed ? (
        <>
          <path className={step === 1 ? 'w-new' : 'w-line'} d="M70 34H170V50H70ZM70 50H80V156H70ZM160 50H170V156H160Z" />
          {STUDS.map((x) => <path key={x} className={step === 1 ? 'w-new' : 'w-line'} d={`M${x} 14H${x + 10}V150H${x}Z`} />)}
          <path className="w-line" d="M4 14H236M4 150H70M170 150H236M100 14V34M130 14V34" />
        </>
      ) : null}
      {step === 2 || step === 3 ? (
        <>
          <path className={step === 2 ? 'w-new' : 'w-gold'} d="M35 156V96H62M35 96V24" />
          <path className={step === 2 ? 'w-new' : 'w-gold'} d="M199 14V70C199 82 192 82 192 92" />
          <rect className={step === 2 ? 'w-new' : 'w-gold'} x="190" y="92" width="16" height="20" />
          <path className={step === 2 ? 'w-new' : 'w-gold'} d="M195 98V104M201 98V104" />
        </>
      ) : null}
      {step === 3 ? (
        <>
          <circle className="w-badge" cx="120" cy="100" r="30" />
          <path className="w-check" d="M106 101L116 111L135 90" />
        </>
      ) : null}
      {closed ? <path className={step === 4 ? 'w-soft w-new-line' : 'w-soft'} d="M4 8H236V156H170V50H70V156H4Z" /> : null}
      {step === 4 ? (
        <>
          <path className="w-new" d="M14 20C22 28 6 36 14 44S6 60 14 68S6 84 14 92S6 108 14 116S6 132 14 140M26 20C34 28 18 36 26 44S18 60 26 68S18 84 26 92S18 108 26 116S18 132 26 140" />
          <path className="w-line" d="M40 8V156M120 8V50M204 8V156" />
          <path className="w-line w-dots" d="M48 20V146M62 20V146M178 20V146M196 20V146M212 20V146M228 20V146" />
        </>
      ) : null}
      {step === 5 ? (
        <>
          <path className="w-new" d="M8 112H66V118H8ZM12 118H62V156H12ZM37 118V156M174 112H232V118H174ZM178 118H228V156H178ZM203 118V156" />
          <path className="w-new" d="M12 22H62V74H12ZM37 22V74M178 22H228V74H178ZM203 22V74" />
          <path className="w-line" d="M8 87H66M8 100H66M22 74V87M44 74V87M32 87V100M54 87V100M22 100V112M44 100V112M174 87H232M174 100H232M190 74V87M212 74V87M200 87V100M190 100V112M212 100V112" />
          <path className="w-new w-lamp" d="M120 50V72M108 86A12 14 0 0 1 132 86Z" />
          <path className="w-line" d="M92 128H148V134H92ZM98 134V156M142 134V156" />
        </>
      ) : null}
    </svg>
  );
}

export default function RemodelPage({ page, crumbs, badge }) {
  const review = REVIEWS.items.find((r) => r.name === R.visit.review);
  return (
    <PageShell path={page.path}>
      <PageHero crumbs={crumbs} badge={badge} icon={iconForPath(page.path)} title={page.h1} text={page.description} image={page.image} imageAlt={page.imageAlt} />
      <RoomPicker />

      <section className="rm rm-what" aria-labelledby="rm-what">
        <div className="container welcome">
          <div>
            <Head s={R.what} id="rm-what" left ghost="Remodel" />
            {page.intro.map((b, i) => <p key={i} className={i ? undefined : 'ruled'}>{b.p}</p>)}
          </div>
          <div className="welcome-photo" data-image-reveal=""><Image src={R.what.image} alt={R.what.alt} fill sizes="(min-width: 1200px) 860px, (min-width: 810px) 70vw, 130vw" quality={75} /></div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="rm-compare">
        <div className="container">
          <Head s={R.compare} id="rm-compare" ghost="Compare" />
          <table className="versus" role="table">
            <thead role="rowgroup">
              <tr role="row"><td role="cell" /><th role="columnheader" scope="col">{R.compare.whole}</th><th role="columnheader" scope="col">{R.compare.single}</th></tr>
            </thead>
            <tbody role="rowgroup">
              {R.compare.rows.map((r) => (
                <tr role="row" key={r.name}>
                  <th role="rowheader" scope="row"><RemodelIcon name={r.icon} />{r.name}</th>
                  <td role="cell"><b aria-hidden="true">{R.compare.whole}</b>{r.whole}</td>
                  <td role="cell"><b aria-hidden="true">{R.compare.single}</b>{r.single}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="versus-note">
            {R.compare.note} {R.compare.links.map((l) => <a key={l.href} href={l.href}>{l.label}<ArrowRight /></a>)}
          </p>
        </div>
      </section>

      <section className="rm rm-wall" aria-labelledby="rm-wall">
        <div className="container">
          <Head s={R.wall} id="rm-wall" light />
          <ol className="wall-steps" role="list">
            {R.wall.steps.map((s, i) => (
              <li key={s.title} data-reveal="" data-reveal-delay={(i % 3) * 0.1}>
                <WallDrawing step={i} />
                <h3><span aria-hidden="true">{i + 1}</span>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rm" aria-labelledby="rm-keep">
        <div className="container keep">
          <div className="keep-photo" data-image-reveal=""><Image src={R.keep.image} alt={R.keep.alt} fill sizes="(min-width: 1200px) 1100px, (min-width: 810px) 90vw, 130vw" quality={75} /></div>
          <div>
            <Head s={R.keep} id="rm-keep" left ghost="Keep" />
            <div className="keep-lists">
              {R.keep.lists.map((l, i) => (
                <div key={l.title} className={i ? 'is-change' : undefined}>
                  <h3>{l.title}</h3>
                  <ul>{l.items.map((t) => <li key={t}><RemodelIcon name={i ? 'hammer' : 'check'} />{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rm rm-cream" aria-labelledby="rm-choose">
        <div className="container choose">
          <div className="choose-head">
            <Head s={R.choose} id="rm-choose" left ghost="Ask" />
            <div className="cta-row"><ArrowButton href={ESTIMATE.href} tone="gold">Get a free estimate</ArrowButton><CallLink /></div>
          </div>
          <dl className="choose-list">
            {R.choose.rows.map((r) => <div key={r.q} data-reveal=""><dt>{r.q}</dt><dd>{r.a}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="rm" aria-labelledby="rm-visit">
        <div className="container visit">
          <div>
            <Head s={R.visit} id="rm-visit" left ghost="Visit" />
            {review ? (
              <figure className="visit-review">
                <Stars />
                <blockquote>“{review.text}”</blockquote>
                <figcaption>{review.name}, Google review</figcaption>
              </figure>
            ) : null}
          </div>
          <div className="clipboard" data-reveal="">
            <h3>{R.visit.card}</h3>
            <ul>{R.visit.items.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <AreaCards s={R.areas} />
      <Questions s={R.faq} path={page.path} />
      <NextServices s={R.next} />
    </PageShell>
  );
}
