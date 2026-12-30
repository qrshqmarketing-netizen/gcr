// The Full Home Remodel page's own sections (/residential-remodeling/, components/RemodelPage.jsx; owner, December 22 2026: "adapt the
// context … layout and elements and components unique to this topic", after roofreplacementca.com/roof-replacement/). Patterns only, no text
// from there. Company-first voice; the facts are the ones the site already states, the rest is general how-it-works guidance. No prices,
// timelines or guarantees. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const REMODEL = {
  // The reference's calculator band becomes a model of a house whose rooms the visitor lights up; the rooms go into the free consultation steps
  rooms: {
    badge: 'Remodel planner',
    title: 'Which rooms should we work on?',
    accent: 'work on?',
    text: 'Tap every room you want to change. We’ll add your list to the free consultation request.',
    button: 'Free Consultation',
    items: [
      { id: 'kitchen', name: 'Kitchen', text: 'We start here on most full remodels. We check where the sink, stove and vent run before we draw a new layout.' },
      { id: 'dining', name: 'Dining room', text: 'We look at both sides of the wall it shares with the kitchen. Moving one doorway can give you a longer counter.' },
      { id: 'bathroom', name: 'Bathroom', text: 'We keep the toilet and shower close to the existing pipes where we can, so more of your budget is left for finishes.' },
      { id: 'living', name: 'Living room', text: 'We check what each wall carries before we suggest opening it up, then plan for light and a clear path through.' },
      { id: 'bedroom', name: 'Bedrooms', text: 'We look at closets, windows and doors first. Moving a closet can change how the whole room works.' },
      { id: 'spare', name: 'Spare room', text: 'We ask what you need most. A room that sits empty can become an office or a place for guests without adding on.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'A whole-home remodel is one project, not ten.',
    accent: 'not ten.',
    image: '/images/home-pool-fire-pit-dusk.webp', // stays as the fallback for the video
    alt: 'Luxury home remodeling idea: a two-story home above a pool and a sunken fire pit at dusk',
    video: '/videos/whole-home-pool-zoom.webm',
  },
  // The reference's benefits list, as a side-by-side a homeowner can weigh
  compare: {
    badge: 'Is it right for you?',
    title: 'We help you choose: all at once or room by room.',
    accent: 'room by room.',
    text: 'We do both. Here is what changes when we plan the rooms together.',
    whole: 'Whole-home remodel',
    single: 'One room at a time',
    rows: [
      { icon: 'blueprint', name: 'Layout', whole: 'We plan every room together, so each one fits the next.', single: 'We plan one room around the rooms you already have.' },
      { icon: 'wall', name: 'Plumbing and wiring', whole: 'We work out the pipes and wires once, for the whole house.', single: 'We may need to open a wall again when the next room starts.' },
      { icon: 'certificate', name: 'Plans, renderings and permits', whole: 'We plan and render all the rooms together.', single: 'We plan and render each project as it comes up.' },
      { icon: 'paint-roller', name: 'Floors and finishes', whole: 'We choose them together, so they carry from room to room.', single: 'We match the new room to what is already there.' },
      { icon: 'house-line', name: 'Living at home', whole: 'More of the house is open at once. We may talk through a temporary move.', single: 'Most of the house stays in use while we work.' },
    ],
    note: 'Only need one room?',
    links: [
      { label: 'Kitchen remodeling', href: '/kitchen-remodeling/' },
      { label: 'Bathroom remodeling', href: '/bathroom-remodeling/' },
    ],
  },
  // The reference's process, as one kitchen wall that changes in six steps
  wall: {
    badge: 'Behind the walls',
    title: 'We build every room from the inside out.',
    accent: 'from the inside out.',
    text: 'Follow one kitchen wall from the day we open it to the day you cook beside it.',
    steps: [
      { title: 'We open it up', text: 'We cover the floors, check what the wall carries and take out what has to go.' },
      { title: 'We frame', text: 'New studs and beams shape the opening, the doorway or the wall you asked for.' },
      { title: 'We run pipes and wires', text: 'Plumbing, wiring and vents go in while the wall is still open.' },
      { title: 'The city inspects', text: 'We book the inspection before anything is covered.' },
      { title: 'We close the wall', text: 'Insulation goes in, then drywall, ready for paint and tile.' },
      { title: 'We finish the room', text: 'Cabinets, counters, tile and lights go in, and we walk through it with you.' },
    ],
  },
  drawn: 'The 3D scenes on this page are illustrations, not photos of our jobs.',
  keep: {
    badge: 'Your budget',
    title: 'We keep what works and spend on what doesn’t.',
    accent: 'what doesn’t.',
    text: 'We start by asking which features you’d miss if they were gone. Every good thing we keep leaves more of your budget for the changes that matter to you.',
    split: { label: 'Slide between the living room before and after the remodel', before: 'Before', after: 'After' },
    note: 'Slide the line. The oak floor and the bookcase stay; the wall goes. An illustration, not one of our jobs.',
    lists: [
      { title: 'Often worth keeping', items: ['A hardwood floor in good shape', 'A kitchen layout you already like', 'Sinks and toilets close to the pipes', 'Built-ins you use every day'] },
      { title: 'Often worth changing', items: ['A doorway that cuts the counter short', 'A wall that blocks light between rooms', 'A closet in the wrong place', 'A room nobody uses'] },
    ],
  },
  // The reference's "why choose us" list, as questions to put to any contractor, us included
  choose: {
    badge: 'Before you hire',
    title: 'How to choose a home remodeling contractor.',
    accent: 'remodeling contractor.',
    text: 'Ask every contractor you meet these five questions. Here is how we answer them.',
    rows: [
      { q: 'Are you licensed?', a: 'Yes. Look us up with the Contractors State License Board: #1011228. We’re bonded and insured too.' },
      { q: 'Who runs the job day to day?', a: 'Our project manager, who keeps you posted at each step.' },
      { q: 'Who draws the plans and gets the permits?', a: 'We do. The design, renderings, permits and construction all run through us.' },
      { q: 'Will you visit before you price it?', a: 'Always. We look at your home in person, then write the estimate.' },
      { q: 'Who checks the work at the end?', a: 'Our project manager walks through the finished rooms with you.' },
    ],
  },
  visit: {
    badge: 'Your free consultation',
    title: 'We price it better when you bring notes.',
    accent: 'bring notes.',
    text: 'You don’t need drawings or a finished plan. A few notes help us price the work you actually want.',
    card: 'For our first visit',
    items: ['The rooms that feel crowded, and when', 'What you want to keep, from flooring to built-ins', 'How long you could manage without a kitchen or a bathroom', 'Past repairs or additions you know about'],
    review: 'Violet Vivao', // quoted word for word from REVIEWS (data/site.js)
  },
  areas: { badge: 'Where we work', title: 'We remodel homes around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What homeowners ask us first.', accent: 'ask us first.' },
  next: {
    badge: 'Keep planning',
    title: 'We can take on more than the rooms you have.',
    accent: 'the rooms you have.',
    services: ['/kitchen-remodeling/', '/bathroom-remodeling/', '/room-additions/', '/adu-garage-conversions/'],
  },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const REMODEL_SECTIONS = ['what', 'compare', 'wall', 'keep', 'choose', 'visit'].map((k) => ({ heading: REMODEL[k].title.replace(/\.$/, ''), blocks: [] }));
