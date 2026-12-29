// The Foundation Repair page's own sections (/foundation-repair/, components/FoundationPage.jsx; owner, December 22 2026: "now adapt the
// '/foundation-repair/' page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text from
// there). Company-first voice; the warning signs, their limits and what we do are what this page already said, the rest is general guidance.
// No prices, repair methods, timelines or promises. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const FOUNDATION = {
  planner: {
    badge: 'Sign finder',
    title: 'What have you noticed at home?',
    accent: 'noticed at home?',
    text: 'Pick everything that fits. We’ll add it to your free consultation request.',
    signsLabel: 'What do you see?',
    whenLabel: 'When did it start?',
    button: 'Free Consultation',
    signs: [
      { id: 'base', name: 'Crack in the foundation', note: 'foundation crack' },
      { id: 'wall', name: 'Crack in a wall', note: 'wall crack' },
      { id: 'door', name: 'Door that sticks', note: 'sticking door' },
      { id: 'floor', name: 'Floor that slopes', note: 'sloping floor' },
      { id: 'joint', name: 'Gap in a joint', note: 'open joint' },
    ],
    whens: [
      { id: 'quake', name: 'After an earthquake', note: 'started after an earthquake' },
      { id: 'slow', name: 'Slowly', note: 'came on slowly' },
      { id: 'unsure', name: 'Not sure', note: 'not sure when it started' },
    ],
    none: 'Nothing picked yet. If you only have a feeling something is off, that’s a fine reason to call.',
    one: 'One sign alone may be harmless. We’ll look at it and tell you what we find.',
    more: 'Signs that show up together are worth a closer look. We’ll check whether they share one cause.',
  },
  what: { badge: 'What it is', title: 'We fix what holds everything up.', accent: 'everything up.', image: '/images/foundation-repair.webp', alt: 'Diagonal crack in a concrete foundation beneath a stucco wall' },
  cracks: {
    badge: 'Read the crack',
    title: 'Not every crack is bad news.',
    accent: 'bad news.',
    text: 'Pick the one that looks most like yours.',
    label: 'Which crack do you have?',
    types: [
      { id: 'hair', name: 'Hairline', verdict: 'Usually fine', text: 'Thin, short cracks are common in concrete. Keep an eye on them.' },
      { id: 'zig', name: 'Wide zig-zag', verdict: 'Show us', text: 'A large crack that zig-zags through the foundation deserves a closer look.' },
      { id: 'brick', name: 'Steps in brick', verdict: 'Show us', text: 'On a brick foundation, look for the same pattern, bricks that stick out and gaps between them.' },
      { id: 'inside', name: 'Inside corner', verdict: 'Show us', text: 'A zig-zag crack where a wall meets another wall or the ceiling worries us most indoors.' },
    ],
  },
  level: {
    badge: 'Floors, doors and joints',
    title: 'Tilt the floor and watch the marble.',
    accent: 'watch the marble.',
    text: 'Drag the slider to see how much slope is too much across 15 feet.',
    label: 'How far the floor drops across 15 feet, in inches',
    unit: 'across 15 feet',
    states: [
      { until: 0.5, text: 'No house is perfectly level. This is nothing to worry about on its own.' },
      { until: 1, text: 'You may feel it in your socks. Note it, and look for other signs.' },
      { until: 3, text: 'More than an inch or two is a warning sign. Have us look at it.' },
    ],
    note: 'The slope is drawn steeper than it really is, so you can see it.',
    more: [
      { id: 'door', title: 'Doors out of square', text: 'A door that’s slightly off isn’t always a problem. One with cracks above it is.' },
      { id: 'joint', title: 'Joints that pull apart', text: 'Expansion joints let a house move a little with heat and damp. When one opens up, we want to know why.' },
    ],
  },
  load: {
    badge: 'Why it matters',
    title: 'Everything in your house leans on it.',
    accent: 'leans on it.',
    text: 'Weight travels down, one part to the next. When the bottom moves, the parts above move too.',
    items: [
      { name: 'Roof', text: 'It rests on the walls. The roofline can sag.' },
      { name: 'Walls', text: 'They stand on the floor frame. Drywall can crack.' },
      { name: 'Floors', text: 'They sit on the foundation. They can slope.' },
      { name: 'Foundation', text: 'It takes all of that weight. This is where we work.' },
      { name: 'Ground', text: 'It holds up the rest, and in California it shakes.' },
    ],
  },
  diary: {
    badge: 'Keep a record',
    title: 'Find out if a crack is growing.',
    accent: 'is growing.',
    text: 'All you need is a pencil, a coin and your phone.',
    marks: ['First look', 'A month later', 'Next check'],
    items: [
      { title: 'Mark both ends', text: 'Draw a short line where the crack stops and write the date beside it.' },
      { title: 'Take a photo', text: 'Hold a coin next to the crack so you can compare the width later.' },
      { title: 'Check again', text: 'If it has passed your mark or opened wider, call us.' },
    ],
    end: 'Don’t wait on a large crack. Call us now and skip the diary.',
  },
  quake: {
    badge: 'After an earthquake',
    title: 'Four checks once the shaking stops.',
    accent: 'the shaking stops.',
    text: 'Quakes cause much of the foundation damage we see. If you smell gas or the house looks unsafe, get out and call for help first.',
    items: [
      { title: 'Outside', text: 'Walk around the house and look along the foundation.' },
      { title: 'Walls', text: 'Look for new cracks in corners and near the ceiling.' },
      { title: 'Doors', text: 'Open and close each one. Notice any that rub now.' },
      { title: 'Floors', text: 'Walk each room and feel for a new dip or slope.' },
    ],
    end: 'After a significant quake, have a professional look too, even if you find nothing.',
  },
  report: {
    badge: 'How we work',
    title: 'We look, explain and then repair.',
    accent: 'then repair.',
    sheet: 'Foundation inspection',
    items: [
      { title: 'We inspect it', text: 'We check the foundation and the signs you’ve seen, inside and out.' },
      { title: 'We explain what we found', text: 'You hear what’s wrong, what isn’t and what can wait.' },
      { title: 'You get a free consultation', text: 'We give it to you in person before any work starts.' },
      { title: 'We make the repairs', text: 'We carry out the work your foundation needs.' },
    ],
    side: { title: 'Would bolts help too?', text: 'Once the foundation is sound, we can also bolt your house to it, to help it ride out future tremors.', link: { label: 'See earthquake retrofitting', href: '/earthquake-retrofitting/' } },
  },
  areas: { badge: 'Where we work', title: 'We repair foundations around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know about foundation trouble.', accent: 'foundation trouble.' },
  next: { badge: 'Related work', title: 'Once the base is solid.', accent: 'is solid.', services: ['/room-additions/', '/residential-remodeling/', '/window-replacement/', '/exterior-painting/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const FOUNDATION_SECTIONS = ['what', 'cracks', 'level', 'load', 'diary', 'quake', 'report'].map((k) => ({ heading: FOUNDATION[k].title.replace(/\.$/, ''), blocks: [] }));
