// The Earthquake Retrofitting page's own sections (/earthquake-retrofitting/, components/RetrofitPage.jsx; owner, December 22 2026: "now adapt
// the '/earthquake-retrofitting/' page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text
// from there). Company-first voice; what we say about our work is what this page and the foundation repair page already said, the rest is
// general guidance. No prices, promises about safety, magnitudes or code rules. The title, description, H1 and intro are in data/pages.js, the
// questions in data/faqs.js.
export const RETROFIT = {
  planner: {
    badge: 'House check',
    title: 'What is your house sitting on?',
    accent: 'sitting on?',
    text: 'Two answers tell us where to look first. We’ll add them to your free consultation request.',
    ageLabel: 'When was it built?',
    baseLabel: 'What’s under the floor?',
    button: 'Free Consultation',
    ages: [
      { id: 'old', name: 'Before 1985', text: 'Many homes this age have no secure connection to the foundation, so we look for bolts first.' },
      { id: 'new', name: '1985 or later', text: 'Your house may already have bolts. We check that they’re there and in good shape.' },
      { id: 'unsure', name: 'Not sure', text: 'That’s fine. We can tell a lot once we see the foundation.' },
    ],
    bases: [
      { id: 'raised', name: 'A crawl space', text: 'With a crawl space, we also look at the short walls, the posts and the beams.' },
      { id: 'slab', name: 'A concrete slab', text: 'On a slab, we look at how the walls are fastened to the concrete.' },
      { id: 'unsure', name: 'Not sure', text: 'Vents low on the outside walls usually mean there’s a crawl space.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'A retrofit ties the house to the ground.',
    accent: 'to the ground.',
    image: '/images/retrofit-post-and-beam.webp',
    alt: 'Metal brackets securing wood posts to a beam in a crawl space',
    pins: [
      { x: 57, y: 37, name: 'Beam', text: 'It holds up the floor.' },
      { x: 76, y: 20, name: 'Metal bracket', text: 'It ties the beam to the post.' },
      { x: 88, y: 70, name: 'Post', text: 'It carries the beam.' },
      { x: 27, y: 88, name: 'Concrete base', text: 'It passes the weight to the soil.' },
    ],
  },
  shake: {
    badge: 'Bolts or no bolts',
    title: 'Move the ground and see what follows.',
    accent: 'what follows.',
    text: 'Drag the slider. The concrete moves with the ground. The house only follows if something holds it there.',
    label: 'How far the ground moves',
    from: 'Still',
    to: 'Strong shaking',
    loose: 'Not bolted',
    bolted: 'Bolted',
    states: [
      { until: 0, text: 'Nothing is moving. From the street, these two houses look the same.' },
      { until: 5, text: 'The ground shifts. The house without bolts starts to slide on its foundation.' },
      { until: 10, text: 'The house without bolts slips off the edge. The bolted one moves with its foundation.' },
    ],
    note: 'These models show the idea. They can’t predict what an earthquake would do to your home.',
  },
  quakes: {
    badge: 'Two kinds of shaking',
    title: 'We plan for the small ones too.',
    accent: 'the small ones too.',
    items: [
      { title: 'Small tremors', text: 'They happen far more often. Each one can wear on a house a little.' },
      { title: 'A major quake', text: 'It’s rare and nobody can say when. It can do sudden, serious damage.' },
    ],
    link: { label: 'Get the inside of your house ready too', href: '/earthquake-preparedness/' },
  },
  steps: {
    badge: 'How we do it',
    title: 'We look, we bolt, we finish.',
    accent: 'we finish.',
    text: 'We finish many retrofits in only a few days.',
    play: 'Play',
    pause: 'Pause',
    note: 'The pictures on this page, apart from the crawl space photo and the gallery, are illustrations, not photos of a finished job.',
    items: [
      { title: 'Assessment', text: 'We visit your home, check the condition of the foundation and find the weak points.' },
      { title: 'Bolting', text: 'We fasten your house to its foundation with specialized tools, where it does the most good.' },
      { title: 'Finishing', text: 'We fill any cracks and add posts where they’re needed.' },
    ],
  },
  look: {
    badge: 'Look for yourself',
    title: 'What a flashlight can tell you.',
    accent: 'can tell you.',
    text: 'If you have a crawl space, shine a light in from the opening. You don’t need to go in. That’s our job.',
    items: [
      { id: 'bolts', title: 'Nuts and washers', text: 'Look along the wood that lies on the concrete. If you see none, tell us.' },
      { id: 'rust', title: 'Rust', text: 'Old bolts and brackets can rust until they no longer hold well.' },
      { id: 'crack', title: 'Zig-zag cracks', text: 'Hairline cracks are usually fine. Large ones need a closer look.' },
      { id: 'lean', title: 'Posts that lean', text: 'A post should stand straight and touch the beam above it.' },
      { id: 'damp', title: 'Damp wood', text: 'Bolts need solid wood to hold on to.' },
    ],
    end: 'Take a few photos and have them ready for our visit.',
  },
  which: {
    badge: 'Retrofit or repair?',
    title: 'Two different jobs under one house.',
    accent: 'under one house.',
    text: 'Some homes need one and some need both. We’ll tell you which after we look.',
    items: [
      { id: 'sound', title: 'Retrofit', say: 'The foundation is sound, but the house isn’t tied to it.', points: ['Often an older home', 'You may see no signs at all', 'We add bolts, and posts where needed'] },
      { id: 'moved', title: 'Repair', say: 'The foundation itself is damaged or has moved.', points: ['Large zig-zag cracks', 'Floors that slope, doors out of square', 'We fix the damage first'], link: { label: 'See foundation repair', href: '/foundation-repair/' } },
    ],
  },
  paper: {
    badge: 'Before you decide',
    title: 'Three things to sort out on paper.',
    accent: 'on paper.',
    items: [
      { tab: 'Insurance', title: 'Call your insurance company', text: 'Some encourage homeowners to reinforce their houses, and some require it. Ask what yours wants to see.' },
      { tab: 'Quote', title: 'Read our quote', text: 'We spell out materials, labor and cleanup before we start, and the estimate is free.' },
      { tab: 'Payment', title: 'Ask about financing', text: 'We offer it if you’d like to spread out the cost.' },
    ],
  },
  areas: { badge: 'Where we work', title: 'We retrofit homes around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What homeowners ask about retrofitting.', accent: 'about retrofitting.' },
  next: { badge: 'Related work', title: 'What you can build on a sound base.', accent: 'a sound base.', services: ['/room-additions/', '/residential-remodeling/', '/adu-garage-conversions/', '/roofing/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const RETROFIT_SECTIONS = ['what', 'shake', 'quakes', 'steps', 'look', 'which', 'paper'].map((k) => ({ heading: RETROFIT[k].title.replace(/[.?]$/, ''), blocks: [] }));
