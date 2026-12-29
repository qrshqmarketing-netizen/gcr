// The three photos behind every service page's heading (owner, December 24 2026: "do a 3 slide hero on all services pages", "make sure all heros have the
// best updated images from the library"). By page address, in order: the first is the sharpest photo that shows the work, and it is the page's first
// paint. Names are files in public/images/ (without .webp); r: marks one from the current site's uploads (SITE in data/serviceGallery.js), used
// where the library has no photo of that work (roofing, commercial). Nothing under 1400px wide. Drawn by components/HeroSlides.jsx.
import { heroPhoto } from './serviceGallery';

const SLIDES = {
  '/services/': 'stone-wood-home-desert-garden kitchen-cream-marble-island-garden-doors adu-detached-white-stucco-stone-cedar',

  '/residential-remodeling/': 'hillside-home-pool-bay-view-dusk kitchen-charcoal-marble-island-linen-curtains staircase-oak-black-railing',
  '/room-additions/': 'wood-clad-two-story-home living-room-kitchen-vaulted room-addition-two-story-home',
  '/adu-garage-conversions/': 'adu-detached-charcoal-siding-sloped-roof adu-detached-white-stucco-stone-cedar adu-detached-dark-wood-folding-doors',
  '/kitchen-remodeling/': 'kitchen-walnut-bronze-island-steel-doors kitchen-charcoal-marble-island-linen-curtains kitchen-cream-marble-island-garden-doors',
  '/bathroom-remodeling/': 'bathroom-terracotta-plaster-curved-tile-shower bathroom-brick-wall-black-marble-double-vanity bathroom-dark-slate-tub-glass-shower',
  '/lifetime-paint/': 'home-pool-covered-patio-dusk lifetime-paint charcoal-siding-home-backyard',
  '/exterior-painting/': 'charcoal-siding-home-pool green-craftsman-porch home-pool-fire-pit-dusk',
  '/window-replacement/': 'hillside-home-pool-bay-view-dusk living-room-tall-black-windows window-replacement',
  '/earthquake-retrofitting/': 'full-home-remodeling-drone retrofit-post-and-beam green-craftsman-porch',
  '/foundation-repair/': 'foundation-repair wood-clad-home-pool-glass-doors r:white-bungalow',
  '/patio-covers/': 'ranch-home-pavers-pool-pergola patio-pergola-fire-pit-sunset covered-deck-outdoor-kitchen',
  '/pavers-and-cement/': 'concrete-paver-driveway-grass-joints stone-wood-home-desert-garden paver-driveway',
  '/solar-panel/': 'solar-panel-home solar-panel-aerial solar-panel-detail',
  '/siding-replacement/': 'wood-clad-home-driveway-sports-car black-siding-home-wood-garage charcoal-siding-home-backyard',

  '/commercial-exterior-services/': 'r:office-glass hero-old-site-poster r:commercial-shingles',
  '/commercial-roofing-services/': 'r:flat-behind-tile r:flat-roof-units r:commercial-shingles',
  '/commercial-remodeling/': 'staircase-gold-pendants r:office-glass covered-deck-outdoor-kitchen',

  '/roofing/': 'full-home-remodeling-drone r:flat-behind-tile r:laying-tile',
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
