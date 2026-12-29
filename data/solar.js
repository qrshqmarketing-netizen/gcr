// The Solar Panels page's own sections (/solar-panel/, components/SolarPage.jsx; owner, December 22 2026: "now adapt the '/solar-panel/'
// page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text from there). Company-first
// voice; the roof-first planning, quote, financing, low-profile look, upkeep and Powerwall are what this page and the solar battery post
// already said, the rest is general guidance. No prices, savings, system sizes or timelines. The title, description, H1 and intro are in
// data/pages.js, the questions in data/faqs.js.
export const SOLAR = {
  planner: {
    badge: 'Roof planner',
    title: 'What does your roof give us?',
    accent: 'give us?',
    text: 'Tell us three things about your roof. We’ll add them to your free consultation request.',
    faceLabel: 'Which way does the biggest side face?',
    onLabel: 'What’s on it or over it?',
    ageLabel: 'How old is the roof?',
    button: 'Free Consultation',
    faces: [
      { id: 'south', name: 'South', text: 'A south side gets sun for most of the day.' },
      { id: 'eastwest', name: 'East and west', text: 'One side works in the morning and the other in the afternoon.' },
      { id: 'north', name: 'North', text: 'A north side gets the least sun, so we’ll look at your other sides too.' },
      { id: 'unsure', name: 'Not sure', text: 'We’ll work out which side gets the most sun.' },
    ],
    on: [
      { id: 'clear', name: 'Nothing', text: 'A clear roof gives us room for simple rows.' },
      { id: 'tree', name: 'Tree shade', text: 'We’ll keep panels out of the tree’s shade.' },
      { id: 'chimney', name: 'Chimney or vents', text: 'We’ll plan around the chimney and vents.' },
    ],
    ages: [
      { id: 'newer', name: 'Newer' },
      { id: 'older', name: 'Older' },
      { id: 'unsure', name: 'Not sure' },
    ],
    note: 'This drawing is an idea, not a design.',
  },
  what: { badge: 'What it is', title: 'Your roof, making its own power.', accent: 'its own power.', image: '/images/solar-panel-aerial.webp', alt: 'Aerial view of rooftop solar panels above a landscaped backyard' },
  day: {
    badge: 'One sunny day',
    title: 'Follow the power from morning to midnight.',
    accent: 'from morning to midnight.',
    text: 'Drag the sun across the sky, then see what changes with a battery.',
    label: 'Time of day',
    batteryLabel: 'Do you have a battery?',
    battery: 'With a Powerwall',
    none: 'Panels only',
    names: { battery: 'Battery', grid: 'Grid' },
    // from: what feeds the home; to: where extra power goes; level: how full the battery is (0-100)
    hours: [
      { name: '6 am', with: { from: ['battery'], to: [], level: 25, text: 'The sun is barely up. Last night’s battery makes the coffee.' }, without: { from: ['grid'], to: [], text: 'The sun is barely up, so the coffee runs on the grid.' } },
      { name: '9 am', with: { from: ['sun'], to: ['battery'], level: 45, text: 'The panels run the house and start filling the battery.' }, without: { from: ['sun'], to: ['grid'], text: 'The panels run the house. Extra power goes out to the grid.' } },
      { name: 'Noon', with: { from: ['sun'], to: ['battery'], level: 80, text: 'The sun is high and the battery is filling fast.' }, without: { from: ['sun'], to: ['grid'], text: 'The sun is high, and there’s nowhere at home to keep the extra.' } },
      { name: '3 pm', with: { from: ['sun'], to: ['grid'], level: 100, text: 'The battery is full, so extra power goes out to the grid.' }, without: { from: ['sun'], to: ['grid'], text: 'You’re still sending extra power out to the grid.' } },
      { name: '6 pm', with: { from: ['sun', 'battery'], to: [], level: 85, text: 'The sun is going down, so the battery helps with dinner.' }, without: { from: ['sun', 'grid'], to: [], text: 'The sun is going down, so you start buying power for dinner.' } },
      { name: '9 pm', with: { from: ['battery'], to: [], level: 60, text: 'It’s dark out. The television runs on this afternoon’s sun.' }, without: { from: ['grid'], to: [], text: 'It’s dark out, and the television runs on the grid.' } },
      { name: 'Midnight', with: { from: ['battery'], to: [], level: 45, text: 'The battery keeps the fridge cold while you sleep.' }, without: { from: ['grid'], to: [], text: 'The grid keeps the fridge cold while you sleep.' } },
    ],
    note: 'This is an example, not a forecast. Your day depends on your roof, your battery, the weather and how much power you use.',
  },
  roof: {
    badge: 'Roof first',
    title: 'We’re roofers, so we look under the panels.',
    accent: 'under the panels.',
    text: 'Panels have to come off when the roof under them is replaced. That’s why we check the roof before we plan the solar.',
    items: [
      { id: 'good', title: 'In good shape', text: 'We plan the panels around it.' },
      { id: 'worn', title: 'Showing wear', text: 'We tell you what we see and what we’d repair first.' },
      { id: 'done', title: 'Ready to be replaced', text: 'We put the new roof on first, then the panels.' },
    ],
    link: { label: 'See roof replacement', href: '/roofing/roof-replacement/' },
  },
  look: {
    badge: 'The look',
    title: 'Low, dark and easy to miss.',
    accent: 'easy to miss.',
    items: [
      { id: 'rack', title: 'Panels on a raised rack', text: 'They stand off the roof, with the metal in view.' },
      { id: 'low', title: 'The panels we install', text: 'They sit low against the roof. A front skirt hides the mounting hardware.' },
    ],
  },
  outage: {
    badge: 'When the power goes out',
    title: 'The one house with the lights on.',
    accent: 'with the lights on.',
    text: 'Most solar systems without a battery shut off in an outage, even on a sunny day. With a Tesla Powerwall, your solar system can keep your home running.',
    link: { label: 'Read how solar batteries work', href: '/can-solar-energy-be-stored/' },
  },
  bill: {
    badge: 'Before we talk',
    title: 'Bring us your electric bill.',
    accent: 'your electric bill.',
    text: 'It tells us more than a guess ever could. Here’s what we look for.',
    head: 'Your electric bill',
    items: [
      { id: 'use', title: 'Power used', text: 'Look for “kWh”. It’s how much power you used that month.' },
      { id: 'year', title: 'Your whole year', text: 'Many bills chart the past year. It shows your highest months.' },
      { id: 'plan', title: 'Your rate plan', text: 'On some plans, evening power costs more than daytime power.' },
      { id: 'next', title: 'What’s coming', text: 'Tell us if you’re planning an electric car, a pool or a bigger home.' },
    ],
  },
  steps: {
    badge: 'How it goes',
    title: 'Four steps to switching on.',
    accent: 'switching on.',
    items: [
      { title: 'We talk', text: 'You ask, and one of our experts explains how solar would work for you.' },
      { title: 'We check', text: 'We look at your roof and where the sun lands.' },
      { title: 'We quote', text: 'You get a price with no hidden fees. It’s the price you pay when we’re done.' },
      { title: 'We install', text: 'We put up the panels, and the battery if you want one.' },
    ],
  },
  care: {
    badge: 'After it’s up',
    title: 'A quick wash, two or three times a year.',
    accent: 'two or three times a year.',
    paras: ['That’s usually all the care your panels need.', 'We offer several ways to pay for a new system. Rebates change often, so we’ll go over what’s open when we talk.'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    wash: [3, 7, 10],
    caption: 'An example year',
  },
  areas: { badge: 'Where we work', title: 'We install solar around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you go solar.', accent: 'before you go solar.' },
  next: { badge: 'Related work', title: 'Start with the roof and the windows.', accent: 'the windows.', services: ['/roofing/', '/window-replacement/', '/adu-garage-conversions/', '/exterior-painting/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const SOLAR_SECTIONS = ['what', 'day', 'roof', 'look', 'outage', 'bill', 'steps', 'care'].map((k) => ({ heading: SOLAR[k].title.replace(/\.$/, ''), blocks: [] }));
