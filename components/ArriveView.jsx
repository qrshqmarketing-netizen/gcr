'use client';

import { useState } from 'react';
import { COMMERCIAL_PAINT } from '@/data/commercialPaint';

// A tired storefront seen from across the street, from the parking lot and at the door: the drawing moves closer each time
const A = COMMERCIAL_PAINT.arrive;
const ZOOM = { street: 'translate(0px, 0px) scale(1)', lot: 'translate(-300px, -250px) scale(1.9)', door: 'translate(-1235px, -1000px) scale(4.2)' };

export default function ArriveView() {
  const [view, setView] = useState(A.views[0]);
  return (
    <div className="cx-arrive">
      <svg viewBox="0 0 800 400" fill="none" aria-hidden="true">
        <g style={{ transform: ZOOM[view.id] }}>
          <path fill="#cbdbe1" d="M0 0H800V400H0Z" /><path fill="#a7aba8" d="M0 330H800V400H0Z" /><path stroke="#fff" strokeWidth="4" strokeDasharray="34 26" d="M0 372H800" />
          <path fill="#b8c2b0" d="M40 180H190V330H40ZM640 160H780V330H640Z" />
          <path fill="#d9cfb8" d="M200 150H620V330H200Z" /><path fill="#cabfa5" d="M200 150H620V168H200ZM220 210Q300 190 380 214T600 204V222Q500 240 400 226T220 232Z" />
          <path fill="#9a8a6d" d="M190 138H630V152H190Z" />
          <path fill="#7b6a4f" d="M330 168H490V196H330Z" /><text x="410" y="188">{A.sign}</text>
          <path fill="#efe9da" d="M232 224H346V304H232ZM474 224H588V304H474Z" /><path fill="#6f8f9f" d="M240 232H338V296H240ZM482 232H580V296H482Z" />
          <path fill="#8b7a58" fillOpacity=".55" d="M238 304H254L251 326L246 316L242 324ZM318 304H338L334 322L328 312L323 328ZM480 304H500L496 320L490 312L486 326ZM564 304H582L579 318L572 328Z" />
          <path fill="#efe9da" d="M378 214H442V330H378Z" /><path fill="#56686f" d="M384 220H436V330H384Z" /><path fill="#8fb0bd" d="M391 228H429V276H391Z" /><path stroke="#d9c27a" strokeWidth="3" strokeLinecap="round" d="M428 284V298" />
          {/* only readable up close: peeling frame, a crack, chips by the handle */}
          <path fill="#8a6b45" d="M378 252l3 5-1 7 2 6-4 4ZM439 262l3-3v19l-2-5ZM378 296l4 3-2 8 3 5-5 3ZM440 300l2-2v14l-3-4Z" /><path fill="#fff" d="M376 250l3 2-1 5-3-1ZM442 276l4 4-3 3Z" />
          <path stroke="#6f6147" strokeWidth="1.2" strokeLinejoin="round" d="M446 236L451 246L448 254L456 264L453 276L459 288M451 246L458 242M456 264L463 262" />
          <path fill="#8b7a58" fillOpacity=".5" d="M424 280l5 1 3 8-3 10-5-2-2-9Z" />
        </g>
      </svg>
      <fieldset className="lot-set">
        <legend>{A.label}</legend>
        <div>{A.views.map((v) => <label key={v.id}><input type="radio" name="cx-view" className="sr-only" checked={view.id === v.id} onChange={() => setView(v)} /><span>{v.name}</span></label>)}</div>
      </fieldset>
      <p aria-live="polite"><b>{view.see}</b> {view.text}</p>
    </div>
  );
}
