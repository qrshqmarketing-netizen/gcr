import { RawImg } from '@/components/Img';

// Small inline SVGs: the logo, arrows, stars, plus signs and one line icon per service.

// The owner's full logo (December 30 2026): the gold bridge tower with "Golden City Remodeling" beside it, transparent WebP.
// Sizes are in app/globals.css, "Full logo".

export function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {/* Two sizes of the same artwork (page speed): the bar's 14 KB one, and the large one at the foot, fetched when it comes near */}
      {/logo-lg/.test(className)
        ? <RawImg className="logo-full" src="/images/gcr-logo-foot.webp" width={724} height={300} alt="Golden City Remodeling" loading="lazy" decoding="async" />
        : <RawImg className="logo-full" src="/images/gcr-logo-bar.webp" width={386} height={160} alt="Golden City Remodeling" />}
    </span>
  );
}

export const ArrowUpRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const ArrowRight = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const Plus = () => (
  <svg className="plus" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M12 4v16M4 12h16" />
  </svg>
);

export const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5L2.5 9.5l6.6-.9z" />
  </svg>
);

export function Stars({ label = '5 out of 5 stars' }) {
  return (
    <span className="stars" role="img" aria-label={label}>
      <Star /><Star /><Star /><Star /><Star />
    </span>
  );
}

export const QuoteMark = () => (
  <svg className="quote-mark" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M10.5 6C7 7.2 4.5 10.2 4.5 14a3.6 3.6 0 1 0 3.9-3.6c.4-1.3 1.4-2.3 2.9-3zM20 6c-3.500 1.200-6 4.200-6 8a3.600 3.600 0 1 0 3.900-3.600c.4-1.300 1.400-2.300 2.900-3z" />
  </svg>
);

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
const SERVICE_ICONS = {
  roof: <><path d="M3 20 20 6l17 14" /><path d="M8 17v16h24V17" /><path d="M16 33V23h8v10" /><path d="M27 9V5h4v8" /></>,
  paint: <><rect x="5" y="6" width="22" height="9" rx="2" /><path d="M27 10h6v9H19v5" /><rect x="16.500" y="24" width="5" height="11" rx="1.5" /></>,
  sun: <><circle cx="20" cy="20" r="6.500" /><path d="M20 5v4M20 31v4M5 20h4M31 20h4M9.400 9.400l2.800 2.800M27.800 27.800l2.800 2.800M9.400 30.600l2.800-2.800M27.800 12.200l2.800-2.800" /></>,
  window: <><rect x="7" y="5" width="26" height="30" rx="2" /><path d="M20 5v30M7 20h26" /></>,
  patio: <><path d="M4 12h32M6 12l2-5h24l2 5" /><path d="M9 12v22M31 12v22" /><path d="M14 34v-9h12v9M12 25h16" /></>,
  pavers: <><rect x="4" y="8" width="14" height="7" rx="1" /><rect x="22" y="8" width="14" height="7" rx="1" /><rect x="4" y="25" width="14" height="7" rx="1" /><rect x="22" y="25" width="14" height="7" rx="1" /><rect x="13" y="16.500" width="14" height="7" rx="1" /></>,
  foundation: <><path d="M6 18 20 7l14 11" /><path d="M10 16v10h20V16" /><path d="M4 26h32v8H4z" /><path d="M12 30h2M19 30h2M26 30h2" /></>,
  solar: <><path d="M9 14h22l5 18H4z" /><path d="M7.500 20h25M6 26h28M16 14l-2 18M24 14l2 18" /><path d="M20 4v4M12 6l1.500 3M28 6l-1.500 3" /></>,
};

export function ServiceIcon({ name }) {
  return (
    <svg className="service-icon" viewBox="0 0 40 40" aria-hidden="true" {...P}>
      {SERVICE_ICONS[name] || SERVICE_ICONS.roof}
    </svg>
  );
}

const SOCIAL_ICONS = {
  Facebook: <path d="M14 8.500V7c0-.8.500-1 1-1h1.800V3h-2.600C11.600 3 10.500 4.900 10.500 6.800v1.700H8.300v3h2.200V21h3.500v-9.500h2.400l.4-3z" fill="currentColor" stroke="none" />,
  Instagram: <><rect x="3.500" y="3.500" width="17" height="17" rx="4.500" /><circle cx="12" cy="12" r="4" /><circle cx="17.200" cy="6.800" r=".9" fill="currentColor" stroke="none" /></>,
  Yelp: <path d="M11 3.500 6.500 5c-.6.200-.8.800-.5 1.300l4 6.200c.5.800 1.700.4 1.700-.5V4.200c0-.5-.3-.8-.700-.7zM5 14.200l.200 3c0 .6.600 1 1.200.8l4-1.500c.800-.3.800-1.500 0-1.800l-4.200-1.400c-.600-.2-1.200.3-1.200.9zm6.500 3.300v3.800c0 .6.500 1 1 .9l2.800-.6c.6-.1.900-.8.600-1.300l-2.300-3.500c-.500-.8-1.800-.5-2.100.7zm6.700-1.200-3.600-1.300c-.800-.3-1.500.7-1 1.400l2.200 3.200c.3.500 1 .5 1.400.1l1.500-1.900c.4-.5.2-1.300-.5-1.500zm.5-4.500-1.400-2.300c-.3-.5-1-.6-1.500-.2l-2.900 2.800c-.6.600-.1 1.700.8 1.500l4.300-.7c.6-.1 1-.6.7-1.100z" fill="currentColor" stroke="none" />,
};

export function SocialIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round">
      {SOCIAL_ICONS[name]}
    </svg>
  );
}

export const RoofIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 9.5V20h13V9.5" />
  </svg>
);
