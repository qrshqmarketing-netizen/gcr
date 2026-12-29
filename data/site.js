// Everything the home page says about Golden City Remodeling, in one place. The facts come from the company's current site
// (gcr-socal.com, read November 16 and 30 2026): offices, phone numbers, hours, license, services and the Google reviews it shows.
// The wording is our own (the owner asked for copy rewritten, not copied); only the reviews are quoted word for word. Nothing here is
// invented: when a fact changes on the business side, change it here.

export const SITE_URL = 'https://goldencityremodeling.com';
export const UPLOADS = 'https://gcr-socal.com/wp-content/uploads'; // photos still live on the current site (see next.config.mjs)
const img = (path) => `${UPLOADS}/${path}`;

export const BUSINESS = {
  name: 'Golden City Remodeling',
  legalName: 'Golden City Remodeling, Inc.',
  short: 'GCR',
  founded: 2014,
  license: '1011228',
  licenseClasses: 'B, C-39, C-33',
  phone: '(650) 610-2484',
  tel: 'tel:+16506102484',
  phoneIntl: '+1-650-610-2484',
  hours: [
    { days: 'Monday – Thursday', time: '8 AM – 6 PM' },
    { days: 'Friday', time: '8 AM – 5 PM' },
    { days: 'Saturday', time: 'Closed' },
    { days: 'Sunday', time: '10 AM – 3 PM' },
  ],
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/GoldenCityRemodeling' },
    { name: 'Instagram', href: 'https://www.instagram.com/goldencityremodeling/' },
    { name: 'Yelp', href: 'https://www.yelp.com/biz/golden-city-remodeling-redwood-city' },
  ],
};

export const OFFICES = [
  { name: 'Main office', street: '171 5th Ave, Suite 104', city: 'Redwood City', region: 'CA', zip: '94063', phone: '(650) 610-2484', tel: 'tel:+16506102484', geo: [37.4693928, -122.2073279],
    area: 'the Peninsula and South Bay', nearby: ['Redwood City', 'San Carlos', 'Belmont', 'San Mateo', 'Menlo Park', 'Palo Alto', 'San Jose'] },
  { name: 'Catalina St office', street: '611 S Catalina St, Suite 208', city: 'Los Angeles', region: 'CA', zip: '90005', phone: '(310) 361-3271', tel: 'tel:+13103613271',
    area: 'Los Angeles', nearby: ['Los Angeles', 'West Hollywood', 'Beverly Hills', 'Glendale', 'Burbank', 'Pasadena'] },
  { name: 'Vanowen St office', street: '23705 Vanowen St, #211', city: 'West Hills', region: 'CA', zip: '91307', phone: '(818) 647-9595', tel: 'tel:+18186479595',
    area: 'the West San Fernando Valley', nearby: ['West Hills', 'Woodland Hills', 'Canoga Park', 'Chatsworth', 'Northridge', 'Calabasas'] },
];

