// The Window Replacement page's own sections (/window-replacement/, components/WindowsPage.jsx; owner, December 22 2026: "now the
// /window-replacement/ page"), in the approach of the other redesigned service pages (patterns after roofreplacementca.com, no text from
// there). Company-first voice; what we say about our work, brands and argon is what this page and our two argon posts already said, the rest
// is general guidance about windows. No prices, energy ratings, savings or timelines. The title, description, H1 and intro are in
// data/pages.js, the questions in data/faqs.js.
export const WINDOWS = {
  planner: {
    badge: 'Window planner',
    title: 'How should your new windows open?',
    accent: 'windows open?',
    text: 'Pick a style and a rough count. We’ll add both to your free consultation request.',
    styleLabel: 'Which style do you like?',
    countLabel: 'How many windows?',
    button: 'Free Consultation',
    styles: [
      { id: 'casement', name: 'Casement', text: 'A casement swings out like a door, so the whole window opens to the breeze.' },
      { id: 'slider', name: 'Slider', text: 'A slider moves sideways and never swings into a path or a patio.' },
      { id: 'hung', name: 'Double-hung', text: 'Both halves of a double-hung window slide up and down.' },
      { id: 'picture', name: 'Picture', text: 'A picture window doesn’t open. It’s all glass and view.' },
    ],
    counts: [
      { id: 'few', name: '1 to 3', lit: 3 },
      { id: 'some', name: '4 to 8', lit: 8 },
      { id: 'many', name: '9 or more', lit: 12 },
      { id: 'unsure', name: 'Not sure', lit: 0 },
    ],
    note: 'The number and type of windows decide how long the work takes.',
    noteUnsure: 'Not sure how many? We’ll count them with you.',
  },
  what: { badge: 'What it is', title: 'Old windows out, sealed glass in.', accent: 'sealed glass in.', image: '/images/kitchen-oak-bar-picture-window.webp', alt: 'A black and oak kitchen beside a wide black-framed picture window with a garden view' },
  // The glass, edge on
  glass: {
    badge: 'Inside the glass',
    title: 'See what sits between the panes.',
    accent: 'between the panes.',
    text: 'Pick a type of glass to see how it changes what gets through.',
    label: 'Type of glass',
    outside: 'Outside',
    inside: 'Inside',
    heat: 'Heat',
    sound: 'Noise',
    types: [
      { id: 'single', name: 'Single pane', text: 'One sheet of glass. It does little to slow heat or noise. Most of our window calls are about replacing these.' },
      { id: 'double', name: 'Double pane with argon', text: 'Two sheets with argon gas sealed between them. Argon is denser than air, so it slows heat better.' },
      { id: 'triple', name: 'Triple pane', text: 'Three sheets and two sealed gaps. It’s a good choice for shutting out noise.' },
      { id: 'laminated', name: 'Laminated', text: 'Two sheets bonded to a clear layer in the middle. That layer helps quiet traffic, dogs and planes.' },
    ],
    link: { label: 'Read more about argon windows', href: '/what-is-the-purpose-of-argon-gas-windows/' },
  },
  // The reference's inspection list, as the panes of one window
  signs: {
    badge: 'Is it time?',
    title: 'What your old windows may be telling you.',
    accent: 'telling you.',
    text: 'If you see yourself in one of these, show us when we visit.',
    items: [
      { id: 'fog', title: 'It’s foggy between the panes', text: 'The seal has likely failed and damp air got in.' },
      { id: 'draft', title: 'You feel a draft', text: 'Hold your hand along the edge on a windy day.' },
      { id: 'stick', title: 'It sticks', text: 'You need two hands, or a stick to prop it up.' },
      { id: 'lock', title: 'The lock is loose', text: 'A weak lock gives an intruder an easy way in.' },
      { id: 'car', title: 'You hear every car', text: 'Thin glass and worn seals let street noise in.' },
      { id: 'hot', title: 'One room is always hot', text: 'Sun through old glass brings heat with it.' },
    ],
  },
  // Four windows on one wall
  rooms: {
    badge: 'Room by room',
    title: 'Each room asks for something different.',
    accent: 'something different.',
    text: 'These are good places to start. Our window specialist will look at each room with you.',
    items: [
      { id: 'kitchen', name: 'Kitchen', text: 'A crank handle is easier to reach over a sink.' },
      { id: 'bedroom', name: 'Bedroom', text: 'It should be quiet, and open wide enough to get out in an emergency.' },
      { id: 'bath', name: 'Bathroom', text: 'Frosted glass set high gives you light and privacy.' },
      { id: 'living', name: 'Living room', text: 'A picture window for the view, with smaller ones beside it for air.' },
    ],
  },
  sides: {
    badge: 'What changes',
    title: 'What stays out, and what you keep.',
    accent: 'what you keep.',
    text: 'New windows change how a home feels, and buyers notice them too.',
    slide: 'Slide to compare old windows with new ones',
    before: 'Old windows',
    after: 'New windows',
    out: { title: 'Stays outside', items: ['More of the street noise', 'Pollen, dust and dirt', 'Some of the sun’s UV light and heat', 'Drafts around the frame'] },
    in: { title: 'Stays with you', items: ['The daylight', 'The view', 'Cooler rooms in summer', 'A lock that works'] },
  },
  // The label on a new window
  label: {
    badge: 'Before you buy',
    title: 'How to read the label on a new window.',
    accent: 'on a new window.',
    text: 'New windows usually come with an energy label. These are the four ratings to compare.',
    sheet: 'Energy ratings',
    items: [
      { name: 'U-factor', say: 'How much heat gets through', best: 'Lower is better' },
      { name: 'Solar heat gain', say: 'How much of the sun’s heat comes in', best: 'Lower keeps rooms cooler' },
      { name: 'Visible light', say: 'How much daylight comes in', best: 'Higher is brighter' },
      { name: 'Air leakage', say: 'How much air slips past', best: 'Lower is better' },
    ],
    brandsTitle: 'Brands we install',
    brands: ['Milgard Windows', 'Crystal®', 'Value Windows'],
    brandsText: 'Have a different one in mind? Our specialists are glad to talk it through.',
  },
  // Two shared steps, then a fork
  path: {
    badge: 'How it goes',
    title: 'Windows on their own, or with your remodel.',
    accent: 'or with your remodel.',
    note: 'The pictures on this page are illustrations, not photos of a finished job.',
    first: [
      { title: 'Our window specialist visits', text: 'We look at every window, explain your options and answer your questions.' },
      { title: 'You get a complete quote', text: 'It’s free, and there are no hidden fees in it.' },
    ],
    ways: [
      { id: 'only', title: 'Windows only', steps: ['We can begin right away', 'Our project manager gives you a timeline', 'We install, then check each one with you'] },
      { id: 'remodel', title: 'Part of a remodel', steps: ['We fit the windows into the larger schedule', 'One project manager runs it all', 'We install them when the walls are ready'] },
    ],
  },
  areas: { badge: 'Where we work', title: 'We replace windows around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you replace your windows.', accent: 'before you replace your windows.' },
  next: { badge: 'Related work', title: 'While the walls are open.', accent: 'are open.', services: ['/exterior-painting/', '/kitchen-remodeling/', '/residential-remodeling/', '/room-additions/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const WINDOWS_SECTIONS = ['what', 'glass', 'signs', 'rooms', 'sides', 'label', 'path'].map((k) => ({ heading: WINDOWS[k].title.replace(/\.$/, ''), blocks: [] }));
