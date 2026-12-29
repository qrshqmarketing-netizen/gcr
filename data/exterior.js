// The Exterior Painting page's own sections (/exterior-painting/, components/ExteriorPage.jsx; owner, December 22 2026: "now for
// '/exterior-painting/'", after roofreplacementca.com/roof-inspections/ like the Lifetime Paint page). Patterns only, no text from there.
// Company-first voice; facts are the ones this page already stated, the rest is general painting guidance. No prices or timelines. The title,
// description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const EXTERIOR = {
  // The reference's calculator band: pick the parts and a color, and the drawn house gets painted
  planner: {
    badge: 'Paint the house',
    title: 'What would you like painted?',
    accent: 'like painted?',
    text: 'Tap the parts and pick a color to repaint this home. We’ll add your choices to your free consultation request.',
    partLabel: 'Which parts?',
    colorLabel: 'What color are you leaning toward?',
    button: 'Free Consultation',
    none: 'Pick a part to start.',
    note: 'Screens shift colors a little, so test a real sample on your wall before you decide.',
    parts: [
      { id: 'walls', name: 'Walls' },
      { id: 'trim', name: 'Trim' },
      { id: 'door', name: 'Front door' },
      { id: 'garage', name: 'Garage door' },
      { id: 'fence', name: 'Fence' },
    ],
    colors: [
      { id: 'white', name: 'Warm white', walls: '#ece4d4', trim: '#c9b99c', door: '#3f5f5a', text: 'Light walls let a front door stand out.' },
      { id: 'sage', name: 'Sage green', walls: '#9dac92', trim: '#f3efe5', door: '#8a4b32', text: 'Sage sits quietly among plants and trees.' },
      { id: 'teal', name: 'Deep teal', walls: '#4b7470', trim: '#f4f2ec', door: '#d08c3f', text: 'A deep wall color makes white trim look crisp.' },
      { id: 'clay', name: 'Clay', walls: '#c08a68', trim: '#f0e4d2', door: '#40565e', text: 'Clay goes well with a tile roof.' },
      { id: 'unsure', name: 'Not sure yet', walls: '#cfcabf', trim: '#f4f2ec', door: '#9a917f', text: 'Our painters can suggest colors that suit your home.' },
    ],
  },
  what: { badge: 'What it is', title: 'A new look, and a layer of protection.', accent: 'a layer of protection.', image: '/images/green-craftsman-porch.webp', alt: 'Green Craftsman bungalow with cream trim and stone porch piers' },
  // The steps, on one length of siding
  steps: {
    pause: 'Pause',
    play: 'Play',
    badge: 'How we paint',
    title: 'Follow one board from old to new.',
    accent: 'from old to new.',
    text: 'Most of what makes paint last happens before the color goes on.',
    items: [
      { id: 'visit', title: 'We visit and quote', text: 'Our project manager looks over the exterior and gives you the cost. We add no hidden fees later.' },
      { id: 'wash', title: 'We pressure wash', text: 'Dirt comes off the whole exterior, so new paint can grip.' },
      { id: 'check', title: 'We check the surface', text: 'With the house clean, we mark every crack and damaged spot that would show through.' },
      { id: 'repair', title: 'We repair and sand', text: 'Damaged wood gets repaired or replaced, then sanded smooth.' },
      { id: 'prime', title: 'We prime all of it', text: 'We prime the whole house, not only the bare spots, so the finish bonds evenly.' },
      { id: 'paint', title: 'We paint', text: 'One or two finish coats, with extra care around the trim.' },
      { id: 'inspect', title: 'We inspect', text: 'Our manager checks the finished job.' },
    ],
    link: { label: 'Read more about primer', href: '/everything-you-need-to-know-about-primer/' },
  },
  // The reference's inspection list, as close-ups with a line to drag
  found: {
    badge: 'What prep uncovers',
    title: 'We mark it, then we fix it.',
    accent: 'then we fix it.',
    text: 'We’re a licensed General B contractor, so repairs don’t have to wait for another company.',
    find: 'We find',
    fix: 'We fix',
    before: 'Before',
    after: 'After',
    drag: 'Compare before and after',
    note: 'Drag the line to compare. The close-ups are illustrations.',
    items: [
      { id: 'wood', find: 'Soft or split wood', fix: 'We repair or replace it, then sand it smooth.' },
      { id: 'crack', find: 'Cracks in the wall', fix: 'We fill them before primer, so they don’t show through.' },
      { id: 'gap', find: 'Gaps around windows', fix: 'We seal them to help keep water out.' },
      { id: 'peel', find: 'Paint that’s letting go', fix: 'We take it off, back to a firm edge.' },
    ],
  },
  paints: {
    badge: 'The paint',
    title: 'Two paints we recommend.',
    accent: 'we recommend.',
    text: 'Both are made to stand up to the weather. We’ll help you choose.',
    cans: [
      { id: 'cool-life', name: 'Cool Life™', kind: 'Reflective coating', text: 'It reflects UV light. It can lower the outside temperature of your walls by as much as 37°F, and it holds its color for many years.', link: { label: 'See lifetime paint', href: '/lifetime-paint/' } },
      { id: 'dunn-edwards', name: 'Dunn-Edwards', kind: 'Exterior paint', text: 'The company has made paint since 1925. We use it on homes and commercial buildings alike.' },
    ],
  },
  sheen: {
    badge: 'The finish',
    title: 'How much shine do you want?',
    accent: 'do you want?',
    text: 'The same color looks different as the shine goes up. Many homes use more than one.',
    items: [
      { id: 'flat', name: 'Flat', text: 'No shine. It hides small bumps, so it’s often used on stucco and large walls.' },
      { id: 'satin', name: 'Satin', text: 'A soft glow. It’s easier to wash, so it’s often used on siding.' },
      { id: 'gloss', name: 'Semi-gloss', text: 'A clear shine. It wipes clean, so it’s often used on trim and doors.' },
    ],
    link: { label: 'Read our color guide', href: '/how-to-choose-the-right-exterior-house-paint-colors/' },
  },
  ready: {
    badge: 'Before paint day',
    title: 'Five small things that help us start.',
    accent: 'help us start.',
    text: 'If any of these is hard for you, tell us and we’ll work it out together.',
    sign: 'Painters are coming',
    items: ['Park away from the house', 'Trim plants back from the walls', 'Take down lights, hooks and hanging pots', 'Keep the windows closed', 'Tell us about pets and locked gates'],
  },
  back: {
    badge: 'Who we paint for',
    title: 'About 7 in 10 projects come from people who know us.',
    accent: 'people who know us.',
    text: 'About 70% of our projects come from returning clients or people they referred to us. We take that as the best measure of our work.',
    review: 'Violet Vivao',
  },
  areas: { badge: 'Where we work', title: 'We paint homes around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you paint your house.', accent: 'before you paint your house.' },
  next: { badge: 'Related work', title: 'We can take care of the rest.', accent: 'the rest.', services: ['/window-replacement/', '/roofing/', '/residential-remodeling/', '/room-additions/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const EXTERIOR_SECTIONS = ['what', 'steps', 'found', 'paints', 'sheen', 'ready', 'back'].map((k) => ({ heading: EXTERIOR[k].title.replace(/[.?]$/, ''), blocks: [] }));
