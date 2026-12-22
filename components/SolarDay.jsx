'use client';

import { useState } from 'react';
import { SOLAR } from '@/data/solar';

// One sunny day: the slider moves the sun, and the lines show what feeds the house and where extra power goes, with or without a battery
const D = SOLAR.day;
const SKY = ['#d9a985', '#9cc3d4', '#83b7d0', '#93bccd', '#d28f68', '#22304a', '#141d2e'];
const LINE = { sun: 'M360 150V236', battery: 'M212 262H300', grid: 'M560 262H422' };
const OUT = { battery: 'M300 176H168V212', grid: 'M430 176H604V158' };

export default function SolarDay() {
  const [n, setN] = useState(2);
  const [battery, setBattery] = useState(true);
  const hour = D.hours[n];
  const s = battery ? hour.with : hour.without;
  const night = n > 4;
  const angle = Math.PI * (1 - (n + 0.35) / 4.7);
  return (
    <div className="sl-day">
      <svg viewBox="0 0 720 360" fill="none" aria-hidden="true">
        <path fill={SKY[n]} d="M0 0H720V360H0Z" />
        {night ? <><path fill="#f4ecd2" d="M584 34A27 27 0 1 0 610 74A22 22 0 0 1 584 34Z" />{[[70, 50], [160, 90], [250, 36], [420, 54], [500, 100], [660, 120]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.6" fill="#fff" />)}</>
          : <circle cx={360 + 310 * Math.cos(angle)} cy={215 - 180 * Math.sin(angle)} r="26" fill="#f6cf62" />}
        <path fill={night ? '#26331f' : '#6f8a62'} d="M0 306H720V360H0Z" />
        <path fill={night ? '#8d877a' : '#efe8d8'} d="M262 190H458V306H262Z" /><path fill="#41474c" d="M236 196L286 110H434L484 196Z" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} fill="#16294a" stroke={s.from.includes('sun') ? '#f6cf62' : '#6f8fc0'} strokeWidth="2" d={`M${292 + i * 27} 122h25l${(i - 1) * 3} 52h-${31}Z`} />)}
        <path fill={night || n === 4 || n === 0 ? '#ffdf8c' : '#bcd3dc'} d="M280 226H316V262H280ZM406 226H442V262H406Z" /><path fill="#7a4b2b" d="M340 240H380V306H340Z" />
        {/* the pole and wire to the grid */}
        <path stroke={night ? '#a08a70' : '#5d4630'} strokeWidth="9" d="M604 128V306M574 146H634" /><path stroke={night ? '#a08a70' : '#5d4630'} strokeWidth="3" d="M634 146Q680 164 720 150M574 146Q520 172 470 184" />
        <text x="604" y="336">{D.names.grid}</text>
        {battery ? <><rect x="124" y="212" width="88" height="94" rx="10" fill="#fff" stroke="#8b969c" strokeWidth="3" /><rect x="138" y={292 - 0.64 * s.level} width="60" height={0.64 * s.level} fill="#4c9a5b" /><rect x="138" y="228" width="60" height="64" stroke="#8b969c" strokeWidth="2" /><text x="168" y="336">{D.names.battery}</text></> : null}
        {s.from.map((k) => <path key={k} className="sl-flow" d={LINE[k]} />)}
        {s.to.map((k) => <path key={k} className="sl-flow out" d={OUT[k]} />)}
      </svg>
      <div className="sl-controls">
        <p aria-live="polite"><b>{hour.name}</b> {s.text}</p>
        <label className="pt-range">
          <span className="sr-only">{D.label}</span>
          <input type="range" min="0" max="6" value={n} aria-valuetext={hour.name} onChange={(e) => setN(Number(e.target.value))} />
          <span className="pt-ends" aria-hidden="true"><span>{D.hours[0].name}</span><span>{D.hours[6].name}</span></span>
        </label>
        <fieldset className="lot-set">
          <legend>{D.batteryLabel}</legend>
          <div>{[true, false].map((b) => <label key={String(b)}><input type="radio" name="sl-battery" className="sr-only" checked={battery === b} onChange={() => setBattery(b)} /><span>{b ? D.battery : D.none}</span></label>)}</div>
        </fieldset>
        <p className="pt-note">{D.note}</p>
      </div>
    </div>
  );
}
