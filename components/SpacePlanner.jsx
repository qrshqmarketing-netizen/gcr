'use client';

import { useState } from 'react';
import { ESTIMATE } from '@/data/site';
import { COMMERCIAL_REMODEL } from '@/data/commercialRemodel';
import Accent from './Accent';
import ArrowButton from './ArrowButton';

// The Commercial Remodeling page's planner: a floor plan of the business with its problem drawn on it. Once something is picked the button
// carries it to the estimate steps (EstimateStepper reads ?building=, as the commercial painting page does).
const P = COMMERCIAL_REMODEL.planner;

const Bed = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path fill="#fff" stroke="#8b969c" strokeWidth="2" d="M0 0H44V52H0Z" /><path fill="#dbe4e8" d="M5 4H20V14H5ZM24 4H39V14H24Z" /><path fill="#6f93a3" d="M0 22H44V52H0Z" /></g>;
const Desk = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path fill="#c99d62" d="M0 0H52V26H0Z" /><path fill="#3c5164" d="M16 5H36V11H16Z" /><circle cx="26" cy="38" r="8" fill="#6f93a3" /></g>;
const Table = ({ x, y }) => <g transform={`translate(${x} ${y})`}><circle r="17" fill="#c99d62" />{[[-25, 0], [25, 0], [0, -25], [0, 25]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="7" fill="#6f93a3" />)}</g>;
const W = { stroke: '#3c3c3b', strokeWidth: 6 };

const PLAN = {
  office: <><Desk x={64} y={62} /><Desk x={130} y={62} /><Desk x={64} y={122} /><Desk x={130} y={122} /><Desk x={64} y={182} /><Desk x={130} y={182} /><path {...W} d="M226 40V110M226 150H370" /><path fill="#c99d62" d="M262 74H336V112H262Z" />{[272, 299, 326].map((x) => <g key={x}><circle cx={x} cy="63" r="7" fill="#6f93a3" /><circle cx={x} cy="123" r="7" fill="#6f93a3" /></g>)}<path fill="#8a6a35" d="M262 176H350V194H262Z" /><path fill="#6f93a3" d="M300 218H350V242H300Z" /></>,
  restaurant: <><path {...W} d="M40 112H150M196 112H370" /><path fill="#aeb9be" d="M52 52H210V74H52ZM232 52H358V74H232Z" /><path fill="#3c3c3b" d="M244 56H262V70H244ZM270 56H288V70H270Z" /><path fill="#8a6a35" d="M330 132H352V246H330Z" />{[146, 172, 198, 224].map((y) => <circle key={y} cx="314" cy={y} r="7" fill="#6f93a3" />)}<Table x={92} y={160} /><Table x={172} y={160} /><Table x={92} y={224} /><Table x={172} y={224} /><Table x={248} y={192} /></>,
  hotel: <><path {...W} d="M40 126H76M106 126H186M216 126H296M326 126H370M40 172H76M106 172H186M216 172H296M326 172H370M150 40V126M260 40V126M150 172V260M260 172V260" /><path fill="#c9694a" fillOpacity=".55" d="M43 136H367V162H43Z" />{[84, 194, 304].map((x) => <g key={x}><Bed x={x} y={52} /><Bed x={x} y={198} /><path fill="#cfe0e6" d={`M${x - 32} 52h22v26h-22ZM${x - 32} 224h22v26h-22Z`} /></g>)}</>,
  apartments: <><path {...W} d="M205 40V126M205 172V260M40 126H90M124 126H280M314 126H370M40 172H90M124 172H280M314 172H370" /><path fill="#ddd3bd" d="M43 129H367V169H43Z" />{[[0, 0], [165, 0], [0, 146], [165, 146]].map(([x, y]) => <g key={`${x}${y}`} transform={`translate(${x} ${y})`}><Bed x={54} y={50} /><path fill="#8a6a35" d="M116 48H194V62H116Z" /><path fill="#6f93a3" d="M140 82H190V102H140Z" /></g>)}</>,
};

const CROWD = [[70, 108], [106, 174], [128, 110], [160, 176], [196, 106], [198, 148], [214, 212], [236, 130], [252, 232], [282, 150], [288, 206], [314, 142], [346, 210], [342, 120], [120, 246], [60, 168]];
const WHY = {
  room: CROWD.map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="13" ry="7" fill={['#b9543a', '#d98a2b', '#8a3f5c'][i % 3]} /><circle cx={x} cy={y} r="6" fill="#3a2a20" /></g>),
  slow: <><path stroke="#b9341f" strokeWidth="5" strokeDasharray="11 8" strokeLinejoin="round" d="M66 244L118 88L186 238L216 92L92 150L290 226L240 142L346 96L282 244L200 206" /><circle cx="66" cy="244" r="9" fill="#b9341f" /><path fill="#b9341f" d="M192 198L216 204L200 222Z" /></>,
  dated: <><path fill="#75582a" fillOpacity=".42" d="M43 43H367V257H43Z" /><g fill="#4a3718" fillOpacity=".4"><path d="M60 230Q100 206 140 236T120 256H50ZM250 44Q300 40 330 62T290 92Q246 84 250 44Z" /></g></>,
  grow: <><path fill="#e6c26a" fillOpacity=".3" stroke="#e6c26a" strokeWidth="5" strokeDasharray="12 9" d="M374 40H458V260H374Z" /><path stroke="#e6c26a" strokeWidth="8" strokeLinecap="round" d="M400 150H434M417 133V167" /></>,
};

export default function SpacePlanner() {
  const [type, setType] = useState(P.types[0]);
  const [why, setWhy] = useState(P.why[0]);
  const [touched, setTouched] = useState(false);
  const note = `${type.name.toLowerCase()}; ${why.name.toLowerCase()}; remodeling`;
  const query = new URLSearchParams({ service: 'Commercial project', ...(touched ? { building: note } : {}) });
  const group = (name, label, options, value, set) => (
    <fieldset className="lot-set">
      <legend>{label}</legend>
      <div>
        {options.map((o) => <label key={o.id}><input type="radio" name={name} className="sr-only" checked={value.id === o.id} onChange={() => { set(o); setTouched(true); }} /><span>{o.name}</span></label>)}
      </div>
    </fieldset>
  );
  return (
    <section className="planner lot" aria-labelledby="cm-planner">
      <div className="container lot-grid">
        <div className="lot-copy">
          <p className="eyebrow light">{P.badge}</p>
          <h2 className="h2" id="cm-planner"><Accent text={P.title} accent={P.accent} /></h2>
          <p className="lot-text">{P.text}</p>
          {group('cm-type', P.typeLabel, P.types, type, setType)}
          {group('cm-why', P.whyLabel, P.why, why, setWhy)}
        </div>
        <div className="lot-plan">
          <svg viewBox="0 0 480 300" fill="none" aria-hidden="true">
            <path fill="#5b6a5c" d="M0 0H480V300H0Z" /><path fill="#f3ead6" stroke="#3c3c3b" strokeWidth="8" d="M40 40H370V260H40Z" />
            {PLAN[type.id]}<path stroke="#f3ead6" strokeWidth="9" d="M190 260H230" />{WHY[why.id]}
          </svg>
          <p aria-live="polite">{why.text}</p>
        </div>
      </div>
      <div className="planner-go"><ArrowButton href={`${ESTIMATE.href}?${query}`} tone="gold">{P.button}</ArrowButton></div>
    </section>
  );
}
