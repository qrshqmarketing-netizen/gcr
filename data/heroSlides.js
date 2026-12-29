// The three photos behind every service page's heading (owner, December 24 2026: "do a 3 slide hero on all services pages", "make sure all heros have the
// best updated images from the library"). By page address, in order: the first is the sharpest photo that shows the work, and it is the page's first
// paint. Names are files in public/images/ (without .webp); r: marks one from the current site's uploads (SITE in data/serviceGallery.js), used
// where the library has no photo of that work (roofing, commercial). Nothing under 1400px wide. Drawn by components/HeroSlides.jsx.
import { heroPhoto } from './serviceGallery';

const SLIDES = {
  '/services/': 'stone-wood-home-desert-garden kitchen-cream-marble-island-garden-doors adu-detached-white-stucco-stone-cedar',

  '/residential-remodeling/': 'hillside-home-pool-golden-gate-dusk kitchen-charcoal-marble-island-linen-curtains staircase-oak-black-railing',
  '/room-additions/': 'room-addition-sunroom-dining-oak-beams room-addition-primary-suite-desert-view room-addition-covered-outdoor-living-pool',
  '/adu-garage-conversions/': 'adu-detached-charcoal-siding-sloped-roof adu-detached-white-stucco-stone-cedar adu-detached-dark-wood-folding-doors',
  '/kitchen-remodeling/': 'kitchen-walnut-bronze-island-steel-doors kitchen-charcoal-marble-island-linen-curtains kitchen-cream-marble-island-garden-doors',
  '/bathroom-remodeling/': 'bathroom-terracotta-plaster-curved-tile-shower bathroom-brick-wall-black-marble-double-vanity bathroom-dark-slate-tub-glass-shower',
  '/landscape-hardscape/': 'patio-pergola-louvered-fire-pit-palms-dusk patio-cover-wood-ceiling-outdoor-kitchen-dusk ranch-home-deck-fire-pit',
  '/pools/': 'patio-cover-poolside-lounge-swings home-pool-covered-patio-dusk glass-corner-home-pool-dusk',

  '/roofing/': 'roof-charcoal-shingle-stone-stucco-home roof-clay-tile-spanish-courtyard-home roof-shingle-cream-stucco-pool-home',
};

// One photo for the other pages that had a plain dark hero
const ONE = {
  '/blogs/': 'kitchen-charcoal-marble-island-garden-window',
  '/contact-us/': 'hillside-home-pool-golden-gate-dusk',
  '/free-estimates/': 'kitchen-cream-marble-island-garden-doors',
};

export const HERO_SLIDES = SLIDES;
export const heroSlides = (path) => (SLIDES[path] ? SLIDES[path].split(' ').map(heroPhoto) : null);
export const heroOne = (path) => heroPhoto(ONE[path]);
