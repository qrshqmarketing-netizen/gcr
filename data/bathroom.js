// The Bathroom Remodeling page's own sections (/bathroom-remodeling/, components/BathroomPage.jsx; owner, December 22 2026: "adapt the
// context … layout and elements and components unique to this topic", after roofreplacementca.com/roof-inspections/). Patterns only, no text
// from there. Company-first voice; the facts are the ones this page already stated, the rest is general guidance. No prices, sizes,
// timelines or guarantees. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const BATHROOM = {
  // The reference's calculator band: pick how you bathe and who uses the room, and the bathroom is drawn
  planner: {
    badge: 'Bathroom planner',
    title: 'Shower, tub or both?',
    accent: 'or both?',
    text: 'Pick one, then tell us who uses the room. We’ll add both to your free estimate request.',
    bathLabel: 'How do you want to bathe?',
    whoLabel: 'Who uses it most?',
    button: 'Plan my bathroom',
    baths: [
      { id: 'shower', name: 'Walk-in shower', text: 'A walk-in shower is easier to step into and to clean.' },
      { id: 'tub', name: 'Tub', text: 'A tub suits small children and long soaks.' },
      { id: 'both', name: 'Both', text: 'With both, we look at the room’s size and where the pipes run first.' },
    ],
    who: [
      { id: 'two', name: 'Two adults', short: 'for two adults', text: 'For two adults, we look at whether two sinks fit.' },
      { id: 'kids', name: 'Kids', short: 'for kids', text: 'For kids, we plan for the rush before school.' },
      { id: 'guest', name: 'Guests', short: 'for guests', text: 'For guests, one sink is often enough.' },
      { id: 'access', name: 'Someone who needs easier access', short: 'for easier access', text: 'For easier access, we plan grab bars and a handheld shower head.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'Most of a bathroom remodel is about water.',
    accent: 'about water.',
    items: [
      { title: 'In', text: 'Supply lines bring it to the shower, the sink and the toilet.' },
      { title: 'Out', text: 'A sloped shower floor sends it to the drain.' },
      { title: 'Up', text: 'The fan sends damp air outside, not into the attic.' },
    ],
  },
  // The reference's "when to schedule an inspection", written on a fogged mirror
  signs: {
    badge: 'Is it time?',
    title: 'Signs your bathroom is hiding something.',
    accent: 'hiding something.',
    text: 'Water often shows up away from where it got in. If you’ve noticed any of these, tell us before the first visit.',
    note: 'We open the walls and the floor where we need to, and check the framing and pipes before anything new goes on.',
    items: ['A soft spot in the floor', 'Mold that keeps coming back', 'Tiles that move or sound hollow', 'A stain on the ceiling below', 'Paint that peels near the shower', 'A mirror that stays foggy'],
  },
  // The reference's top-to-bottom inspection, as a shower wall you take apart
  layers: {
    badge: 'Behind the tile',
    title: 'Peel back the shower wall.',
    accent: 'the shower wall.',
    text: 'Pick a layer to see what sits behind the one in front.',
    label: 'Layers of a shower wall, from the outside in',
    items: [
      { id: 'tile', name: 'Tile and grout', text: 'What you see every day. Tile and grout aren’t waterproof on their own.' },
      { id: 'membrane', name: 'Waterproof membrane', text: 'The layer that keeps water out of the wall. We install it before any tile goes on.' },
      { id: 'board', name: 'Backer board', text: 'A solid, flat base for the membrane and the tile.' },
      { id: 'frame', name: 'Framing and pipes', text: 'We check the framing and update the plumbing here. Solid backing for grab bars goes in now, too.' },
    ],
  },
  access: {
    badge: 'Easier access',
    title: 'We can plan a bathroom you won’t outgrow.',
    accent: 'you won’t outgrow.',
    text: 'If someone in the house moves less easily, or you plan to stay for years, these choices help now and later.',
    items: [
      { title: 'A wider doorway', text: 'Room for a walker or a wheelchair.' },
      { title: 'A comfort-height toilet', text: 'Easier to sit down on and get up from.' },
      { title: 'Backing in the walls', text: 'Solid wood where grab bars can go, now or later.' },
      { title: 'A handheld shower head', text: 'Works standing or sitting.' },
      { title: 'A curbless shower', text: 'No ledge to step over.' },
    ],
  },
  choices: {
    photos: [
      { image: '/images/bathroom-walnut-double-vanity-marble.webp', alt: 'A walnut vanity with two sinks, drawers and doors under two mirrors, with wall lights beside them and a glass shower at the left' },
      { image: '/images/bathroom-oak-vanity-marble-glass-shower-tub.webp', alt: 'A pale oak vanity with two sinks and brass mirrors against marble, beside a glass shower and a white tub' },
    ],
    badge: 'At the mirror',
    title: 'Four small choices you’ll notice every morning.',
    accent: 'every morning.',
    text: 'We settle these early, because the plumbing and wiring for them go in before the walls close.',
    or: 'or',
    pairs: [
      { a: 'One sink', b: 'Two sinks', icon: 'sinks', text: 'We fit the vanity to the room and the people using it.' },
      { a: 'Drawers', b: 'Doors', icon: 'drawers', text: 'Drawers keep small things in reach. Doors leave room for tall ones.' },
      { a: 'Medicine cabinet', b: 'Open shelves', icon: 'shelves', text: 'One hides things. The other keeps them at hand.' },
      { a: 'Light at the mirror', b: 'Light on the ceiling', icon: 'lights', text: 'We usually plan both. A ceiling light alone can leave your face in shadow.' },
    ],
  },
  // The reference's process, as a tiled wall
  steps: {
    image: '/images/bathroom-stone-wall-tub-glass-shower.webp',
    alt: 'A dark bathroom with a glass shower, a walnut vanity under a lit round mirror and a white tub by a stone wall',
    badge: 'How it goes',
    title: 'Eight steps, one project manager.',
    accent: 'one project manager.',
    items: [
      ['We visit', 'We listen and measure your bathroom.'],
      ['We plan', 'We go over the layout with you.'],
      ['You choose', 'Tile, fixtures and vanity.'],
      ['We get permits', 'We prepare the plans, apply, and arrange the inspections.'],
      ['We take out', 'The old finishes go. We check the framing and pipes.'],
      ['We run the lines', 'Plumbing and wiring, inspected before the walls close.'],
      ['We build it back', 'Waterproofing, tile and fixtures.'],
      ['Walkthrough', 'We walk the finished bathroom with you.'],
    ],
    only: { title: 'Is it your only bathroom?', text: 'Then the schedule comes first. We tell you ahead of time which days the toilet and shower will be out of use, and talk through your options before you pick a start date.' },
  },
  // What to bring, on four towels
  bring: {
    badge: 'Your first visit',
    title: 'Four things to have ready for us.',
    accent: 'ready for us.',
    text: 'They make our visit more useful, and help us price the work you want.',
    items: ['What bothers you about the bathroom today', 'Photos of bathrooms you like', 'Who uses the room, and when', 'Leaks, soft spots or mold you’ve noticed'],
  },
  areas: { badge: 'Where we work', title: 'We remodel bathrooms around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you remodel a bathroom.', accent: 'before you remodel a bathroom.' },
  next: { badge: 'Related work', title: 'We can carry on down the hall.', accent: 'down the hall.', services: ['/kitchen-remodeling/', '/residential-remodeling/', '/room-additions/', '/adu-garage-conversions/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const BATHROOM_SECTIONS = ['what', 'signs', 'layers', 'access', 'choices', 'steps', 'bring'].map((k) => ({ heading: BATHROOM[k].title.replace(/\.$/, ''), blocks: [] }));
