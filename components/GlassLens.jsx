'use client';

import { useEffect, useRef, useState } from 'react';
import { afterLoad } from '@/lib/wake';

const RIM = 30; // how far in from the edge the glass curves, in px
const BEND = 84; // the strongest pull at the very edge, in px (both ways of the map together)

// A pane of clear liquid glass behind its parent's content (owner, December 30 2026: "clear glass", no frost, no white). A lens map is drawn for the pane's exact size:
// near the rounded rim the photo behind is pulled in and squeezed the way a thick glass edge does, the middle magnifies it slightly, and the three colors bend by slightly
// different amounts, which gives the rim its thin rainbow. Chrome and Edge bend the page; other browsers show the pane's bright edges only. The parent must not be animated
// with opacity or filter (that hides the page from the glass). Styles: .glass-lens at the end of app/globals.css.
export default function GlassLens({ id, radius = 18 }) {
  const ref = useRef(null);
  const [lens, setLens] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!window.chrome && !/Chrome\//.test(navigator.userAgent)) return undefined; // only Chrome and Edge can bend the page behind it
    let gone = false, run = 0;
    const draw = async () => {
      const mine = ++run;
      const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
      if (!w || !h) return;
      const c = document.createElement('canvas'); const q = Math.min(2, window.devicePixelRatio || 1), cw = Math.round(w * q), ch = Math.round(h * q); // the map is as fine as the screen, or the bend shows steps
      c.width = cw; c.height = ch;
      const g = c.getContext('2d'), img = g.createImageData(cw, ch), rim = Math.min(RIM, h / 2);
      const sd = (x, y, a = radius) => { const qx = Math.abs(x - w / 2) - w / 2 + a, qy = Math.abs(y - h / 2) - h / 2 + a; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - a; };
      const round = h / 2; // the direction of the bend turns evenly round the ends, so the corners show no crease
      let slice = performance.now();
      for (let y = 0; y < ch; y += 1) {
       if (performance.now() - slice > 6) { await new Promise((r) => setTimeout(r)); if (gone || mine !== run) return; slice = performance.now(); } // a few rows at a time, so the page never stutters
       for (let x = 0; x < cw; x += 1) {
        const px = (x + 0.5) / q, py = (y + 0.5) / q, d = Math.max(0, -sd(px, py)), t = Math.max(0, 1 - d / rim);
        let nx = sd(px + 1, py, round) - sd(px - 1, py, round), ny = sd(px, py + 1, round) - sd(px, py - 1, round); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
        const k = 1 - Math.sqrt(Math.max(0, 1 - t * t)); // a round edge: gentle at first, steep at the rim
        const dx = -nx * k * 0.5, dy = -ny * k * 0.5 - ((py - h / 2) / BEND) * 0.14 * (1 - t);
        const i = (y * cw + x) * 4;
        img.data[i] = 128 + 255 * Math.max(-0.5, Math.min(0.498, dx)); img.data[i + 1] = 128 + 255 * Math.max(-0.5, Math.min(0.498, dy)); img.data[i + 2] = 128; img.data[i + 3] = 255;
       }
      }
      g.putImageData(img, 0, 0);
      setLens({ w, h, map: c.toDataURL() });
    };
    let t;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(draw, 120); }); // also draws it the first time
    afterLoad().then(() => { if (!gone) ro.observe(el); });
    return () => { gone = true; clearTimeout(t); ro.disconnect(); };
  }, [radius]);

  const pass = (name, scale, keep) => [
    <feDisplacementMap key={name} in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result={`${name}0`} />,
    <feColorMatrix key={`${name}1`} in={`${name}0`} values={keep} result={name} />,
  ];
  return (
    <>
      {lens ? (
        <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
          <filter id={id} filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" x="0" y="0" width={lens.w} height={lens.h} colorInterpolationFilters="sRGB">
            <feImage href={lens.map} x="0" y="0" width={lens.w} height={lens.h} preserveAspectRatio="none" result="map" />
            {pass('r', BEND, '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0')}
            {pass('g', BEND * 0.97, '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0')}
            {pass('b', BEND * 0.94, '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0')}
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </svg>
      ) : null}
      <div ref={ref} className="glass-lens" aria-hidden="true" style={{ borderRadius: radius, ...(lens ? { backdropFilter: `url(#${id}) saturate(1.2) brightness(0.9)` } : {}) }} />
    </>
  );
}
