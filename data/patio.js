// The Patio Covers page's own sections (/patio-covers/, components/PatioPage.jsx; owner, December 22 2026: "now adapt the '/patio-covers/'
// page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text from there). Company-first
// voice; the three covers, the patio work, permits, carports and financing are what this page and the patio roof vs. pergola post already
// said, the rest is general guidance. No prices, sizes, set timelines or guarantees. The title, description, H1 and intro are in
// data/pages.js, the questions in data/faqs.js.
export const PATIO = {
  planner: {
    badge: 'Patio planner',
    title: 'What will you do in the shade?',
    accent: 'in the shade?',
    text: 'Pick a cover and what goes under it. We’ll add both to your free consultation request.',
    coverLabel: 'Which cover do you like?',
    useLabel: 'What goes under it?',
    button: 'Free Consultation',
    covers: [
      { id: 'solid', name: 'Solid', text: 'A solid Alumawood cover gives full shade and needs no wiring.' },
      { id: 'insulated', name: 'Insulated', text: 'We build an insulated cover to take lights and a ceiling fan.' },
      { id: 'lattice', name: 'Lattice', text: 'A lattice cover gives dappled shade and keeps the sky in view.' },
      { id: 'unsure', name: 'Not sure', text: 'We’ll go through all three with you in your yard.' },
    ],
    uses: [
      { id: 'dining', name: 'A dining table', text: 'We’ll plan for chairs that slide out.' },
      { id: 'lounge', name: 'A sofa', text: 'Tell us when you sit outside, so we can plan for the sun at that hour.' },
      { id: 'grill', name: 'A grill', text: 'Check your grill’s manual for how much open space it needs.' },
      { id: 'car', name: 'A car or boat', text: 'We build carports the same way we build patio covers.' },
    ],
  },
  what: { badge: 'What it is', title: 'One more room, without the walls.', accent: 'without the walls.', image: '/images/patio-cover-poolside-lounge-swings.webp', alt: 'A covered wood deck with two sofas and two hanging daybeds, looking down a long pool' },
  weather: {
    badge: 'Three covers, one yard',
    title: 'See each one in sun, rain and dark.',
    accent: 'sun, rain and dark.',
    text: 'Pick a time and compare what you’d get underneath.',
    label: 'What’s it like outside?',
    modes: [
      { id: 'sun', name: 'Sunny noon' },
      { id: 'rain', name: 'Rainy day' },
      { id: 'night', name: 'After dark' },
    ],
    covers: [
      { id: 'solid', name: 'Solid Alumawood', sun: 'Full shade.', rain: 'Rain stays off the table.', night: 'Simple and quiet, with no wiring.' },
      { id: 'insulated', name: 'Insulated', sun: 'Full shade, with a fan if you want one.', rain: 'Rain stays off, and the lights can stay on.', night: 'Lights and a fan make it an evening room.' },
      { id: 'lattice', name: 'Lattice', sun: 'Dappled shade that moves with the sun.', rain: 'Rain comes through the gaps.', night: 'An open view of the night sky.' },
    ],
    link: { label: 'Patio roof or pergola? Read how they compare', href: '/patio-roof-vs-pergola/' },
  },
  measure: {
    badge: 'Before our visit',
    title: 'Four things to try in your yard.',
    accent: 'in your yard.',
    text: 'You don’t need a drawing. A few chairs and a garden hose will do.',
    items: [
      { title: 'The door', text: 'Open it all the way. The cover should reach past the step.' },
      { title: 'The chairs', text: 'Set the table and pull every chair out. That’s the space to shade.' },
      { title: 'The low sun', text: 'Sit down late in the day and see where the sun gets in your eyes.' },
      { title: 'The edge', text: 'Lay a hose where you’d like the cover to end, then look at it from indoors.' },
    ],
  },
  ground: {
    badge: 'From the ground up',
    title: 'We look at the patio before the cover.',
    accent: 'before the cover.',
    items: [
      { id: 'keep', title: 'The patio is in good shape', text: 'We check that it suits the new posts, then build the cover over it.' },
      { id: 'new', title: 'It’s too small or worn', text: 'We fix that first. Our crews lay a new patio with quality paving stones, then we build the cover.', link: { label: 'See pavers and cement', href: '/pavers-and-cement/' } },
    ],
    note: 'We’re a General B contractor, so we handle both parts of the job.',
  },
  steps: {
    badge: 'How it goes',
    title: 'From our first visit to your first evening out.',
    accent: 'your first evening out.',
    text: 'We finish many patio covers within a few days.',
    play: 'Play',
    pause: 'Pause',
    note: 'The pictures of this yard are illustrations, not photos of a finished job.',
    items: [
      { title: 'We visit', text: 'We see the yard, the house and how the sun moves.' },
      { title: 'We design it', text: 'We draw a cover that looks like it belongs to your home.' },
      { title: 'We get the permits', text: 'We handle the paperwork.' },
      { title: 'We build it', text: 'Patio first if it needs work, then the cover.' },
      { title: 'We clean up', text: 'You bring out the chairs.' },
    ],
  },
  carport: {
    badge: 'Carports too',
    title: 'Shade for the car as well.',
    accent: 'as well.',
    paras: ['We use the same construction for carports. The covered space keeps the sun’s rays off your cars, your boat and anything else you’d rather not leave out.', 'We offer financing if you’d like to spread out the cost.'],
    image: 'https://gcr-socal.com/wp-content/uploads/2020/08/Patio-5-1024x683-1.jpg',
    alt: 'A patio cover built to serve as a carport',
  },
  areas: { badge: 'Where we work', title: 'We build patio covers around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you add a cover.', accent: 'before you add a cover.' },
  next: { badge: 'Related work', title: 'More room to live in.', accent: 'to live in.', services: ['/room-additions/', '/adu-garage-conversions/', '/exterior-painting/', '/window-replacement/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const PATIO_SECTIONS = ['what', 'weather', 'measure', 'ground', 'steps', 'carport'].map((k) => ({ heading: PATIO[k].title.replace(/\.$/, ''), blocks: [] }));
