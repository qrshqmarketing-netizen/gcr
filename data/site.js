// Everything the home page says about Golden City Remodeling, in one place. The facts come from the company's current site
// (gcr-socal.com, read November 16 and 30 2026): offices, phone numbers, hours, license, services and the Google reviews it shows.
// The wording is our own (the owner asked for copy rewritten, not copied); only the reviews are quoted word for word. Nothing here is
// invented: when a fact changes on the business side, change it here.

export const SITE_URL = 'https://gcr-socal.com';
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
  { name: 'Main office', street: '171 5th Ave, Suite 104', city: 'Redwood City', region: 'CA', zip: '94063', phone: '(650) 610-2484', tel: 'tel:+16506102484', geo: [37.4693928, -122.2073279] },
  { name: 'Catalina St office', street: '611 S Catalina St, Suite 208', city: 'Los Angeles', region: 'CA', zip: '90005', phone: '(310) 361-3271', tel: 'tel:+13103613271' },
  { name: 'Vanowen St office', street: '23705 Vanowen St, #211', city: 'West Hills', region: 'CA', zip: '91307', phone: '(818) 647-9595', tel: 'tel:+18186479595' },
];

// The main menu, the same groups as the current site's header. Paths match the current site's addresses (trailing slash).
// Labels only: the pages themselves are in data/pages.js and data/posts.js (kept out of the header so the browser doesn't load them).
export const FINANCING_URL = 'https://www.mysynchrony.com/MMC/P1200514502';
export const ESTIMATE = { label: 'Free estimate', href: '/free-estimates/' };
export const MENU = [
  {
    label: 'Roofing',
    href: '/roofing/',
    items: [
      { label: 'Roofing overview', href: '/roofing/' },
      { label: 'Roof Inspections', href: '/roofing/roof-inspections/' },
      { label: 'Roof Repair', href: '/roofing/roof-repair/' },
      { label: 'Roof Replacement / Re-Roofing', href: '/roofing/roof-replacement/' },
      { label: 'New Roof Installation', href: '/roofing/new-roof-installation/' },
      { label: 'Storm Damage Roof Repair', href: '/roofing/storm-damage-roof-repair/' },
      { label: 'Wind Damage Roof Repair', href: '/roofing/wind-damage-roof-repair/' },
      { label: 'Roof Leak Repair', href: '/roofing/roof-leak-repair/' },
      { label: 'Emergency Roof Repair', href: '/roofing/emergency-roof-repair/' },
      { label: 'Roof Insurance Claim', href: '/roofing/roof-insurance-claim/' },
    ],
  },
  {
    label: 'Residential',
    href: '/services/',
    items: [
      { label: 'Residential Remodeling', href: '/residential-remodeling/' },
      { label: 'Lifetime Paint', href: '/lifetime-paint/' },
      { label: 'Exterior Painting', href: '/exterior-painting/' },
      { label: 'Window Replacement', href: '/window-replacement/' },
      { label: 'Foundation Retrofitting', href: '/earthquake-retrofitting/' },
      { label: 'Foundation Repair', href: '/foundation-repair/' },
      { label: 'Patio Covers', href: '/patio-covers/' },
      { label: 'Pavers and Cement', href: '/pavers-and-cement/' },
      { label: 'Solar Panels', href: '/solar-panel/' },
      { label: 'Siding Replacement', href: '/siding-replacement/' },
    ],
  },
  {
    label: 'Commercial',
    href: '/services/',
    items: [
      { label: 'Commercial Roofing Services', href: '/commercial-roofing-services/' },
      { label: 'Commercial Exterior Painting', href: '/commercial-exterior-services/' },
      { label: 'Commercial Remodeling', href: '/commercial-remodeling/' },
    ],
  },
  {
    label: 'About',
    href: '/about-us/',
    items: [
      { label: 'About Us', href: '/about-us/' },
      { label: 'All Services', href: '/services/' },
      { label: 'Blog', href: '/blogs/' },
      { label: 'Careers', href: '/careers/' },
      { label: 'Financing', href: FINANCING_URL, external: true },
    ],
  },
  { label: 'Contact', href: '/contact-us/' },
];

