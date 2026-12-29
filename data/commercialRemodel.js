// The Commercial Remodeling page's own sections (/commercial-remodeling/, components/CommercialRemodelPage.jsx; owner, December 22 2026:
// "now adapt the '/commercial-remodeling/' page"), in the approach of the other redesigned service pages (patterns after
// roofreplacementca.com, no text from there). Company-first voice; the kinds of space, the four reasons to remodel, the restaurant kitchen,
// the office aims, added apartments, hotel upgrades and the free consultation are what this page already said; plans, permits and the final
// walk are on the site's other service pages; the rest is general guidance. No prices, timelines, rent or revenue figures. The title,
// description, H1, intro and hero photo are in data/pages.js, the questions in data/faqs.js.
export const COMMERCIAL_REMODEL = {
  planner: {
    badge: 'Space planner',
    title: 'What’s holding your space back?',
    accent: 'your space back?',
    text: 'Pick your business and the problem. We’ll add both to your free consultation request.',
    typeLabel: 'What kind of space is it?',
    whyLabel: 'What’s the problem?',
    button: 'Free Consultation',
    types: [
      { id: 'office', name: 'Office' },
      { id: 'restaurant', name: 'Restaurant or bar' },
      { id: 'hotel', name: 'Hotel' },
      { id: 'apartments', name: 'Apartments' },
    ],
    why: [
      { id: 'room', name: 'Too crowded', text: 'We look for space you already have before we talk about adding more.' },
      { id: 'slow', name: 'Slow layout', text: 'Show us the walk your staff make all day. We’ll look for a shorter one.' },
      { id: 'dated', name: 'Looks dated', text: 'We start with what people see first when they walk in.' },
      { id: 'grow', name: 'Ready to grow', text: 'We check where the building can grow and what your city allows.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'One contractor for the whole job.',
    accent: 'for the whole job.',
    ask: 'Who do I call about…',
    rows: ['The plans', 'The permits', 'The building work', 'A change of mind'],
    answer: 'GCR',
  },
  order: {
    badge: 'Restaurants and bars',
    title: 'Follow one order through the kitchen.',
    accent: 'through the kitchen.',
    text: 'Every extra step slows down dinner. Switch layouts and watch the walk get shorter.',
    label: 'Kitchen layout',
    layouts: [
      { id: 'old', name: 'Before', text: 'Cooks cross the kitchen, and each other, for every plate.' },
      { id: 'new', name: 'After', text: 'Each stop leads to the next one, and the plate ends up by the door.' },
    ],
    stops: ['Take it out', 'Prep it', 'Cook it', 'Plate it', 'Send it out'],
    note: 'We remodel the dining room and bar too, so the whole place feels like one idea.',
  },
  office: {
    badge: 'Offices',
    title: 'Every office needs a quiet corner.',
    accent: 'a quiet corner.',
    text: 'People work better when the room fits the task. We plan the layout, colors and materials around three kinds of work.',
    items: [
      { id: 'focus', title: 'Heads down', text: 'Desks away from the door, with softer surfaces that soak up sound.' },
      { id: 'talk', title: 'Heads together', text: 'A room with a door, so one meeting doesn’t stop everyone.' },
      { id: 'rest', title: 'Heads up', text: 'A bright place to eat lunch that isn’t a desk.' },
    ],
  },
  units: {
    badge: 'Apartment buildings',
    title: 'More homes on the same address.',
    accent: 'on the same address.',
    text: 'We add onto existing buildings to create more units. The added rent helps recover the cost of the work. Here’s what we look at first.',
    items: [
      { title: 'The rules', text: 'Your city decides how many homes the lot can hold.' },
      { title: 'The parking', text: 'New homes can mean new spaces, or a new plan for the old ones.' },
      { title: 'The utilities', text: 'Water, power and sewer lines have to handle more kitchens and baths.' },
      { title: 'Your tenants', text: 'People need a safe way in and out while we build.' },
    ],
  },
  stay: {
    badge: 'Hotels',
    title: 'A stay in four moments.',
    accent: 'in four moments.',
    text: 'Guests remember how a stay felt. We look at the rooms the way they do.',
    items: [
      { time: 'Check-in', text: 'Is the desk easy to find with a suitcase in each hand?' },
      { time: 'The hallway', text: 'Is it bright, quiet and easy to follow?' },
      { time: 'The bathroom', text: 'Do the shower, light and shelf feel worth the stay?' },
      { time: 'Lights out', text: 'Can you reach the switch and a plug from the bed?' },
    ],
    card: 'Room key',
  },
  open: {
    badge: 'While we build',
    title: 'Stay open, or close for a while?',
    accent: 'or close for a while?',
    items: [
      { id: 'open', sign: 'Open', title: 'We build in parts', points: ['You keep serving customers.', 'We close off one area at a time.', 'It takes more planning and more moving around.'] },
      { id: 'closed', sign: 'Closed', title: 'We build all at once', points: ['The whole space is free to work in.', 'No dust or noise around customers.', 'You’ll need a plan for staff and bookings.'] },
    ],
    note: 'We’ll talk through both before you choose.',
  },
  steps: {
    badge: 'How it goes',
    title: 'Five floors, one ride up.',
    accent: 'one ride up.',
    items: [
      { title: 'We talk', text: 'You tell us your goals and what isn’t working.' },
      { title: 'We look', text: 'We visit the space and give you a free consultation.' },
      { title: 'We plan', text: 'We work out the layout and materials, and handle the permits.' },
      { title: 'We build', text: 'Your project manager keeps you up to date as we go.' },
      { title: 'We walk it', text: 'We go through the finished space together.' },
    ],
    drawn: 'The 3D scenes on this page are illustrations, not photos of our jobs.',
  },
  areas: { badge: 'Where we work', title: 'We remodel businesses around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you remodel.', accent: 'before you remodel.' },
  next: {
    badge: 'Related work',
    title: 'More for your building.',
    accent: 'your building.',
    services: [
      { title: 'Commercial painting', href: '/commercial-exterior-services/', image: '/images/commercial-office-glass-tower-wood-eaves.webp' },
      { title: 'Commercial roofing', href: '/commercial-roofing-services/', image: 'https://gcr-socal.com/wp-content/uploads/2020/08/3.-Foam-anf-1st-Elastomeric-commercial-roof.jpeg' },
      '/window-replacement/',
      { title: 'Solar panels', href: '/solar-panel/', image: '/images/solar-panel-aerial.webp' },
    ],
  },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const COMMERCIAL_REMODEL_SECTIONS = ['what', 'order', 'office', 'units', 'stay', 'open', 'steps'].map((k) => ({ heading: COMMERCIAL_REMODEL[k].title.replace(/\.$/, ''), blocks: [] }));
