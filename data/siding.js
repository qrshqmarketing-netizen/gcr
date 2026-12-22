// The Siding Replacement page's own sections (/siding-replacement/, components/SidingPage.jsx; owner, December 22 2026: "now adapt the
// '/siding-replacement/' page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text from
// there). Company-first voice; what vinyl and stucco do, how each is repaired, the yearly wash and the project manager's visit are what this
// page already said, the rest is general guidance. No prices, lifespans, timelines or warranties. The title, description, H1 and intro are
// in data/pages.js, the questions in data/faqs.js.
export const SIDING = {
  planner: {
    badge: 'Siding check',
    title: 'What’s happening on your walls?',
    accent: 'on your walls?',
    text: 'Pick your siding and what you’ve noticed. We’ll add both to your free estimate request.',
    nowLabel: 'What’s on the house now?',
    signLabel: 'What have you noticed?',
    button: 'Show us my siding',
    now: [
      { id: 'vinyl', name: 'Vinyl' },
      { id: 'stucco', name: 'Stucco' },
      { id: 'unsure', name: 'Not sure' },
    ],
    signs: [
      { id: 'cracks', name: 'Cracks', vinyl: 'A cracked vinyl panel can’t be patched, so we replace the whole panel.', stucco: 'We can patch stucco. We’ll look at how wide the cracks are and where they run.', unsure: 'We can patch stucco. A cracked vinyl panel has to be replaced.' },
      { id: 'missing', name: 'Missing pieces', vinyl: 'We check the wall behind the gap, then put in a new panel.', stucco: 'We check the wall behind the gap, then patch the stucco.', unsure: 'We check the wall behind the gap before we close it.' },
      { id: 'damp', name: 'Stains or damp', vinyl: 'Water may be getting behind the panels. Show us soon.', stucco: 'Water may be getting behind the stucco. Show us soon.', unsure: 'Water may be getting behind the siding. Show us soon.' },
      { id: 'faded', name: 'It looks tired', vinyl: 'Try a wash first. If it still looks tired, we’ll show you new colors and textures.', stucco: 'It may only need a wash or fresh paint. We’ll tell you if it does.', unsure: 'It may only need a wash. We’ll tell you if it does.' },
    ],
  },
  what: { badge: 'What it is', title: 'The coat your house wears every day.', accent: 'every day.', image: '/images/stucco-at-dusk.webp', alt: 'Two-story stucco home with a wood garage door at dusk' },
  swap: {
    badge: 'Vinyl or stucco?',
    title: 'Try both on the same house.',
    accent: 'on the same house.',
    text: 'Drag the slider to change what the house is wearing.',
    label: 'How much of the house is vinyl',
    heads: ['Vinyl', 'Stucco'],
    rows: [
      { name: 'The look', a: 'Panels in many colors and textures', b: 'One smooth or textured surface' },
      { name: 'The color', a: 'Comes in a set color', b: 'Mixed right into the stucco' },
      { name: 'Rain', a: 'Laps over itself to shed water', b: 'Keeps water out better, with no seams' },
      { name: 'Earthquakes', a: 'Panels hang loosely, so they can move', b: 'Strong shaking can crack it' },
      { name: 'When it’s damaged', a: 'We replace the whole panel', b: 'We can patch it' },
      { name: 'Looking after it', a: 'A pressure wash once a year', b: 'Check it for new cracks' },
    ],
  },
  fix: {
    badge: 'Repair or replace?',
    title: 'One gets a new panel. One gets a patch.',
    accent: 'One gets a patch.',
    items: [
      { id: 'vinyl', title: 'Vinyl', steps: ['We unhook the broken panel.', 'We check the wall behind it.', 'We lock a new panel into place.'] },
      { id: 'stucco', title: 'Stucco', steps: ['We clear out the loose stucco.', 'We check the wall behind it.', 'We patch it and match the texture.'] },
    ],
    note: 'If damage covers a lot of the house, we’ll talk with you about replacing it all.',
  },
  behind: {
    badge: 'Under the siding',
    title: 'We look before we cover it up.',
    accent: 'before we cover it up.',
    text: 'New siding over a wet wall only hides the problem. While the wall is open, we check three things.',
    items: [
      { title: 'The weather layer', text: 'This sheet sends water back out. We look for tears and gaps.' },
      { title: 'The boards', text: 'Dark or soft wood means water has been there.' },
      { title: 'The edges', text: 'Windows, doors and pipes are where water most often gets in.' },
    ],
  },
  walk: {
    badge: 'Once a year',
    title: 'Take a slow lap around the house.',
    accent: 'around the house.',
    text: 'Bring a coffee and your phone. Take a photo of anything that looks new.',
    items: [
      { title: 'Under the roof edge', text: 'Streaks here can point to a gutter or roof leak.' },
      { title: 'Around the windows', text: 'Look for gaps, and for cracks that start at a corner.' },
      { title: 'The corners', text: 'Look for pieces that are loose, bent or chipped.' },
      { title: 'Near the ground', text: 'Keep soil and plants off the siding so it can dry.' },
    ],
  },
  order: {
    badge: 'Doing more than siding?',
    title: 'The right order saves doing it twice.',
    accent: 'doing it twice.',
    items: [
      { title: 'Windows first', text: 'New windows are easier to seal while the siding is off.', href: '/window-replacement/', label: 'See window replacement' },
      { title: 'Then siding', text: 'It goes on around the new windows and covers the edges.' },
      { title: 'Paint last', text: 'Trim and doors get their color once the dusty work is done.', href: '/exterior-painting/', label: 'See exterior painting' },
    ],
  },
  steps: {
    badge: 'How it goes',
    title: 'One board at a time, from the bottom up.',
    accent: 'from the bottom up.',
    items: [
      { title: 'We visit', text: 'A project manager looks at your siding for free.' },
      { title: 'You choose', text: 'You pick the material, color and texture with us.' },
      { title: 'We open the wall', text: 'The damaged siding comes off and we check what’s behind it.' },
      { title: 'We close it up', text: 'The new siding goes on, then we clean up.' },
    ],
    cta: 'Not sure if yours can be repaired? We’ll tell you when we see it.',
  },
  areas: { badge: 'Where we work', title: 'We replace siding around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you choose siding.', accent: 'before you choose siding.' },
  next: { badge: 'Related work', title: 'More for the outside of your home.', accent: 'outside of your home.', services: ['/exterior-painting/', '/window-replacement/', '/roofing/', '/room-additions/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const SIDING_SECTIONS = ['what', 'swap', 'fix', 'behind', 'walk', 'order', 'steps'].map((k) => ({ heading: SIDING[k].title.replace(/\.$/, ''), blocks: [] }));