export const HERO = {
  badge: 'Remodeling and roofing',
  title: 'Home remodeling, from the roof to every room.', // owner, December 15 2026: a remodeling hero heading, no place name
  text: 'A family-run general contractor for remodels, roofs and exterior paint. Licensed, bonded and insured, and every estimate is free and done in person.',
  cta: { label: 'Get a free estimate', href: '/free-estimates/' },
  image: img('2021/05/Home-Remodeling.png'),
  imageAlt: 'A remodeled two-story home at dusk, its rooms lit, with a pool in the back yard',
  // The photo slider behind the headline (the first one is the page's main photo). Each slide names the kind of work and links to its page.
  slides: [
    { image: img('2021/05/Home-Remodeling.png'), alt: 'A remodeled two-story home at dusk, its rooms lit, with a pool in the back yard', title: 'Home remodeling', tag: 'Residential', href: '/residential-remodeling/' },
    // A video slide (December 11 2026): drone footage of our roofing jobs, from the old site's hero video, silent, 17 seconds. The poster is
    // its first frame and shows until the video plays; the slide stays up for the length of the clip (ms).
    { image: '/images/hero-old-site-poster.webp', video: { webm: '/videos/hero-old-site.webm', mp4: '/videos/hero-old-site-h264.mp4' }, ms: 17000, alt: 'Drone footage of our roofing jobs: an apartment building, new shingle roofs, a crew laying shingles and a flat roof being redone', title: 'Roofing on the job', tag: 'Roofing', href: '/roofing/' },
    { image: img('2021/01/clay-tile-roofing.png'), alt: 'A Spanish-style home with a terracotta clay tile roof under palm trees', title: 'Tile roofing', tag: 'Roofing', href: '/roofing/' },
    { image: img('2020/08/roofing.jpg'), alt: 'A stone and brick home with a new dimensional shingle roof', title: 'Roof replacement', tag: 'Roofing', href: '/roofing/roof-replacement/' },
  ],
  // The bar under the headline: pick the work and the area, and the estimate form opens with both filled in
  finder: { service: 'What do you need?', area: 'Where is the property?', otherArea: 'Somewhere else', button: 'Get a free estimate' },
  // The block at the right of the hero, under the newest article
  work: { label: 'Work with us', text: 'Book a free, in-person estimate for your roof, paint or remodel.', button: 'Start your project' },
  review: {
    text: 'Their team is really friendly and polite. They kept the project clean and got it done in the allotted time.',
    name: 'Glynis Folse',
    source: 'Google review',
  },
};

