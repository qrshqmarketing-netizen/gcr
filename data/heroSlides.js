// The five photos behind every service page's heading (owner, December 24 2026: "do a 3 slide hero on all services pages", five since December 30 2026, "make sure all heros have the
// best updated images from the library"). By page address, in order: the first is the sharpest photo that shows the work, and it is the page's first
// paint. Names are files in public/images/ (without .webp); r: marks one from the current site's uploads (SITE in data/serviceGallery.js), used
// where the library has no photo of that work (roofing, commercial). Nothing under 1400px wide. Drawn by components/HeroSlides.jsx.
import { heroPhoto } from './serviceGallery';

const SLIDES = {
  '/services/': 'stone-wood-home-desert-garden kitchen-cream-marble-island-garden-doors adu-detached-white-stucco-stone-cedar pool-fountain-jets-fire-pit-home-dusk bathroom-terracotta-plaster-curved-tile-shower',

  '/residential-remodeling/': 'hillside-home-pool-golden-gate-dusk kitchen-charcoal-marble-island-linen-curtains staircase-oak-black-railing living-room-kitchen-vaulted bathroom-brick-wall-black-marble-double-vanity',
  '/room-additions/': 'room-addition-sunroom-dining-oak-beams room-addition-primary-suite-desert-view room-addition-covered-outdoor-living-pool living-room-tall-black-windows',
  '/adu-garage-conversions/': 'adu-detached-charcoal-siding-sloped-roof adu-detached-white-stucco-stone-cedar adu-detached-dark-wood-folding-doors adu-metal-roof-front-door-garden adu-backyard-wood-stucco',
  '/kitchen-remodeling/': 'kitchen-walnut-bronze-island-steel-doors kitchen-charcoal-marble-island-linen-curtains kitchen-cream-marble-island-garden-doors kitchen-greige-walnut-marble-range-hood kitchen-white-shaker-navy-island',
  '/bathroom-remodeling/': 'bathroom-terracotta-plaster-curved-tile-shower bathroom-brick-wall-black-marble-double-vanity bathroom-dark-slate-tub-glass-shower bathroom-stone-wall-tub-glass-shower bathroom-walnut-double-vanity-marble',
  '/landscape-hardscape/': 'garden-curved-stone-walls-palm-dusk pool-fountain-jets-fire-pit-home-dusk patio-pergola-louvered-fire-pit-palms-dusk patio-cover-wood-ceiling-outdoor-kitchen-dusk ranch-home-pavers-pool-pergola',
  '/pools/': 'pool-infinity-spa-hillside-home-dusk pool-fire-bowls-stone-water-wall-spa-dusk pool-tanning-ledge-loungers-valley-view-dusk pool-boulder-waterfall-stepping-stones-pavilion pool-raised-tile-spa-sheer-waterfall-dusk',

  '/roofing/': 'roof-charcoal-shingle-stone-stucco-home roof-clay-tile-spanish-courtyard-home roof-shingle-cream-stucco-pool-home pool-fountain-jets-fire-pit-home-dusk room-addition-two-story-home',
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
