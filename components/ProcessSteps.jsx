import Image from '@/components/Img';
import { PROCESS } from '@/data/site';
import Accent from './Accent';

// The five remodel steps as a bento grid (owner, December 22 2026): every step has a text cell and a photo cell, and three cells are left
// empty on purpose. The cells are placed by name in globals.css ("Process bento"): t1-t5 text, p1-p5 photos, e1-e3 empty.
// Photos are cropped into tall or square cells, so `sizes` is the drawn width, not the cell's width.
const SIZES = [
  '(min-width: 1200px) 860px, (min-width: 810px) 80vw, 120vw',
  '(min-width: 1200px) 900px, (min-width: 810px) 66vw, 75vw',
  '(min-width: 1200px) 480px, (min-width: 810px) 50vw, 75vw',
  '(min-width: 1200px) 860px, (min-width: 810px) 80vw, 120vw',
  '(min-width: 1200px) 480px, (min-width: 810px) 66vw, 120vw',
];

export default function ProcessSteps() {
  return (
    <section className="process" aria-labelledby="process-title">
      <div className="container process-head">
        <p className="eyebrow center">{PROCESS.badge}</p>
        <h2 className="h2" id="process-title" data-ghost="Process"><Accent text={PROCESS.title} accent={PROCESS.accent} /></h2>
        <p className="lead">{PROCESS.text}</p>
      </div>
      <div className="container">
        <div className="bento">
          <ol className="bento-steps" role="list">
            {PROCESS.steps.map((s, i) => (
              <li key={s.title}>
                <div className="bento-photo" style={{ gridArea: `p${i + 1}` }} data-image-reveal="">
                  <Image src={s.image} alt={s.alt} fill sizes={SIZES[i]} quality={75} />
                </div>
                <div className={`bento-step${i === PROCESS.steps.length - 1 ? ' is-dark' : ''}`} style={{ gridArea: `t${i + 1}` }}>
                  <span className="bento-n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          {[1, 2, 3].map((n) => <span key={n} className="bento-empty" style={{ gridArea: `e${n}` }} aria-hidden="true" />)}
        </div>
      </div>
    </section>
  );
}