export const ABOUT = {
  badge: 'About us',
  title: 'Meet the family behind every roof, wall and room',
  text: 'We started Golden City Remodeling in 2014, but our family has been in the building trades for more than three decades. That experience goes into every roof, paint job and remodel we take on, for homeowners and business owners alike. We get to know the building and the people in it before we quote, and a project isn’t finished until a manager has walked it with you and you’re happy with the result.',
  // the second paragraph beside it (December 2026 design), from the license and office facts above
  text2: 'We hold three California contractor licenses under CSLB #1011228: General B, C-39 Roofing and C-33 Painting. That lets one licensed team carry a project from the roof to the paint to the remodel, from our three offices.',
  // the moving row of photos under the intro
  photos: [
    { src: img('2020/08/55-1024x683-1.jpg'), alt: 'A craftsman-style home with a new roof and a wide driveway' },
    { src: img('2020/08/architecture-building-driveway-186077-1024x683-1.jpg'), alt: 'A two-story home at dusk with lit windows and a clean driveway' },
    { src: img('2020/08/marvin-ultimate-lift-and-slide-doors-2-1024x683-1.jpg'), alt: 'A modern home with a deep wood-clad roof overhang above a patio' },
    { src: img('2020/08/rsz_exterior-11-1024x683-1.jpg'), alt: 'A blue two-story home with a wide wood deck above its garage' },
    { src: img('2020/08/regaling-patio-design-ideas-patio-design-ideas-tips-in-an-outdoor-garden-as-wells-as-advice-patio-design-ideas_1-1024x683-1.jpg'), alt: 'An outdoor patio with a stone fireplace and seating on pavers' },
    { src: img('2020/08/rsz_94bd4c2d18a9772f3aaa385c1138920a-1024x683-1.jpg'), alt: 'A freshly painted single-story home with a white porch railing' },
  ],
  stats: [
    { value: 30, suffix: '+', title: 'Years of experience', text: 'Three decades of hands-on building experience in the family behind GCR' },
    { value: 70, suffix: '%', title: 'Returning and referred clients', text: 'Roughly seven in ten jobs come from repeat clients or people they sent our way' },
    { value: 3, suffix: '', title: 'Contractor licenses', text: 'General B, C-39 Roofing and C-33 Painting, CSLB #1011228' },
    { value: 100, suffix: '%', title: 'Satisfaction', text: 'A manager signs off with you in person before any job is called done' },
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
  badge: 'Services',
  title: 'One team for your roof, your paint and your remodel',
  text: 'One licensed team for the roof, the paint and the remodel, on homes and commercial property',
  items: [
    {
      href: '/roofing/',
      icon: 'roof',
      title: 'Roofing',
      text: 'We repair sections or replace the whole roof, on homes and commercial buildings, and handle inspections, leaks and storm damage.',
      image: img('2020/08/rsz_re-roofing-scaled.jpg'),
      alt: 'Close view of new dark architectural shingles on a roof',
    },
    {
      href: '/exterior-painting/',
      icon: 'paint',
      title: 'Exterior painting',
      text: 'Our painters prep every surface first, so the new finish protects your siding and trim and lasts.',
      image: img('2020/08/IMG_3671.jpg'),
      alt: 'A large two-story home painted blue with white trim',
    },
    {
      href: '/lifetime-paint/',
      icon: 'sun',
      title: 'Heat-resistant paint',
      text: 'Elastomeric coating that stays flexible and keeps more of the sun’s heat out of the house.',
      image: img('2020/08/rsz_1painting-windows-1024x683-1.jpg'),
      alt: 'A home painted deep green with crisp white window trim',
    },
    {
      href: '/window-replacement/',
      icon: 'window',
      title: 'Windows',
      text: 'New windows replaced and installed, and scheduled alongside your roof, paint or remodel if you like.',
      image: img('2020/08/Windows-1-1024x683-1.jpg'),
      alt: 'A bright breakfast room with new floor-to-ceiling windows',
    },
    {
      href: '/patio-covers/',
      icon: 'patio',
      title: 'Patio covers',
      text: 'Custom patio covers, designed and built to fit your house.',
      image: img('2020/08/Patio-2-1024x683-1.jpg'),
      alt: 'A white patio cover with ceiling fans over a furnished patio',
    },
    {
      href: '/pavers-and-cement/',
      icon: 'pavers',
      title: 'Pavers and cement',
      text: 'Stone pavers or poured concrete for patios, driveways, pool decks and garden paths.',
      image: img('2020/08/brick-pavers-tampa-1024x683-1.jpg'),
      alt: 'A front entry paved in a circular stone paver pattern',
    },
    {
      href: '/earthquake-retrofitting/',
      icon: 'foundation',
      title: 'Foundation retrofitting',
      text: 'Foundation repairs and earthquake retrofits for homes and buildings.',
      image: img('2020/08/Foundation-2-1-1024x683-1.jpg'),
      alt: 'A foundation vent set in new framing above a concrete footing',
    },
    {
      href: '/solar-panel/',
      icon: 'solar',
      title: 'Solar panels',
      text: 'Solar panels installed by the same licensed team that looks after your roof.',
      image: img('2020/08/solar2-1024x683-1.jpg'),
      alt: 'Solar panels installed on a dark shingle roof',
    },
  ],
  more: 'Kitchens, bathrooms, driveways, electric panels, stucco and siding are on our list too, and business owners can call us for commercial roofing, painting and remodeling.',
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
      tags: ['Free estimate', 'Financing available'],
      quote: 'I originally called for an estimate, but after speaking to them about the many different options, I was confident they could get the job done.',
      name: 'Abdiel Thaddeus',
      image: img('2020/08/rsz_amsterdam-home-renovation-project-livingroom-scaled.jpg'),
      alt: 'A renovated living room with wood floors and large windows',
    },
    {
      title: 'We handle everything, start to finish',
      text: 'You won’t be chasing paperwork. We draw up the plan, pull the permits, do the work and book the inspections. Holding a General B license alongside our specialty licenses means our crews can solve whatever turns up on site.',
      tags: ['Planning and permits', 'Inspections arranged'],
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
  title: 'Hear it from our clients',
  text: 'What homeowners say about working with Golden City Remodeling, in their own words on Google.',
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
    { q: 'What areas do you serve?', a: 'We work on homes and businesses around our three offices. Give us a call to check your address.' },
    { q: 'Are you licensed and insured?', a: 'Yes. We are licensed, bonded and insured, and we hold three California contractor licenses under CSLB #1011228: General B, C-39 Roofing and C-33 Painting.' },
    { q: 'Do you offer free estimates?', a: 'Yes, and they happen in person. We look at the actual job before we price it, and the quote lists materials, installation and cleanup up front.' },
    { q: 'Do you offer financing?', a: 'Yes. Financing lets you start the project now and pay over time. Bring it up during your estimate and we’ll go through the options.' },
    { q: 'Do you guarantee your work?', a: 'Yes. On top of each manufacturer’s warranty we guarantee our own workmanship: if something we built gives you trouble, we pay for the labor, parts and whatever else the fix takes.' },
    { q: 'Do you handle permits and inspections?', a: 'Yes. Planning, permits, the work itself and booking the inspections are all part of the job, so you don’t have to deal with the city yourself.' },
    { q: 'Do you offer any discounts?', a: 'Yes. Seniors, veterans, active duty military, police and front-line medical workers get a discount. Mention it when you book your estimate.' },
    { q: 'What roofing services do you offer?', a: 'Inspections, repairs, full replacements and re-roofs, new installations, leak repair, storm and wind damage repair, emergency repairs, and help with roof insurance claims, for houses and commercial buildings.' },
    { q: 'What roofing materials do you install?', a: 'Homes get asphalt shingles or tile. Flat residential roofs and commercial buildings get CertainTeed commercial systems, and our roofing materials come from CertainTeed and Owens Corning.' },
    { q: 'What kinds of projects do you take on?', a: 'Roofs first, plus exterior painting, heat-resistant paint, windows, patio covers, pavers and concrete, foundation retrofits and solar, on homes and commercial property. Kitchens, bathrooms, electric panels, stucco and siding too.' },
  ],
};

