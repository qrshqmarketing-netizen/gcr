// The Pavers and Cement page's own sections (/pavers-and-cement/, components/PaversPage.jsx; owner, December 22 2026: "now adapt the
// '/pavers-and-cement/' page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text from
// there). Company-first voice; Angelus, the three places, the quote and financing are what this page and the Angelus post already said, the
// rest is general guidance. No prices, depths, timelines or warranties. The title, description, H1 and intro are in data/pages.js, the
// questions in data/faqs.js.
export const PAVERS = {
  planner: {
    badge: 'Pattern planner',
    title: 'What would you like to walk on?',
    accent: 'to walk on?',
    text: 'Pick a place, a pattern and a color. We’ll add them to your free estimate request.',
    placeLabel: 'Where is it?',
    patternLabel: 'Which pattern?',
    colorLabel: 'Which color?',
    button: 'Plan my pavers',
    places: [
      { id: 'driveway', name: 'Driveway' },
      { id: 'walkway', name: 'Walkway' },
      { id: 'patio', name: 'Patio' },
    ],
    patterns: [
      { id: 'herringbone', name: 'Herringbone', text: 'The stones lock against each other, which makes this a favorite for driveways.' },
      { id: 'running', name: 'Running bond', text: 'Long, even rows lead the eye along a path.' },
      { id: 'basket', name: 'Basket weave', text: 'Pairs of stones turn back and forth, for an older, softer look.' },
      { id: 'squares', name: 'Large squares', text: 'Big stones and few lines give a calm, modern look.' },
      { id: 'concrete', name: 'Plain concrete', text: 'We pour concrete too, if you’d rather have one smooth surface.' },
    ],
    colors: [
      { id: 'sand', name: 'Sand', tones: ['#d8c39a', '#cdb589', '#e0cda8'] },
      { id: 'terracotta', name: 'Terracotta', tones: ['#b9694a', '#a85b3f', '#c67a59'] },
      { id: 'gray', name: 'Gray', tones: ['#aeb2b3', '#9da2a4', '#bdc0c0'] },
      { id: 'charcoal', name: 'Charcoal', tones: ['#6a6f73', '#5c6165', '#787d81'] },
    ],
    note: 'Colors here are only a guide. We’ll bring real choices to you.',
  },
  what: { badge: 'What it is', title: 'Stones that lock together, set by hand.', accent: 'set by hand.', image: '/images/paver-path.webp', alt: 'Rectangular concrete pavers with a dark border along a garden path' },
  where: {
    badge: 'Where we lay them',
    title: 'Follow the pavers from the street in.',
    accent: 'from the street in.',
    items: [
      { title: 'Driveway', text: 'It carries your cars every day and it’s the first thing people see.' },
      { title: 'Walkway', text: 'It guides guests to the door and keeps feet off the lawn.' },
      { title: 'Patio', text: 'It gives you more room to relax and have people over.' },
    ],
    link: { label: 'Add shade with a patio cover', href: '/patio-covers/' },
  },
  layers: {
    badge: 'Under the stones',
    title: 'Most of the work ends up out of sight.',
    accent: 'out of sight.',
    text: 'A paver surface is only as good as the ground beneath it. Drag the slider to build one up.',
    label: 'How far the work has got',
    from: 'Bare ground',
    to: 'Finished',
    items: [
      { name: 'Ground', text: 'We dig out the old surface and pack the soil firm.' },
      { name: 'Base rock', text: 'Crushed rock spreads the weight and lets water drain.' },
      { name: 'Sand', text: 'A smooth bed of sand lets each stone sit level.' },
      { name: 'Pavers', text: 'We set the stones by hand and hold the edges in place.' },
      { name: 'Joint sand', text: 'Sand swept into the gaps locks the stones together.' },
    ],
    note: 'The layers aren’t drawn to scale. What yours needs depends on your soil and what the surface will carry.',
  },
  versus: {
    badge: 'Pavers or concrete?',
    title: 'We lay both, so we can be honest.',
    accent: 'we can be honest.',
    heads: ['Pavers', 'Concrete'],
    rows: [
      { name: 'The look', a: 'Many colors, shapes and patterns', b: 'One smooth, simple surface' },
      { name: 'When the ground shifts', a: 'Single stones can be lifted and reset', b: 'The slab can crack' },
      { name: 'To reach a pipe', a: 'Lift the stones, then put them back', b: 'Cut the slab, then patch it' },
      { name: 'Looking after it', a: 'Sweep it and top up the sand in the gaps', b: 'Sweep it and watch for cracks' },
    ],
  },
  stones: {
    badge: 'Our favorites',
    title: 'Five we love to work with.',
    accent: 'to work with.',
    text: 'We buy our pavers from Angelus Paving Stones, a company that has made them since 1946.',
    items: [
      { name: 'Bishops Hat', text: 'A parquet-style paver for pools, patios and front entries.' },
      { name: 'Symetry®', text: 'Clean and balanced. It suits a formal front walk.' },
      { name: 'Turfstone', text: 'An open grid that lets rain soak in and grass grow through.' },
      { name: 'Rustic Wall Stone', text: 'Rough faces for fire pits, grills and outdoor tables.' },
      { name: 'Planter Wall', text: 'Holds back raised beds and follows a curve.' },
    ],
    end: 'Have another style in mind? We can very likely get it from Angelus.',
    link: { label: 'Read more about our five favorites', href: '/just-5-of-our-favorite-angelus-paving-stones/' },
  },
  steps: {
    badge: 'How it goes',
    title: 'Five steps to your front door.',
    accent: 'your front door.',
    items: [
      { title: 'We visit', text: 'A project manager looks at your property for free.' },
      { title: 'You choose', text: 'We go over colors and layouts with you.' },
      { title: 'We quote', text: 'You see materials, installation and cleanup listed.' },
      { title: 'We prepare', text: 'We get the ground right before a stone goes down.' },
      { title: 'We lay', text: 'We set each stone with care, then clean up.' },
    ],
  },
  start: {
    badge: 'Get started',
    title: 'Walk the space with us.',
    accent: 'with us.',
    paras: ['Tell us what bothers you about it now. Puddles after rain, stones that rock and a path nobody uses all help us plan.', 'We offer flexible financing, so you can start now instead of saving up.'],
    image: '/images/ranch-home-pavers-pool-pergola.webp',
    alt: 'Large concrete pavers with greenery in the joints between a pool and a fire pit',
  },
  areas: { badge: 'Where we work', title: 'We lay pavers around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you choose pavers.', accent: 'before you choose pavers.' },
  next: { badge: 'Related work', title: 'Now look up from the driveway.', accent: 'from the driveway.', services: ['/exterior-painting/', '/adu-garage-conversions/', '/room-additions/', '/roofing/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const PAVERS_SECTIONS = ['what', 'where', 'layers', 'versus', 'stones', 'steps', 'start'].map((k) => ({ heading: PAVERS[k].title.replace(/\.$/, ''), blocks: [] }));
