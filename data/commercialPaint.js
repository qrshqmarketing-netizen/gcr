// The Commercial Exterior Painting page's own sections (/commercial-exterior-services/, components/CommercialPaintPage.jsx; owner, December
// 22 2026: "now adapt the '/commercial-exterior-services/' page"), in the approach of the redesigned residential pages (patterns after
// roofreplacementca.com, no text from there). Company-first voice; the building types, the seven steps, the paints, what we protect, the
// open pricing and the daily word to tenants are what this page already said, the rest is general guidance. No prices, timelines or
// warranties. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const COMMERCIAL_PAINT = {
  planner: {
    badge: 'Building planner',
    title: 'Who’s inside while we paint?',
    accent: 'while we paint?',
    text: 'Pick your building and who uses it. We’ll add both to your free estimate request.',
    typeLabel: 'What kind of building is it?',
    whoLabel: 'Who needs to get in and out?',
    button: 'Plan my building',
    types: [
      { id: 'office', name: 'Office' },
      { id: 'shop', name: 'Storefront' },
      { id: 'industrial', name: 'Industrial' },
      { id: 'apartments', name: 'Apartments' },
    ],
    who: [
      { id: 'customers', name: 'Customers', text: 'Tell us your busy hours, so we can plan the front around them.' },
      { id: 'tenants', name: 'Tenants', text: 'We tell tenants the schedule and what we’ll do each day.' },
      { id: 'staff', name: 'Staff only', text: 'Tell us where your staff park and which doors they use.' },
      { id: 'empty', name: 'It’s empty', text: 'An empty building is simpler to plan. Tell us when people move in.' },
    ],
    lease: 'FOR LEASE',
  },
  what: { badge: 'What it is', title: 'A fresh coat for a working building.', accent: 'a working building.', image: 'https://gcr-socal.com/wp-content/uploads/2020/08/Eastown-exterior-1024x686-1.jpg', alt: 'The Eastown apartment building after its exterior was repainted gray' },
  arrive: {
    badge: 'First impressions',
    title: 'Walk up to your building like a customer.',
    accent: 'like a customer.',
    text: 'People notice different things as they get closer. So do we.',
    label: 'Where are you standing?',
    sign: 'OPEN',
    views: [
      { id: 'street', name: 'Across the street', see: 'You see the color.', text: 'Faded walls can make an open business look closed.' },
      { id: 'lot', name: 'In the parking lot', see: 'You see the trim.', text: 'Stains under windows and worn trim start to stand out.' },
      { id: 'door', name: 'At the door', see: 'You see the edges.', text: 'Peeling paint and cracks are at eye level now.' },
    ],
  },
  stage: {
    badge: 'Open while we work',
    title: 'We paint one part. The rest stays open.',
    accent: 'The rest stays open.',
    text: 'Move the lift along the building to see how a job can run.',
    label: 'Where the lift is',
    from: 'First part',
    to: 'Finished',
    stops: [
      { name: 'At one end', text: 'We start away from the entrance. The front door stays open.' },
      { name: 'Moving along', text: 'The first part is done, so we move the lift and the cones.' },
      { name: 'Over the entrance', text: 'We agree on this day with you first. People use the side door.' },
      { name: 'The last part', text: 'The front door is open again.' },
      { name: 'Finished', text: 'The cones are gone. One of our managers checks the work with you.' },
    ],
    note: 'This is an example. We plan the order around your building and your hours.',
  },
  notice: {
    badge: 'For your tenants',
    title: 'No surprise ladders at the window.',
    accent: 'at the window.',
    paras: ['We’ve painted many apartment buildings, and people live there while we work. Our crews tell them the schedule and what’s happening each day.', 'You hear from us at every stage too, from the first walk to the last.'],
    paper: {
      top: 'Painting this week',
      rows: [['Where', 'The courtyard side'], ['Please move', 'Plants, chairs and bikes'], ['Please close', 'Windows on that side'], ['Questions?', 'Ask your building manager']],
      foot: 'An example notice',
    },
  },
  protect: {
    badge: 'Around the building',
    title: 'We cover what we’re not painting.',
    accent: 'we’re not painting.',
    items: [
      { id: 'plants', title: 'Landscaping', text: 'Hedges, trees and flower beds' },
      { id: 'cars', title: 'Parked vehicles', text: 'Yours, your tenants’ and your customers’' },
      { id: 'signs', title: 'Signs', text: 'Your name, hours and unit numbers' },
      { id: 'near', title: 'Nearby structures', text: 'Fences, sheds and the building next door' },
    ],
  },
  steps: {
    badge: 'How it goes',
    title: 'Seven steps, listed in the lobby.',
    accent: 'listed in the lobby.',
    head: 'Directory',
    items: [
      { title: 'Site visit', text: 'Our project manager walks the building and sends you a detailed proposal.' },
      { title: 'Pressure wash', text: 'We wash off the dust and dirt so the paint can grip.' },
      { title: 'Close look', text: 'We check the walls for cracks and gaps.' },
      { title: 'Repairs', text: 'We replace damaged wood and sand rough spots smooth.' },
      { title: 'Primer', text: 'The whole building gets a full coat.' },
      { title: 'Paint', text: 'We add one or two finish coats, usually Dunn-Edwards or Cool Life.' },
      { title: 'Final walk', text: 'One of our managers checks the work and makes sure you’re happy with it.' },
    ],
    link: { label: 'Read about Cool Life coating', href: '/lifetime-paint/' },
  },
  ready: {
    badge: 'Before our visit',
    title: 'Four things to have on hand.',
    accent: 'on hand.',
    text: 'They help us write a clear proposal. You’ll know what the job costs before it starts, with no surprise fees later.',
    items: [
      { title: 'Access', text: 'Gate codes, locked areas and who can open them' },
      { title: 'Hours', text: 'When you open, close and take deliveries' },
      { title: 'Color rules', text: 'Anything your landlord, association or brand requires' },
      { title: 'Known trouble', text: 'Leaks, cracks and spots that keep peeling' },
    ],
  },
  areas: { badge: 'Where we work', title: 'We paint buildings around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before we paint your building.', accent: 'before we paint your building.' },
  next: {
    badge: 'Related work',
    title: 'More for your building.',
    accent: 'your building.',
    services: [
      { title: 'Commercial remodeling', href: '/commercial-remodeling/', image: 'https://gcr-socal.com/wp-content/uploads/2021/05/Commercial-office-building.png' },
      { title: 'Commercial roofing', href: '/commercial-roofing-services/', image: 'https://gcr-socal.com/wp-content/uploads/2020/08/3.-Foam-anf-1st-Elastomeric-commercial-roof.jpeg' },
      { title: 'Lifetime paint', href: '/lifetime-paint/', image: '/images/lifetime-paint.webp' },
      '/window-replacement/',
    ],
  },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const COMMERCIAL_PAINT_SECTIONS = ['what', 'arrive', 'stage', 'notice', 'protect', 'steps', 'ready'].map((k) => ({ heading: COMMERCIAL_PAINT[k].title.replace(/\.$/, ''), blocks: [] }));
