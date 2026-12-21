'use client';

// The gold logo's hover tilt (owner, December 21 2026), used in the hero and the brand panel under the footer: with a mouse (not touch) and
// without reduced motion it leans toward the pointer in 3D (up to 14 degrees) and springs back when the pointer leaves. No shine or
// spotlight (owner asked for none). Styles: "Tilt logo" in globals.css.
export default function TiltLogo({ className = '', children }) {
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', `${((x - 0.5) * 28).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${((0.5 - y) * 28).toFixed(2)}deg`);
    el.classList.add('is-tilting');
  };
  const onLeave = (e) => {
    const el = e.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.classList.remove('is-tilting');
  };
  return (
    <div className={`tilt-logo ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  );
}