export const CONTACT = {
  badge: 'Contact',
  title: 'Ready to start? Get in touch',
  text: 'Tell us about the project or ask us anything. Call the office nearest you or use the form, and we’ll set up a free estimate.',
  services: ['Roofing', 'Commercial roofing', 'Exterior painting', 'Commercial exterior painting', 'Heat-resistant (lifetime) paint', 'Windows', 'Patio covers', 'Pavers and cement', 'Foundation retrofitting', 'Solar', 'Other'],
};

export const META = {
  title: 'Golden City Remodeling, Inc.', // owner, December 15 2026 (the legal name, as the home page title)
  description: 'Get roofing, painting and remodeling from a family-run contractor. Licensed, bonded and insured, with free in-person estimates.',
};

// Home page sections added with the December 2026 design (the layout follows the reference the owner chose; headings are sentence case in
// Gemini's inviting, second-person voice since December 15 2026: short three large photo tiles, the service areas as a line of city names, a journal row). Facts only from the sections above.
export const HOME = {
  listingLink: { label: 'View all roofing', href: '/roofing/' },
  tiles: {
    title: 'Find the right solution for your property',
    items: [
      { label: 'Roofing', text: 'Inspections, repairs, re-roofs and new roofs', href: '/roofing/', image: img('2020/08/rsz_re-roofing-scaled.jpg'), alt: 'Close view of new dark architectural shingles on a roof' },
      { label: 'Residential', text: 'Paint, windows, patios, foundations and remodels', href: '/residential-remodeling/', image: img('2020/08/IMG_3671.jpg'), alt: 'A large two-story home painted blue with white trim' },
      { label: 'Commercial', text: 'Roofing, exterior painting and remodeling for business property', href: '/commercial-roofing-services/', image: img('2021/01/flat-tile-roof.png'), alt: 'A building’s white flat roof with vents and skylights, seen from above between tile roofs' },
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
      { name: 'Los Angeles', href: '/roofing-company-in-los-angeles/', image: img('2020/08/55-1024x683-1.jpg') },
      { name: 'Pasadena', href: '/roofing-in-pasadena-ca/', image: img('2020/08/architecture-building-driveway-186077-1024x683-1.jpg') },
      { name: 'Whittier', href: '/roofing-contractors-in-whittier-ca/', image: img('2020/08/rsz_94bd4c2d18a9772f3aaa385c1138920a-1024x683-1.jpg') },
      { name: 'Burbank', href: '/roofing-contractors-in-burbank-ca/', image: img('2020/08/rsz_exterior-11-1024x683-1.jpg') },
    ],
    note: 'Three offices',
  },
  testimonyImage: { src: img('2020/08/Patio-2-1024x683-1.jpg'), alt: 'A white patio cover with ceiling fans over a furnished patio' },
  journal: { title: 'Read our journal', link: { label: 'View all articles', href: '/blogs/' } },
  cta: { image: img('2021/05/Home-Remodeling.png'), text: 'Planning a roof, a paint job or a remodel? Tell us about it and we’ll set up a free, in-person estimate.' },
  footer: 'Roofing, painting and remodeling for homes and businesses, from a family-run, licensed team.',
};
