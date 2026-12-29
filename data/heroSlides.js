// The three photos behind every service page's heading (owner, December 24 2026: "do a 3 slide hero on all services pages", "make sure all heros have the
// best updated images from the library"). By page address, in order: the first is the sharpest photo that shows the work, and it is the page's first
// paint. Names are files in public/images/ (without .webp); r: marks one from the current site's uploads (SITE in data/serviceGallery.js), used
// where the library has no photo of that work (roofing, commercial). Nothing under 1400px wide. Drawn by components/HeroSlides.jsx.
import { heroPhoto } from './serviceGallery';

const SLIDES = {
  '/services/': 'stone-wood-home-desert-garden kitchen-cream-marble-island-garden-doors adu-detached-white-stucco-stone-cedar',

  '/residential-remodeling/': 'hillside-home-pool-bay-view-dusk kitchen-charcoal-marble-island-linen-curtains staircase-oak-black-railing',
  '/room-additions/': 'room-addition-sunroom-dining-oak-beams room-addition-primary-suite-desert-view room-addition-covered-outdoor-living-pool',
  '/adu-garage-conversions/': 'adu-detached-charcoal-siding-sloped-roof adu-detached-white-stucco-stone-cedar adu-detached-dark-wood-folding-doors',
  '/kitchen-remodeling/': 'kitchen-walnut-bronze-island-steel-doors kitchen-charcoal-marble-island-linen-curtains kitchen-cream-marble-island-garden-doors',
  '/bathroom-remodeling/': 'bathroom-terracotta-plaster-curved-tile-shower bathroom-brick-wall-black-marble-double-vanity bathroom-dark-slate-tub-glass-shower',
  '/lifetime-paint/': 'home-pool-covered-patio-dusk lifetime-paint charcoal-siding-home-backyard',
  '/exterior-painting/': 'charcoal-siding-home-pool green-craftsman-porch home-pool-fire-pit-dusk',
  '/window-replacement/': 'hillside-home-pool-bay-view-dusk living-room-tall-black-windows window-replacement',
  '/earthquake-retrofitting/': 'full-home-remodeling-drone retrofit-post-and-beam green-craftsman-porch',
  '/foundation-repair/': 'foundation-repair wood-clad-home-pool-glass-doors r:white-bungalow',
  '/landscape-hardscape/': 'patio-pergola-louvered-fire-pit-palms-dusk patio-cover-wood-ceiling-outdoor-kitchen-dusk ranch-home-deck-fire-pit',
  '/pools/': 'patio-cover-poolside-lounge-swings home-pool-covered-patio-dusk glass-corner-home-pool-dusk',
  '/patio-covers/': 'patio-cover-wood-ceiling-outdoor-kitchen-dusk patio-pergola-louvered-fire-pit-palms-dusk patio-cover-poolside-lounge-swings',
  '/pavers-and-cement/': 'concrete-paver-driveway-grass-joints stone-wood-home-desert-garden paver-driveway',
  '/solar-panel/': 'solar-panel-home solar-panel-aerial solar-panel-detail',
  '/siding-replacement/': 'wood-clad-home-driveway-sports-car black-siding-home-wood-garage charcoal-siding-home-backyard',

  '/commercial-exterior-services/': 'commercial-office-glass-tower-wood-eaves commercial-office-stone-entrance commercial-warehouse-office-corner-dusk',
  '/commercial-roofing-services/': 'commercial-warehouse-office-corner-dusk r:flat-behind-tile r:flat-roof-units',
  '/commercial-remodeling/': 'commercial-office-reception-brick-loft commercial-office-corridor-glass-walls commercial-restroom-marble-counters',

  '/roofing/': 'roof-charcoal-shingle-stone-stucco-home roof-clay-tile-spanish-courtyard-home roof-shingle-cream-stucco-pool-home',
  '/roofing/roof-inspections/': 'r:curling-shingles r:chimney-flashing r:two-roofs',
  '/roofing/roof-repair/': 'r:lifting-shingle r:clay-tile-hand r:flat-roof-units',
  '/roofing/roof-replacement/': 'r:nailing-shingles r:laying-tile r:decking-patched',
  '/roofing/new-roof-installation/': 'r:battens-tile r:dark-tile r:setting-shingle',
  '/roofing/storm-damage-roof-repair/': 'r:tree-on-house r:tree-on-chimney r:uprooted-tree',
  '/roofing/wind-damage-roof-repair/': 'r:torn-shingles r:branch-on-roof r:lifted-metal',
  '/roofing/roof-leak-repair/': 'r:chimney-flashing r:missing-tiles r:lifting-shingle',
  '/roofing/emergency-roof-repair/': 'r:missing-tiles r:torn-shingles r:tree-on-chimney',
  '/roofing/roof-insurance-claim/': 'r:branch-on-roof r:torn-shingles r:chimney-flashing',
  '/roofing/accurate-roof-quote/': 'ranch-home-deck-fire-pit r:new-sheets r:setting-shingle',
};

// One photo for the other pages that had a plain dark hero
const ONE = {
  '/blogs/': 'kitchen-charcoal-marble-island-garden-window',
  '/contact-us/': 'hillside-home-pool-bay-view-dusk',
  '/free-estimates/': 'kitchen-cream-marble-island-garden-doors',
};

export const HERO_SLIDES = SLIDES;
export const heroSlides = (path) => (SLIDES[path] ? SLIDES[path].split(' ').map(heroPhoto) : null);
export const heroOne = (path) => heroPhoto(ONE[path]);