// Page targeting by the cities around the offices (owner, December 18 2026; reverses the December 15 "no city names" rule for these):
// every service page's meta title and description name the office cities, its text names the cities near each office, and its
// structured data lists them in areaServed. `nearby` above holds each office's cities (the office's own city first).
export const SERVICE_GROUPS = ['roofing', 'residential', 'commercial'];
export const AREA_CITIES = OFFICES.flatMap((o) => o.nearby);
const joinAnd = (list) => (list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list.at(-1)}`);
// Los Angeles first (the largest market), then West Hills, then Redwood City
const ORDER = [1, 2, 0].map((i) => OFFICES[i]);
const TITLE_PLACES = [' in Los Angeles, West Hills & Redwood City', ' in Los Angeles & Redwood City', ' in Los Angeles'];
const DESC_PLACES = [' Serving Los Angeles, West Hills, Redwood City and nearby cities.', ' Offices in Los Angeles, West Hills and Redwood City.', ' In Los Angeles, West Hills and Redwood City.', ' In Los Angeles and Redwood City.', ' In Los Angeles.'];

// "Roof repair for leaks, broken tiles and missing shingles" -> "Roof repair"; "Roof inspections — get a written report" -> "Roof inspections"
export function pageTopic(title) {
  const t = title.split(' — ')[0];
  return t.includes(' for ') ? t.split(' for ')[0] : t;
}
// The topic with the office cities, keeping the title within 65 characters (the longest variant that fits)
export function placeTitle(title, max = 65) {
  const topic = pageTopic(title);
  return topic + (TITLE_PLACES.find((p) => (topic + p).length <= max) ?? '');
}
// The page's own description with the cities added within 160 characters; when the whole description leaves no room, its first sentence
export function placeDescription(description, max = 160) {
  const fit = (d) => DESC_PLACES.find((p) => (d + p).length <= max);
  if (fit(description)) return description + fit(description);
  const first = description.match(/^.+?[.!?](?=\s|$)/)?.[0];
  return first && fit(first) ? first + fit(first) : description;
}
// One sentence for the top of a service page's text, naming the cities around each office, grouped by area
const COUNT = ['no', 'one', 'two', 'three', 'four', 'five'];
export function areaSentence(topic) {
  const what = topic ? `${topic.charAt(0).toLowerCase()}${topic.slice(1)} projects` : 'projects';
  return `We take on ${what} from our ${COUNT[OFFICES.length] ?? OFFICES.length} offices, in ${joinAnd(ORDER.map((o) => `${o.area} (${o.nearby.filter((c) => !o.area.includes(c)).join(', ')})`))}.`;
}
export const AREA_OFFICES = ORDER;
// A page's service in plain words, for the areas section and the gallery ("Kitchen remodeling"); the menu's own label, in sentence case
const PLAIN = { '/adu-garage-conversions/': 'ADUs and garage conversions', '/landscape-hardscape/': 'Landscape and hardscape', '/patio-covers/': 'Patio covers', '/pavers-and-cement/': 'Pavers and concrete' };
export function serviceName(path) {
  if (PLAIN[path]) return PLAIN[path];
  const label = MENU.flatMap((m) => m.items ?? []).find((i) => i.href === path)?.label;
  return label ? label.charAt(0) + label.slice(1).toLowerCase() : null;
}

// The main menu, the same groups as the current site's header. Paths match the current site's addresses (trailing slash).
// Labels only: the pages themselves are in data/pages.js and data/posts.js (kept out of the header so the browser doesn't load them).
export const FINANCING_URL = 'https://www.mysynchrony.com/MMC/P1200514502';
export const ESTIMATE = { label: 'Free Consultation', href: '/free-estimates/' };
// Services we no longer list (owner, December 29 2026). Their addresses redirect to the closest service we do provide
// (next.config.mjs), and nothing on the site points to them. To bring one back: take it out of this list, remove its redirect and add it to MENU.
const RETIRED = ['/lifetime-paint/', '/exterior-painting/', '/window-replacement/', '/earthquake-retrofitting/', '/foundation-repair/', '/solar-panel/', '/siding-replacement/', '/commercial-exterior-services/', '/commercial-remodeling/'];
export const offered = (path) => !RETIRED.includes(path);
export const MENU = [
  {
    label: 'Services',
    href: '/services/',
    items: [
      { label: 'Full Home Remodel', href: '/residential-remodeling/', cardImage: '/images/hillside-home-pool-bay-view-dusk.webp' },
      { label: 'Room Additions', href: '/room-additions/' },
      { label: 'ADUs & Garages', href: '/adu-garage-conversions/' },
      { label: 'Kitchen Remodeling', href: '/kitchen-remodeling/' },
      { label: 'Bathroom Remodeling', href: '/bathroom-remodeling/' },
      { label: 'Landscape & Hardscape', href: '/landscape-hardscape/' },
      { label: 'Pools', href: '/pools/' },
      { label: 'Roofing', href: '/roofing/', cardImage: '/images/full-home-remodeling-drone.webp' },
    ],
  },
  {
    label: 'About',
    href: '/about-us/',
    items: [
      { label: 'About Us', href: '/about-us/' },
      { label: 'Gallery', href: '/gallery/' },
      { label: 'All Services', href: '/services/' },
      { label: 'Blog', href: '/blogs/' },
      { label: 'Careers', href: '/careers/' },
      { label: 'Financing', href: FINANCING_URL, external: true },
    ],
  },
  { label: 'Contact', href: '/contact-us/' },
];

// The services we provide (owner, December 29 2026): the first three lead the header, the rest sit under "Other Services".
const services = MENU.find((group) => group.label === 'Services').items;
const primary = services.slice(0, 3);
export const HEADER_MENU = [
  ...primary,
  { label: 'Other Services', href: '/services/', items: services.slice(3) },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Contact', href: '/contact-us/' },
];

export const HERO = {
  logo: '/images/gcr-logo-gold-3d.webp', // the gold logo above the headline, transparent WebP cut from the owner's render (December 21 2026)
  badge: 'Golden City Remodeling · General Contractor',
  title: 'Design. Build. Enjoy.', // owner, December 24 2026
  accent: 'Enjoy.', // set in the italic serif (devart8.com idea, December 21 2026); must be the end of the title
  text: 'Golden City Remodeling is a family-run luxury home remodeling contractor. We design, permit and build whole-home remodels, room additions and ADUs, with one project manager on every job.',
  cta: { label: 'Free Consultation', href: '/free-estimates/' },
  image: '/images/kitchen-oak-island-skylights.webp',
  imageAlt: 'A kitchen with oak cabinets, a white stone island and two skylights',
  // The photo slider behind the headline (the first one is the page's main photo). Each slide names the kind of work and links to its page.
  // (owner's photos, December 23 2026: the video slide is gone and every slide is one of the sharpest, largest photos)
  slides: [
    { image: '/images/hillside-home-pool-bay-view-dusk.webp', alt: 'A mid-century style home with glass walls and a pool on a hillside, looking over the San Francisco skyline and the bay at dusk', title: 'Remodels', tag: 'Residential', href: '/residential-remodeling/' },
    { image: '/images/kitchen-charcoal-marble-island-linen-curtains.webp', alt: 'A charcoal kitchen with a long veined marble island, six oak stools and glass doors with linen curtains', title: 'Kitchens', tag: 'Residential', href: '/kitchen-remodeling/' },
    { image: '/images/staircase-oak-black-railing.webp', alt: 'An open oak staircase with a black metal railing beside tall black-framed windows', title: 'Additions', tag: 'Residential', href: '/room-additions/' },
    { image: '/images/bathroom-dark-slate-tub-glass-shower.webp', alt: 'A dark slate bathroom with a white freestanding tub, a glass walk-in shower and a lit wall shelf', title: 'Bathrooms', tag: 'Residential', href: '/bathroom-remodeling/' },
    { image: '/images/adu-detached-charcoal-siding-sloped-roof.webp', alt: 'A detached backyard ADU with charcoal siding, a sloped roof on exposed wood beams and glass doors onto a paver patio at dusk', title: 'ADUs', tag: 'Residential', href: '/adu-garage-conversions/' },
    { image: '/images/patio-pergola-louvered-fire-pit-palms-dusk.webp', alt: 'A black pergola with wood slats over a sofa and a fire pit on a raised patio with wide steps, among palms at dusk', title: 'Landscape', tag: 'Outdoors', href: '/landscape-hardscape/' },
    { image: '/images/patio-cover-poolside-lounge-swings.webp', alt: 'A covered wood deck with two sofas and two hanging daybeds, looking down a long pool', title: 'Pools', tag: 'Outdoors', href: '/pools/' },
    { image: '/images/stone-wood-home-desert-garden.webp', alt: 'A single-story home with pale stone, warm wood siding, dark metal roof edges and a concrete driveway through a dry garden', title: 'Gallery', tag: 'Gallery', href: '/gallery/' },
  ],
  // The bar under the headline: pick the work and the area, and the estimate form opens with both filled in
  finder: { service: 'What do you need?', area: 'Where is the property?', otherArea: 'Somewhere else', button: 'Free Consultation' },
  // The block at the right of the hero, under the newest article
  work: { label: 'Work with us', text: 'Book a free, in-person consultation for your luxury remodel, addition or ADU.', button: 'Free Consultation' },
  // The line of facts under the hero's buttons (after roofreplacementca.com, December 22 2026)
  proof: ['Licensed, bonded and insured', 'Free in-person consultations', 'Financing available', '30+ years in the trades'],
  review: {
    text: 'Their team is really friendly and polite. They kept the project clean and got it done in the allotted time.',
    name: 'Glynis Folse',
    source: 'Google review',
  },
};

export const ABOUT = {
  badge: 'About us',
  title: 'Building runs in our family.',
  accent: 'our family.',
  text: 'Our family has worked in the building trades for more than 30 years, and in 2014 we put that experience into Golden City Remodeling, a luxury home remodeling contractor. We price every job in person, we take care of the permits, and our project manager walks through the finished work with you before we call it done.',
  // the second paragraph beside it (December 2026 design), from the license and office facts above
  text2: 'We’re a licensed, bonded and insured general contractor, CSLB #1011228.',
  // plays over the staircase photo beside the text (photos[1], its fallback; components/PhotoVideo.jsx)
  video: '/videos/about-staircase-zoom.webm',
  // the moving row of photos under the intro
  photos: [
    { src: '/images/green-craftsman-porch.webp', alt: 'Green Craftsman bungalow with cream trim and a covered wood porch' },
    { src: '/images/staircase-gold-pendants.webp', alt: 'An oak staircase with a black railing under a row of gold pendant lights' },
    { src: '/images/adu-backyard-patio-olive-tree.webp', alt: 'A detached backyard ADU with its sliding doors open to a patio' },
    { src: '/images/whole-home-remodel-living-room-kitchen.webp', alt: 'An open living room and kitchen with wood beams and glass doors to the garden' },
    { src: '/images/adu-pergola.webp', alt: 'Backyard ADU opening onto a stone dining patio under a pergola' },
    { src: '/images/sage-ranch.webp', alt: 'Sage green ranch house with white trim and a garden path' },
  ],
  stats: [
    { value: 30, suffix: '+', icon: 'hard-hat', title: 'Years of experience', text: 'Our family brings three decades of hands-on building to every job' },
    { value: 70, suffix: '%', icon: 'handshake', title: 'Returning and referred clients', text: 'About seven in ten of our jobs come from returning clients and their referrals' },
    { value: 3, suffix: '', icon: 'certificate', title: 'Contractor licenses', text: 'CSLB #1011228 · B, C-39 and C-33' },
    { value: 100, suffix: '%', icon: 'shield-check', title: 'Satisfaction', text: 'Our manager signs off with you in person before we call a job done' },
  ],
};

// The strip under the hero: the review sites and badges the current site shows ("Roofing Contractors Accreditations and Awards"), the
// license and the discounts it offers. The logos load from the current site's uploads, like the photos.
export const TRUST = {
  logos: [
    { src: img('2020/08/google-reviews.png'), alt: 'Google Reviews', w: 1024, h: 639 },
    { src: img('2021/06/Yelp-Review-Logo-Small.jpg'), alt: 'Yelp reviews', w: 450, h: 269 },
    { src: img('2020/08/home-advisor-top-rated.png'), alt: 'HomeAdvisor Top Rated', w: 195, h: 195 },
    { src: img('2020/08/angies-list.gif'), alt: 'Angie’s List', w: 300, h: 208 },
  ],
  license: 'Licensed, bonded and insured · CSLB #1011228 (B, C-39, C-33)',
  discounts: 'Discounts for seniors, veterans, front-line medical workers, active duty military and police',
};

// Roofing, the company's specialty: its roofing services (the current site's Roofing menu), the replacement process and the materials it
// installs, all from the current Roofing page. No prices, lifespans or timeframes: the current page quotes national averages, not GCR's own.
export const ROOFING = {
  badge: 'Roofing',
  title: 'Get more than a roof. Get peace of mind.',
  text: 'Roofs are where we started and what we know best. Our crews handle everything from a single-story cottage to a multi-unit building, and you get one project manager who keeps you posted from the first walk-through to the last check-in.',
  services: [
    'Roof inspections',
    'Roof repair',
    'Roof replacement / re-roofing',
    'New roof installation',
    'Roof leak repair',
    'Storm damage roof repair',
    'Wind damage roof repair',
    'Emergency roof repair',
    'Roof insurance claims',
    'Commercial roofing',
  ],
  processTitle: 'See how a roof replacement works',
  processText: 'First we inspect the whole roof, explain what we found and hand you an itemized estimate. Once you say go, the job follows the same four stages for shingle and tile roofs alike.',
  steps: [
    { title: 'Tear-off', text: 'Old shingles or tiles come off and are hauled away responsibly; much of that material can usually be recycled.' },
    { title: 'Deck inspection', text: 'With the deck exposed we check every board for water damage. Any rot gets flagged by your project manager and replaced before anything goes on top.' },
    { title: 'Underlayment', text: 'A water-resistant layer goes over the deck as a second line of defense, in felt, rubberized asphalt or synthetic, depending on the roof.' },
    { title: 'New roof', text: 'Your shingles or tile go on using CertainTeed and Owens Corning materials, and your project manager follows up once the crew has wrapped up.' },
  ],
  materialsTitle: 'Find the right roof for you',
  materials: [
    {
      title: 'Asphalt shingles',
      text: 'America’s go-to roof and one of the most budget-friendly. Choose from 3-tab, dimensional or luxury shingles in a wide range of colors and grades.',
      image: img('2021/01/roof-repair.png'),
      alt: 'A roofer fastening new asphalt shingles with a nail gun',
    },
    {
      title: 'Tile',
      text: 'A natural fit for Spanish-style homes. Clay leads the way, and concrete, slate, composite and terracotta give you more looks to pick from.',
      image: img('2021/01/clay-tile-roofing.png'),
      alt: 'A Spanish-style home with a terracotta clay tile roof under palm trees',
    },
    {
      title: 'Flat and commercial roofs',
      text: 'Flat roofs top most commercial buildings and plenty of homes. For both we rely on CertainTeed’s low-slope and commercial systems.',
      image: img('2021/01/flat-tile-roof.png'),
      alt: 'A building’s white flat roof with vents and skylights, seen from above between tile roofs',
    },
  ],
  brands: 'We install roofing materials from CertainTeed and Owens Corning.',
  areasTitle: 'Find us near you',
  areas: ['Los Angeles', 'Pasadena', 'Whittier', 'Burbank'],
  areasText: 'Crews based at our offices cover the whole area around them.',
};

// The services accordion: the first one is open; each has its own photo beside the list
export const SERVICES = {
  badge: 'What we build',
  title: 'Three ways we make more room.',
  accent: 'more room.',
  text: 'Our luxury remodeling services',
  items: [
    { href: primary[0].href, icon: 'window', title: primary[0].label, text: 'When the layout, not the size, is the problem, we rework the kitchen, bathrooms and living areas together.', image: img('2020/08/rsz_amsterdam-home-renovation-project-livingroom-scaled.jpg'), alt: 'A living room with wood floors' },
    { href: primary[1].href, icon: 'foundation', title: primary[1].label, text: 'We add the bedroom or family room you need, plan where it goes and tie it into the rest of your house.', image: HERO.slides[2].image, alt: HERO.slides[2].alt },
    { href: primary[2].href, icon: 'roof', title: primary[2].label, text: 'We design and build a separate living space with its own entrance, kitchen and bathroom, in your garage or as a new building.', image: HERO.slides[3].image, alt: HERO.slides[3].alt },
  ],
  // Every main service as a photo card on the home page (after roofreplacementca.com's service grid, December 22 2026)
  gridTitle: 'We remodel the whole house, inside and out.',
  gridAccent: 'inside and out.',
  gridText: 'Luxury home remodeling, additions and outdoor living, with design, renderings, permits and construction under one contractor.',
  // Every service we list, in the menu's order; the photo zooms on hover (owner, December 29 2026: no video on the cards)
  cards: [
    { title: 'Full home remodel', href: '/residential-remodeling/', image: '/images/hillside-home-pool-bay-view-dusk.webp' },
    { title: 'Room additions', href: '/room-additions/', image: '/images/cedar-metal-pavilion-pool-deck.webp' },
    { title: 'ADUs and garages', href: '/adu-garage-conversions/', image: '/images/adu-detached-white-stucco-stone-cedar.webp' },
    { title: 'Kitchen remodeling', href: '/kitchen-remodeling/', image: '/images/kitchen-greige-walnut-marble-range-hood.webp' },
    { title: 'Bathroom remodeling', href: '/bathroom-remodeling/', image: '/images/bathroom-terracotta-plaster-curved-tile-shower.webp' },
    { title: 'Landscape and hardscape', href: '/landscape-hardscape/', image: '/images/patio-pergola-louvered-fire-pit-palms-dusk.webp' },
    { title: 'Pools', href: '/pools/', image: '/images/home-pool-covered-patio-dusk.webp' },
    { title: 'Roofing', href: '/roofing/', image: '/images/full-home-remodeling-drone.webp' },
  ],
  strip: { title: 'Not sure where to start?', text: 'We’ll walk through your home with you and help you decide what to do first.' },
  questions: [
    ['What changes the cost of a remodel?', 'We price the work, not the square footage. Keeping the sink and appliances where they are limits utility changes; moving them to an island can mean opening floors, rerouting plumbing and adding electrical work. We go over those choices with you on site.'],
    ['Should we remodel or add a room?', 'We always start with the rooms you already have. An unused dining room might be enough for a home office. If every room is in use, we look at where an addition could fit and how much yard you want to keep.'],
    ['What should I bring to the first visit?', 'We ask for a short list of what you want to change. Floor plans, photos of finishes you like or a target budget help too, so we can set priorities together.'],
    ['What happens after the estimate?', 'We go over the proposed work, materials, labor and cleanup with you. Once you decide to go ahead, we handle the plans, renderings, permits and inspections, and our project manager walks through the finished work with you.'],
    ['Do you serve my area?', 'We work around our three offices. Call (650) 610-2484 or add your city to the form below and we’ll confirm a visit.'],
  ],

};

// "How we work": three cards in the template's project-card layout. Each pairs a part of our approach (our own words) with a Google review.
export const APPROACH = {
  badge: 'How we work',
  title: 'Work with a contractor who works alongside you',
  text: 'What to expect from the day we first visit to the day the final inspection signs off.',
  items: [
    {
      title: 'In-person estimates, transparent quotes',
      text: 'Someone from our team comes out, looks at the job and prices it on the spot where possible. The quote spells out materials, labor and cleanup with nothing hidden, and financing is there if you want to spread the cost.',
      tags: ['Free consultation', 'Financing available'],
      quote: 'I originally called for an estimate, but after speaking to them about the many different options, I was confident they could get the job done.',
      name: 'Abdiel Thaddeus',
      image: img('2020/08/rsz_amsterdam-home-renovation-project-livingroom-scaled.jpg'),
      alt: 'A renovated living room with wood floors and large windows',
    },
    {
      title: 'We handle everything, start to finish',
      text: 'You won’t be chasing paperwork. We draw up the plan, pull the permits, do the work and book the inspections. Holding a General B license alongside our specialty licenses means our crews can solve whatever turns up on site.',
      tags: ['Plans and renderings', 'Permits and inspections'],
      quote: 'They were extremely professional and they walked me through the entire process. The final work was perfect. I didn’t have any issues.',
      name: 'Gray Brooks',
      image: img('2020/08/Roofing-1.png'),
      alt: 'Two roofers installing new roofing on a deck',
    },
    {
      title: 'Guaranteed work',
      text: 'Materials carry their manufacturer’s warranty, and our own guarantee covers the workmanship. If something we installed ever fails, we pay for the labor, the materials and anything else it takes to put it right.',
      tags: ['Manufacturer warranty', 'Service guarantee'],
      quote: '… communication was outstanding and the finished product is beautiful, I already recommended them to my family …',
      name: 'Violet Vivao',
      image: img('2020/08/roofing.jpg'),
      alt: 'A stone and brick home with a new dimensional shingle roof',
    },
  ],
};

// Google reviews shown on the current site (Trustindex widget), word for word as the reviewers wrote them. An ellipsis (…) marks where part of a
// longer review is left out; never reword a review.
export const REVIEWS = {
  badge: 'Testimonials',
  title: 'We let our clients do the talking.',
  accent: 'do the talking.',
  text: 'Reviews of Golden City Remodeling, word for word from Google.',
  items: [
    { name: 'Camron Cortez', text: 'Called for a quick repair to my tile roof and the responsiveness was unbelievable. They got me in the next day and it was fixed like that. I’d recommend them to anyone looking for roof repairs …' },
    { name: 'Abdiel Thaddeus', text: 'I originally called for an estimate, but after speaking to them about the many different options, I was confident they could get the job done. … The quality of roofing services they provide is unrivaled by others. I would recommend them for your next home roofing project.' },
    { name: 'Glynis Folse', text: 'Their team is really friendly and polite. They kept the project clean and got it done in the allotted time. I would recommend their roofing services …' },
    { name: 'Aubrie Beasley', text: 'Our kitchen remodels needed to be paired with a new paint color. Our older color was straight from the 70s. So, we talked to them about replacing the color and they provided us with so many options. We went through each until finding the right color. Our kitchen looks so much better now. Thank you!' },
    { name: 'Gray Brooks', text: 'I have used a handful of roofing companies in my time and these guys were the best I have used to date. They were extremely professional and they walked me through the entire process. The final work was perfect. I didn’t have any issues.' },
    { name: 'Violet Vivao', text: 'Tony and Golden City crews did a great job Remodeling most of our home inside out, communication was outstanding and the finished product is beautiful, I already recommended them to my family …' },
    { name: 'Gail Hayes', text: '… Joe’s team replaced my front porch roof overhang and replaced my roof. … Joe’s team was friendly. … I hope to work with Joe in the future. I do recommend Joe and his company.' },
  ],
};

export const FAQS = {
  badge: 'FAQs',
  title: 'Get answers to your questions',
  text: 'Got more questions? Send us a message below.',
  cta: { label: 'Get in touch', href: '/contact-us/' },
  items: [
    { q: 'What areas do you serve?', a: 'We work on homes around our three offices. Give us a call to check your address.' },
    { q: 'Are you licensed and insured?', a: 'Yes. We are licensed, bonded and insured, and we hold three California contractor licenses under CSLB #1011228: General B, C-39 Roofing and C-33 Painting.' },
    { q: 'Do you offer free consultations?', a: 'Yes, and they happen in person. We look at the actual job before we price it, and the quote lists materials, installation and cleanup up front.' },
    { q: 'Do you offer financing?', a: 'Yes. Financing lets you start the project now and pay over time. Bring it up during your estimate and we’ll go through the options.' },
    { q: 'Do you guarantee your work?', a: 'Yes. On top of each manufacturer’s warranty we guarantee our own workmanship: if something we built gives you trouble, we pay for the labor, parts and whatever else the fix takes.' },
    { q: 'Do you handle permits and inspections?', a: 'Yes. Plans, renderings, permits, the work itself and booking the inspections are all part of the job, so you don’t have to deal with the city yourself.' },
    { q: 'Do you offer any discounts?', a: 'Yes. Seniors, veterans, active duty military, police and front-line medical workers get a discount. Mention it when you book your estimate.' },
    { q: 'What roofing services do you offer?', a: 'Inspections, repairs, full replacements and re-roofs, new installations, leak repair, storm and wind damage repair, emergency repairs, and help with roof insurance claims, for houses and commercial buildings.' },
    { q: 'What roofing materials do you install?', a: 'Homes get asphalt shingles or tile. Flat residential roofs and commercial buildings get CertainTeed commercial systems, and our roofing materials come from CertainTeed and Owens Corning.' },
    { q: 'What kinds of projects do you take on?', a: 'Full home remodels, room additions, ADUs and garage conversions, plus kitchens, bathrooms, landscape and hardscape, pools and roofing.' },
  ],
};

export const CONTACT = {
  badge: 'Contact',
  title: 'Let’s design your dream home.',
  accent: 'your dream home.',
  text: 'Tell us what you’d like to change, and we’ll call to set up a free consultation at your home.',
  services: ['Full Home Remodel', 'Room Additions', 'ADUs & Garages', 'Kitchen Remodeling', 'Bathroom Remodeling', 'Landscape & Hardscape', 'Pools', 'Roofing', 'Other'],
};

export const META = {
  title: 'Luxury home remodeling contractor — remodels, additions, ADUs',
  description: 'Hire a family-run luxury home remodeling contractor for whole-home remodels, additions, ADUs, kitchens, bathrooms, pools and landscapes. Free consultation.',
};

// Home page sections added with the December 2026 design (the layout follows the reference the owner chose; headings are sentence case in
// Gemini's inviting, second-person voice since December 15 2026: short three large photo tiles, the service areas as a line of city names, a journal row). Facts only from the sections above.
// The brand panel under the footer on every page (owner, December 21 2026): this photo, the gold logo (HERO.logo) and the full name as a
// wordmark. The photo is the owner's, not a GCR job, so it carries no caption.
export const BRAND_PANEL = { image: '/images/hillside-home-pool-bay-view-dusk.webp', word: 'Golden City Remodeling' };

export const HOME = {
  listingLink: { label: 'View all roofing', href: '/roofing/' },
  tiles: {
    title: 'Find the right solution for your property',
    items: [
      { label: 'Roofing', text: 'Inspections, repairs, re-roofs and new roofs', href: '/roofing/', image: img('2020/08/rsz_re-roofing-scaled.jpg'), alt: 'Close view of new dark architectural shingles on a roof' },
      { label: 'Residential', text: 'Paint, windows, patios, foundations and remodels', href: '/residential-remodeling/', image: img('2020/08/IMG_3671.jpg'), alt: 'A large two-story home painted blue with white trim' },
      { label: 'Commercial', text: 'Roofing, exterior painting and remodeling for business property', href: '/commercial-roofing-services/', image: '/images/commercial-office-glass-tower-wood-eaves.webp', alt: 'A two-story office building with a glass corner, wood eaves and white walls beside a parking lot' },
    ],
  },
  steps: [
    { image: img('2020/08/Roofing-1.png'), alt: 'Two roofers installing new roofing on a deck' },
    { image: img('2021/01/roof-repair.png'), alt: 'A roofer fastening new asphalt shingles with a nail gun' },
    { image: img('2020/08/rsz_re-roofing-scaled.jpg'), alt: 'Close view of new dark architectural shingles on a roof' },
    { image: img('2020/08/roofing.jpg'), alt: 'A stone and brick home with a new dimensional shingle roof' },
  ],
  areas: {
    label: 'Areas we serve',
    items: [
      { name: 'Los Angeles', href: '/roofing-company-in-los-angeles/', image: '/images/green-craftsman-porch.webp' },
      { name: 'Pasadena', href: '/roofing-in-pasadena-ca/', image: '/images/stucco-at-dusk.webp' },
      { name: 'Whittier', href: '/roofing-contractors-in-whittier-ca/', image: '/images/sage-ranch.webp' },
      { name: 'Burbank', href: '/roofing-contractors-in-burbank-ca/', image: '/images/cedar-entry.webp' },
    ],
    note: 'Three offices',
  },
  testimonyImage: { src: '/images/garden-lounge.webp', alt: 'White timber patio cover above a garden seating area' },
  articles: {
    badge: 'From our blog',
    title: 'We share what we’ve learned on the job.',
    accent: 'on the job.',
    posts: ['/patio-roof-vs-pergola/', '/just-5-of-our-favorite-angelus-paving-stones/', '/4-types-of-roof-tiles/'],
  },
  faq: {
    badge: 'Answers',
    title: 'What homeowners ask us first.',
    accent: 'ask us first.',
    items: [
      ...SERVICES.questions.slice(0, 2).map(([q, a]) => ({ q, a })),
      ...FAQS.items.slice(1, 4),
      ...SERVICES.questions.slice(2).map(([q, a]) => ({ q, a })),
    ],
  },
  journal: { title: 'Read our journal', link: { label: 'View all articles', href: '/blogs/' } },
  cta: { image: '/images/living-room-kitchen-vaulted.webp', text: 'Planning a luxury remodel, room addition or ADU? Tell us about it and we’ll set up a free, in-person consultation.' },
  footer: 'We build luxury home remodels, room additions, ADUs, pools and outdoor living spaces.',
};

// The free consultation steps (owner, December 21 2026: "click cta to a free consultation as an onboarding stepper form"). Every link to the
// estimate page or to #contact opens components/EstimateStepper.jsx over the page; the answers are sent through /api/contact as one
// message. `match` lists other names a service arrives under (the hero finder, the home picker's ?service=, the page the visitor is on).
export const ESTIMATE_FLOW = {
  services: [
    { value: 'Full home remodel', icon: 'blueprint', match: ['Full Home Remodel', '/residential-remodeling/'] },
    { value: 'Room addition', icon: 'bed', match: ['Room Additions', '/room-additions/'] },
    { value: 'ADU or garage conversion', icon: 'garage', match: ['ADUs & Garages', '/adu-garage-conversions/'] },
    { value: 'Kitchen remodeling', icon: 'cooking-pot', match: ['Kitchen Remodeling', '/kitchen-remodeling/'] },
    { value: 'Bathroom remodeling', icon: 'bathtub', match: ['Bathroom Remodeling', '/bathroom-remodeling/'] },
    { value: 'Landscape and hardscape', icon: 'plant', match: ['Landscape & Hardscape', 'Patio cover or pavers', '/landscape-hardscape/', '/patio-covers/', '/pavers-and-cement/'] },
    { value: 'Pool', icon: 'waves', match: ['Pools', '/pools/'] },
    { value: 'Roofing', icon: 'house-line', match: ['/roofing/', '/commercial-roofing-services/'] },
    { value: 'Something else', icon: 'toolbox', match: ['Other', 'Painting', 'Windows or siding', 'Foundation work', 'Solar panels', 'Commercial project'] },
  ],
  property: ['House', 'Condo or townhouse', 'Rental property', 'Business property'],
  timing: ['As soon as possible', 'In the next 1–3 months', 'In 3–6 months', 'Just exploring'],
  callTime: ['Morning', 'Afternoon', 'Evening'],
  reach: ['Phone call', 'Text message', 'Email'],
};

// "From your first visit to the final walkthrough": the remodel steps on the home page (components/ProcessSteps.jsx, owner December 21 2026,
// after buildcover.com's scroll-lit process panel). The steps are the ones the Full Home Remodel page lists (data/pages.js); the photos are
// illustrations from public/images, not GCR jobs.
export const PROCESS = {
  badge: 'How it works',
  title: 'We run every remodel the same way.',
  accent: 'the same way.',
  text: 'Five steps and one project manager, who keeps you posted at each one.',
  steps: [
    { title: 'First visit', text: 'We visit your home for a free consultation, listen to how you use it and measure the rooms.', image: '/images/black-siding-home-wood-garage.webp', alt: 'A single-story home with black vertical siding and a wood garage door at sunset' },
    { title: 'Design', text: 'We draw the new layout and show it to you in renderings before anything is built.', image: '/images/kitchen-cream-marble-island-garden-doors.webp', alt: 'A cream kitchen with a marble island, a walnut-lined range alcove and tall glass doors to the garden' },
    { title: 'Plans, renderings and permits', text: 'We finish the plans and renderings with you, then apply for the permits your city requires.', image: '/images/wood-clad-two-story-home.webp', alt: 'A two-story home with vertical wood siding and wide windows at dusk' },
    { title: 'Construction', text: 'We build, the city inspects along the way, and our project manager keeps you posted.', image: '/images/whole-home-remodel-living-room-kitchen.webp', alt: 'An open living room and kitchen with wood beams and glass doors to the garden' },
    { title: 'Final walkthrough', text: 'Our project manager walks through the finished rooms with you before we call the job done.', image: '/images/kitchen-white-shaker-navy-island.webp', alt: 'A white shaker kitchen with a navy island, white tile, black handles and oak floors' },
  ],
};

// Home page sections after roofreplacementca.com's layout (owner, December 22 2026), in our own words with facts already stated above:
// the planner band under the hero, the reasons to hire us, and the text beside the quick facts card (components/HomeSections.jsx).
export const PLANNER = {
  badge: 'Remodel planner',
  title: 'We start your plan with four quick steps.',
  accent: 'four quick steps.',
  points: [
    { icon: 'blueprint', text: 'Pick your project' },
    { icon: 'house-line', text: 'Tell us about your home' },
    { icon: 'handshake', text: 'We call to set up a visit' },
  ],
  button: 'Free Consultation',
};
export const WHY = {
  badge: 'Why homeowners hire us',
  title: 'We stay with your luxury remodel from start to finish.',
  accent: 'from start to finish.',
  items: [
    { icon: 'hard-hat', title: 'One project manager', text: 'Our project manager keeps you posted from the first visit to the final walkthrough.' },
    { icon: 'blueprint', title: 'Plans, renderings and permits', text: 'We draw the plans, show you the finished rooms in renderings, then handle the permits and inspections.' },
    { icon: 'handshake', title: 'Clear estimates', text: 'We look at the job in person, then list the materials, labor and cleanup.' },
    { icon: 'certificate', title: 'Licensed for the job', text: 'We hold general building, roofing and painting licenses, and we’re bonded and insured.' },
  ],
};
export const FACTS = {
  badge: 'Our first visit',
  title: 'We start with what isn’t working.',
  accent: 'isn’t working.',
  text: 'We walk your home with you. Show us the kitchen doorway everyone squeezes through or the garage you’d like to turn into a place for a parent, and we plan from there.',
  text2: 'Sometimes the answer is a better layout. Sometimes it’s a new room. We go over both with you before you decide.',
};
