// The Roofing page's own sections (/roofing/, components/RoofingPage.jsx; owner, December 29 2026: a page of its own in 3D, about "shingle and clay tile roofs" and
// "Repair, replacement, inspections, lift & relay"). Company-first voice. The materials, the four layers, the steps, how long shingles and tile last and how we price come
// from what this page and the roofing pages under it already said; how a lift & relay works is general guidance for a service the owner named. No prices, timelines or
// warranties. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const ROOFING = {
  planner: {
    badge: 'Roof planner', title: 'What does your roof need?', accent: 'your roof need?',
    text: 'Pick your roof and the work. We’ll add both to your free consultation request.',
    roofLabel: 'What’s up there now?', needLabel: 'What are you thinking about?', button: 'Free Consultation',
    roofs: [{ id: 'shingle', name: 'Shingles' }, { id: 'tile', name: 'Clay tile' }],
    needs: [
      { id: 'inspect', name: 'Inspection', shingle: 'We check the whole roof, inside and out, and give you a written report.', tile: 'We check the tiles, the flashing and the wood under them, and give you a written report.' },
      { id: 'repair', name: 'Repair', shingle: 'We find the cause first. Then we replace the damaged shingles and fix what’s under them.', tile: 'We find the cause first. Then we swap the broken tiles and fix what’s under them.' },
      { id: 'replace', name: 'Replacement', shingle: 'The old roof comes off, we fix the wood, and a new roof goes on from the bottom up.', tile: 'The old tile comes off, we fix the wood, and new tile or shingles go on.' },
      { id: 'relay', name: 'Lift & relay', only: 'tile', tile: 'We lift your tiles off, put new underlayment down, and set the same tiles back.' },
    ],
  },
  what: {
    badge: 'What’s on your house', title: 'Four layers, one roof.', accent: 'one roof.',
    items: [
      { title: 'Decking', text: 'The wood that ties the roof to the house. Water is the main reason it rots.' },
      { title: 'Underlayment', text: 'A second line of defense that sits on top of the wood.' },
      { title: 'Flashing', text: 'Metal that guards the weak spots, like chimneys and pipes.' },
      { title: 'Shingles or clay tile', text: 'The part you see, and the part that takes the sun, wind and rain.' },
    ],
  },
  pair: {
    badge: 'Shingle or clay tile?', title: 'Two good roofs, two different lives.', accent: 'two different lives.',
    text: 'Pick a line and watch both roofs.', heads: ['Shingles', 'Clay tile'],
    rows: [
      { name: 'The look', a: 'Many colors, in 3-tab, dimensional and luxury styles', b: 'Curved terracotta, the Spanish look' },
      { name: 'The budget', a: 'Among the most budget-friendly roofs', b: 'Costs more up front' },
      { name: 'How long it lasts', a: 'Up to about 20 years with regular care', b: 'Often 50 to 100 years' },
      { name: 'What wears first', a: 'The shingles. Sun ages them and wind can lift them', b: 'The underlayment, long before the tile' },
      { name: 'When a piece breaks', a: 'We replace the damaged shingles', b: 'We lift out one tile and set another' },
    ],
  },
  inspect: {
    badge: 'Inspections', title: 'We look at all of it, inside and out.', accent: 'inside and out.',
    items: [
      { title: 'On top', text: 'Loose, cracked or missing shingles and tiles.' },
      { title: 'The flashing', text: 'Around chimneys and pipes, and where the roof changes height.' },
      { title: 'The attic and the wood', text: 'Damp spots, daylight or rot under the roof.' },
      { title: 'Your report', text: 'What to fix now, and what to keep an eye on.' },
    ],
    links: [{ href: '/roofing/roof-inspections/', label: 'Roof inspections' }],
  },
  repair: {
    badge: 'Repair', title: 'We find the cause, then we fix it.', accent: 'then we fix it.',
    items: [
      { title: 'Missing shingles', text: 'Wind pulls them loose. We check the wood, then put in new ones.' },
      { title: 'Worn chimney flashing', text: 'Bent or rusted metal lets water straight in. We replace it.' },
      { title: 'A cracked tile', text: 'We slide the broken tile out and set a matching one.' },
      { title: 'A leaking skylight', text: 'We take off the old seal and flash the frame again.' },
    ],
    links: [{ href: '/roofing/roof-repair/', label: 'Roof repair' }, { href: '/roofing/roof-leak-repair/', label: 'Leaks' }, { href: '/roofing/emergency-roof-repair/', label: 'Emergencies' }, { href: '/roofing/storm-damage-roof-repair/', label: 'Storm damage' }, { href: '/roofing/wind-damage-roof-repair/', label: 'Wind damage' }, { href: '/roofing/roof-insurance-claim/', label: 'Insurance claims' }],
  },
  replace: {
    badge: 'Replacement', title: 'When repairs stop paying off, we start again at the wood.', accent: 'start again at the wood.',
    text: 'We suggest a new roof when yours needs work every year, or when we find rot. We build with CertainTeed and Owens Corning.',
    items: [
      { title: 'Old roof off', text: 'We strip it down to the wood and haul it away.' },
      { title: 'Wood checked', text: 'We replace rotted boards and tell you as soon as we find them.' },
      { title: 'Underlayment down', text: 'It goes on in rows, each one lapped over the last.' },
      { title: 'New roof on', text: 'Shingles or clay tile, from the bottom edge up.' },
    ],
    links: [{ href: '/roofing/roof-replacement/', label: 'Roof replacement' }, { href: '/roofing/new-roof-installation/', label: 'New roofs' }, { href: '/roofing/accurate-roof-quote/', label: 'Your roof quote' }, { href: '/commercial-roofing-services/', label: 'Commercial roofing' }],
  },
  relay: {
    badge: 'Lift & relay', title: 'Keep your clay tile. Renew what’s under it.', accent: 'Renew what’s under it.',
    text: 'Good tile often outlasts the layer beneath it. When only that layer has worn out, your tiles can go back on.',
    items: [
      { title: 'Lift', text: 'We take the tiles off by hand and stack them.' },
      { title: 'Check', text: 'With the wood open, we replace any that has rotted.' },
      { title: 'Renew', text: 'New underlayment covers the whole slope.' },
      { title: 'Relay', text: 'Your tiles go back on. Broken ones get a match.' },
    ],
    cta: 'Not sure if your tile can stay? We’ll look before you decide.',
    drawn: 'The 3D scenes on this page are illustrations, not photos of our jobs.',
  },
  areas: { badge: 'Where we work', title: 'We roof homes around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'Before you call a roofer.', accent: 'call a roofer.' },
  next: { badge: 'Related work', title: 'While we’re up there.', accent: 'up there.', services: ['/adu-garage-conversions/', '/room-additions/', '/residential-remodeling/', '/landscape-hardscape/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const ROOFING_SECTIONS = ['what', 'pair', 'inspect', 'repair', 'replace', 'relay'].map((k) => ({ heading: ROOFING[k].title.replace(/\.$/, ''), blocks: [] }));
