// The Lifetime Paint page's own sections (/lifetime-paint/, components/PaintPage.jsx; owner, December 22 2026: "adapt the context … layout and
// elements and components unique to this topic", after roofreplacementca.com/roof-inspections/). Patterns only, no text from there.
// Company-first voice; what we say about Cool Life is what this page already said, the rest is general guidance about walls and paint. No
// prices, temperatures, years or new warranty terms. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const PAINT = {
  // The reference's calculator band: say what the walls are and what you see, and the house front shows it
  planner: {
    badge: 'Wall check',
    title: 'What are your walls telling you?',
    accent: 'telling you?',
    text: 'Pick your walls and anything you’ve noticed. We’ll add it to your free estimate request.',
    wallLabel: 'What are your walls?',
    signLabel: 'What have you noticed?',
    button: 'Have my walls checked',
    walls: [
      { id: 'stucco', name: 'Stucco', text: 'On stucco, we look for cracks, above all around windows and doors.' },
      { id: 'wood', name: 'Wood siding', text: 'On wood, we look for soft spots, and repair or replace damaged boards.' },
      { id: 'brick', name: 'Brick or block', text: 'On brick or block, we look for damp and crumbling joints.' },
      { id: 'unsure', name: 'Not sure', text: 'Not sure is fine. We’ll tell you when we visit.' },
    ],
    signs: [
      { id: 'faded', name: 'Faded color', text: 'Sun wears color down, and the side that faces it most goes first.' },
      { id: 'chalk', name: 'Powder on your hand', text: 'Old paint can turn to powder. It has to come off before anything new goes on.' },
      { id: 'cracks', name: 'Cracks', text: 'We check how wide and deep they run, and repair them first.' },
      { id: 'peel', name: 'Peeling', text: 'Paint often lets go when water gets behind it. We look for the reason first.' },
      { id: 'hot', name: 'Hot rooms', text: 'We look at which walls take the sun, and at your windows and shade.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'Think of it as sunscreen for your house.',
    accent: 'sunscreen for your house.',
    drawings: [
      { id: 'thin', title: 'Ordinary paint', text: 'A thin coat. More of the sun soaks into the wall.' },
      { id: 'thick', title: 'Cool Life coating', text: 'A far thicker coat. It bounces the sun’s UV rays away.' },
    ],
    scale: 'Drawn to show the idea, not to scale.',
  },
  // The sun around the house: a slider from morning to evening
  sun: {
    badge: 'Follow the sun',
    title: 'Some walls work harder than others.',
    accent: 'than others.',
    text: 'Move the slider to see which walls the sun reaches through the day.',
    label: 'Time of day',
    from: 'Morning',
    to: 'Evening',
    walls: { n: 'North', e: 'East', s: 'South', w: 'West' },
    times: [
      { until: 3, name: 'Morning', text: 'The east side takes the first sun, while the air is still cool.' },
      { until: 8, name: 'Midday', text: 'The sun moves over the south side, and the roof takes the most of it.' },
      { until: 12, name: 'Late afternoon', text: 'Low sun hits the west side after the air has been warming all day.' },
    ],
    note: 'We look at every side when we visit. The one that gets the most sun often shows the most wear.',
  },
  // The reference's top-to-bottom inspection, as four checks a homeowner can do
  checks: {
    badge: 'Try it yourself',
    title: 'Four checks you can do from the ground.',
    accent: 'from the ground.',
    text: 'No ladder needed. Tell us what you find and we’ll look at it closely when we visit.',
    items: [
      { id: 'rub', title: 'Rub the wall', text: 'Powder on your palm means the old paint is breaking down.' },
      { id: 'compare', title: 'Look behind something', text: 'Paint behind a shutter or a downspout shows how much the rest has faded.' },
      { id: 'press', title: 'Press the wood trim', text: 'If it gives under your thumb, there may be rot underneath.' },
      { id: 'up', title: 'Look up', text: 'Curling paint under the eaves can point to water getting in.' },
    ],
  },
  versus: {
    badge: 'Which one?',
    title: 'We paint with both. Here’s how they differ.',
    accent: 'how they differ.',
    text: 'If regular exterior paint suits your house better, we’ll tell you.',
    options: ['Regular exterior paint', 'Cool Life coating'],
    rows: [
      ['What goes on', 'One or two finish coats over a full coat of primer', 'A much thicker, elastic coating'],
      ['In the sun', 'Color fades sooner', 'Reflects UV rays, so color fades much more slowly'],
      ['Indoors', 'Walls take in more heat', 'Walls take in less heat, so rooms can stay cooler for longer'],
      ['Who applies it', 'Our painters', 'Our factory-trained installers'],
      ['Warranty', 'Depends on the paint', 'A lifetime warranty on the look and integrity of your exterior. Ask us for the detailed terms'],
    ],
    link: { label: 'See our exterior painting', href: '/exterior-painting/' },
  },
  colors: {
    badge: 'Your color',
    title: 'Choose a color that works in your light.',
    accent: 'in your light.',
    text: 'The same paint can look like two colors on two sides of a house. Try it on the wall before you decide.',
    chips: [
      { name: 'Look at it three times', text: 'Check a sample in the morning, at midday and in the evening.', image: '/images/lifetime-paint.webp', alt: 'Ivory stucco around an arched oak entry beneath a clay tile roof', tones: ['#efe6d6', '#dccbb0', '#b98a5e', '#8a5a3c'] },
      { name: 'Try it on two sides', text: 'Full sun makes a color look lighter and warmer.', image: '/images/sage-ranch.webp', alt: 'Sage green ranch house with white trim and a garden path', tones: ['#f4f3ee', '#b4bfa8', '#8d9c84', '#5f6d5a'] },
      { name: 'Stay in one family', text: 'Use a lighter or darker shade of it on the trim.', image: '/images/stucco-at-dusk.webp', alt: 'Two-story stucco home with a wood garage door at dusk', tones: ['#ece5da', '#cfc3b1', '#a47d55', '#4c4a47'] },
    ],
    link: { label: 'Read our color guide', href: '/how-to-choose-the-right-exterior-house-paint-colors/' },
    review: 'Aubrie Beasley',
  },
  steps: {
    badge: 'How it goes',
    title: 'Most of the work happens before the coating.',
    accent: 'before the coating.',
    items: [
      ['We visit', 'Our project manager looks over every wall.'],
      ['You get a quote', 'The full price, before any work starts.'],
      ['We wash', 'Dirt and loose paint come off.'],
      ['We repair', 'Cracks get fixed and damaged wood replaced.'],
      ['We coat', 'Trained installers apply Cool Life.'],
      ['We walk it', 'You look over the finished house with us.'],
    ],
  },
  quote: {
    badge: 'Your quote',
    title: 'One price, with everything in it.',
    accent: 'with everything in it.',
    text: 'We list each part up front, so you know the full price before we start. If you’d rather spread the cost out, we offer financing.',
    sheet: 'Your Cool Life quote',
    listed: 'Listed',
    lines: ['Materials', 'Application', 'Cleanup'],
    total: 'Full price',
    when: 'Before we start',
    ask: { title: 'Good to ask us at the visit', items: ['Is Cool Life right for my walls?', 'What needs repair first?', 'What does the warranty cover?', 'What are my financing options?'] },
  },
  areas: { badge: 'Where we work', title: 'We coat homes around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you coat your house.', accent: 'before you coat your house.' },
  next: { badge: 'Related work', title: 'While we’re working outside.', accent: 'outside.', services: ['/exterior-painting/', '/window-replacement/', '/roofing/', '/residential-remodeling/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const PAINT_SECTIONS = ['what', 'sun', 'checks', 'versus', 'colors', 'steps', 'quote'].map((k) => ({ heading: PAINT[k].title.replace(/\.$/, ''), blocks: [] }));
