// The ADU & garage conversions page's own sections (/adu-garage-conversions/, components/AduPage.jsx; owner, December 22 2026: "adapt the
// context … layout and elements and components unique to this topic", after roofreplacementca.com/roofing-repair/). Patterns only, no text
// from there. Company-first voice; the facts are the ones this page already stated, the rest is general guidance. No prices, sizes,
// timelines, code numbers or guarantees. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const ADU = {
  // The reference's calculator band: two questions pick one of the four kinds of ADU and light it up on the drawing
  finder: {
    badge: 'ADU finder',
    title: 'Which ADU fits your property?',
    accent: 'fits your property?',
    text: 'Answer two questions and see where we’d start. Your answers go into the free consultation request.',
    whoLabel: 'Who’s moving in?',
    spaceLabel: 'What space could you use?',
    startLabel: 'We’d start with',
    button: 'Free Consultation',
    note: 'Your city’s rules decide which kinds your lot allows. We check them on the first visit.',
    who: [
      { id: 'parent', name: 'A parent', short: 'for a parent', text: 'For a parent, we keep the path to your house short and give them their own front door.' },
      { id: 'kid', name: 'A grown child', short: 'for a grown child', text: 'For a grown child, we plan a separate entrance, so they come and go on their own.' },
      { id: 'tenant', name: 'A tenant', short: 'for a tenant', text: 'For a tenant, we look at street access and privacy between the windows first.' },
      { id: 'guest', name: 'Guests', short: 'for guests', text: 'For guests, we look at a simple layout close to your house.' },
    ],
    spaces: [
      { id: 'garage', name: 'The garage', type: 'Garage conversion', text: 'The walls, roof and floor are already there. You’d give up the parking and storage.' },
      { id: 'yard', name: 'The back yard', type: 'Detached ADU', text: 'A separate small home, built new from the foundation up. You keep the garage.' },
      { id: 'side', name: 'Beside the house', type: 'Attached ADU', text: 'Built onto the side or back of your house, with its own entrance.' },
      { id: 'room', name: 'A room inside', type: 'Junior ADU', text: 'A smaller unit made from space inside your house, with its own entrance.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'A second home on the lot you own.',
    accent: 'the lot you own.',
    image: '/images/adu-kitchenette-garden-doors.webp', // the video's first frame, its fallback
    alt: 'Luxury ADUs and garage conversions idea: inside a compact ADU, with a skylight, an oak kitchenette and doors to the garden',
    video: '/videos/adu-kitchenette-zoom.webm',
  },
  // The reference's "warning signs", as what we look at in the garage, next to a garage door that lifts
  garage: {
    badge: 'Garage conversions',
    title: 'Can your garage become a home?',
    accent: 'become a home?',
    text: 'Lift the door to picture it. Then see what we check in the real one.',
    slider: 'Lift the garage door',
    caption: 'In the finished home, a wall with a window and a front door usually replaces the garage door.',
    items: [
      { title: 'The floor', text: 'We check its level and condition.' },
      { title: 'The ceiling', text: 'We measure the height you’d live with.' },
      { title: 'The structure', text: 'We look at the condition of the walls and roof.' },
      { title: 'Windows', text: 'We plan where daylight and fresh air come in.' },
      { title: 'Water, sewer and power', text: 'We measure how far they are. A bathroom near existing pipes means less floor to open.' },
      { title: 'Your storage', text: 'We talk through what you’d lose and where it could go.' },
    ],
    note: 'These are also the things that move the price of a conversion.',
  },
  versus: {
    badge: 'Two main options',
    title: 'Garage conversion or detached ADU?',
    accent: 'detached ADU?',
    text: 'We walk through both with you on site.',
    options: ['Garage conversion', 'Detached ADU'],
    // The same garage and the same yard, before and after
    splits: [
      { id: 'garage', label: 'Drag to compare the garage today with the finished home', before: 'Garage', after: 'Garage conversion', rest: 40 },
      { id: 'yard', label: 'Drag to compare the empty yard with the detached ADU', before: 'Yard', after: 'Detached ADU', rest: 22 },
    ],
    rows: [
      ['Where we start', 'Walls, a roof and a floor that are already there', 'A new foundation'],
      ['Your garage', 'Becomes the home', 'Stays a garage'],
      ['Your yard', 'Stays mostly as it is', 'Gives up some space'],
      ['The layout', 'Works within the garage’s walls', 'More freedom over size and shape'],
      ['Often suits', 'A garage you rarely park in', 'A yard with room to spare'],
    ],
  },
  // Owner's photos, December 29 2026 ("add detached adu's"); design images, not GCR jobs, so no caption says so
  detached: {
    badge: 'Detached ADUs',
    title: 'A small home, standing on its own.',
    accent: 'standing on its own.',
    text: 'A detached ADU is built new, so we can choose the roof, the windows and the way it faces the yard.',
    photos: [
      { image: '/images/adu-detached-charcoal-siding-sloped-roof.webp', alt: 'A detached backyard ADU with charcoal siding, a sloped roof on exposed wood beams and glass doors onto a paver patio at dusk', title: 'A roof that lifts', text: 'The roof rises toward the patio, so high windows bring in light above the doors.' },
      { image: '/images/adu-detached-white-stucco-stone-cedar.webp', alt: 'A detached white stucco ADU with cedar siding, a dark stone corner and a row of high windows at dusk', title: 'High windows, private walls', text: 'Glass above eye level brings in light without a view into the yard next door.' },
      { image: '/images/adu-detached-dark-wood-folding-doors.webp', alt: 'A detached ADU in dark wood with a cedar entry, four folding glass doors and its own front door among trees', title: 'Doors that fold away', text: 'A wide opening joins the living room to the patio, beside a front door of its own.' },
    ],
    note: 'We chose these photos to show design ideas. They aren’t homes we’ve built.',
  },
  lines: {
    badge: 'Under the yard',
    title: 'We trace the lines before we draw the kitchen.',
    accent: 'before we draw the kitchen.',
    text: 'Water, sewer and power decide much of the layout, so we find them first.',
    items: [
      { title: 'Main electrical panel', text: 'We check whether it can carry a second kitchen and bathroom.' },
      { title: 'Water', text: 'We find where the line runs today and how far a new one would travel.' },
      { title: 'Sewer', text: 'We look at the route from the new bathroom and kitchen to your sewer line.' },
    ],
  },
  privacy: {
    labels: { house: 'Your house', adu: 'ADU', yard: 'Your yard', street: 'Street' },
    badge: 'Two front doors',
    title: 'Close to family, with a door of their own.',
    accent: 'a door of their own.',
    items: [
      { title: 'A path from the street', text: 'We walk the route to the new front door, so nobody has to cross your living room.' },
      { title: 'Windows that don’t face each other', text: 'We may shift a window or turn the entrance toward a side path.' },
      { title: 'Outdoor space for each home', text: 'We look at how much yard each household would have.' },
    ],
  },
  // The reference's process, as a set of plan sheets
  plans: {
    badge: 'Plans, renderings and permits',
    title: 'One set of plans, from first visit to front door.',
    accent: 'first visit to front door.',
    text: 'An ADU is a home of its own, so the city reviews the plans before we build.',
    play: 'Play',
    pause: 'Pause',
    note: 'The pictures on this page are illustrations.',
    sheets: [
      { title: 'First visit', text: 'We walk the lot, look at the garage and check your city’s rules.' },
      { title: 'Drawings and renderings', text: 'We draw every room, then show you the finished home in renderings.' },
      { title: 'City review', text: 'We handle the permit application. Your project manager keeps you updated.' },
      { title: 'Construction', text: 'We build it, with city inspections along the way.' },
      { title: 'Walkthrough', text: 'We walk the finished home with you.' },
    ],
  },
  strip: { title: 'Not sure what your lot allows?', text: 'We’ll visit, look at the garage and the yard, and tell you which options fit. The consultation is free.' },
  areas: { badge: 'Where we work', title: 'We build ADUs around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you build an ADU.', accent: 'before you build an ADU.' },
  next: { badge: 'Related work', title: 'We can also give your own family more room.', accent: 'more room.', services: ['/room-additions/', '/residential-remodeling/', '/kitchen-remodeling/', '/bathroom-remodeling/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const ADU_SECTIONS = ['what', 'garage', 'versus', 'detached', 'lines', 'privacy', 'plans'].map((k) => ({ heading: ADU[k].title.replace(/\.$/, ''), blocks: [] }));
