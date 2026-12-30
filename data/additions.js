// The Room Additions page's own sections (/room-additions/, components/AdditionsPage.jsx; owner, December 22 2026: "adapt the context …
// layout and elements and components unique to this topic", after roofreplacementca.com/new-roofs/). Patterns only, no text from there.
// Company-first voice; the facts are the ones this page already stated, the rest is general guidance. No prices, sizes, timelines or
// guarantees. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const ADDITIONS = {
  // The reference's calculator band becomes a model of a lot: pick a room and a side of the house, and the new room lights up there
  lot: {
    badge: 'Addition planner',
    title: 'Where could your new room go?',
    accent: 'new room go?',
    text: 'Pick a room and a side of the house. We’ll add your idea to the free consultation request.',
    roomLabel: 'What do you need?',
    placeLabel: 'Where on the lot?',
    button: 'Free Consultation',
    buttonPicked: 'Free Consultation',
    rooms: [
      { id: 'suite', name: 'Bedroom suite', text: 'We look for a quiet corner, with a short run to the pipes if you want a bathroom.' },
      { id: 'family', name: 'Family room', text: 'We usually put it off the kitchen, where everyone already gathers.' },
      { id: 'kitchen', name: 'Kitchen extension', text: 'We push one wall out to make room for an island or a dining area.' },
      { id: 'office', name: 'Home office', text: 'We give it its own door, away from the busiest part of the house.' },
    ],
    places: [
      { id: 'back', name: 'Back', text: 'At the back, we weigh how much yard you want to keep.' },
      { id: 'side', name: 'Side', text: 'At the side, we check the distance to the property line first.' },
      { id: 'front', name: 'Front', text: 'At the front, we check the city’s rules on how close to the street you can build.' },
    ],
  },
  what: {
    badge: 'What it is',
    title: 'More house, on the lot you already have.',
    accent: 'you already have.',
    image: '/images/cedar-metal-pavilion-pool-deck.webp', // stays as the fallback for the video
    alt: 'Luxury home additions idea: a wood and black metal living space with glass walls, opening onto a deck by a pool',
    video: '/videos/room-addition-pavilion-zoom.webm',
  },
  // The reference's "signs you need a new roof", on a growth chart
  signs: {
    badge: 'Is it time?',
    title: 'Signs you’ve outgrown the house.',
    accent: 'outgrown the house.',
    items: ['The dining table is also a desk', 'Two kids share a room made for one', 'Everyone lines up for one bathroom', 'Guests sleep on the couch', 'The kitchen has no room for a table', 'You like the street too much to move'],
    note: 'Is one of your rooms sitting empty? We may suggest a remodel instead.',
    link: { label: 'See full home remodels', href: '/residential-remodeling/' },
  },
  kinds: {
    badge: 'Two ways to add on',
    title: 'A bump-out or a full room addition?',
    accent: 'full room addition?',
    text: 'We look at both on your lot and show you what each would change, inside and out.',
    items: [
      { id: 'bump', image: 'bump', title: 'Bump-out', split: { label: 'Slide to compare the back of a house before and after a bump-out', before: 'Before', after: 'Bump-out', rest: 22 }, text: 'We push one wall of an existing room outward.', points: ['Makes a room you have bigger', 'Suits a kitchen, a bathroom or a living room', 'Keeps more of your yard'] },
      { id: 'full', image: 'full', title: 'Full room addition', split: { label: 'Slide to compare the back of a house before and after a full room addition', before: 'Before', after: 'New room', rest: 12 }, text: 'We build a new room with its own foundation and roof.', points: ['Gives you a room you don’t have', 'Suits a bedroom, a family room or an office', 'Connects through a new doorway'] },
    ],
  },
  // The reference's installation process, in six pictures of one house
  build: {
    badge: 'How we build it',
    title: 'We build it in the order your house was built.',
    accent: 'your house was built.',
    text: 'Plans and permits come first. Then we work from the ground up.',
    note: 'The pictures on this page are illustrations, not one of our jobs.',
    steps: [
      { title: 'Foundation', text: 'We pour a foundation for the new room and line its floor up with yours.' },
      { title: 'Framing', text: 'The walls and the roof take shape.' },
      { title: 'Roof tie-in', text: 'We join the new roof to the old one, so water runs off both.' },
      { title: 'Pipes and wires', text: 'Plumbing and electrical go in, and the city inspects them before the walls close.' },
      { title: 'Finishes', text: 'Insulation, drywall, paint and trim go in.' },
      { title: 'The new doorway', text: 'We usually open the wall into your house near the end, so most of the work stays outside.' },
    ],
  },
  match: {
    badge: 'Old meets new',
    title: 'We match it, so nobody spots the seam.',
    accent: 'nobody spots the seam.',
    text: 'The dashed line is where your house ends and the new room starts. Our crew matches each of these across it.',
    items: [
      { id: 'roof', title: 'Roofline' }, { id: 'siding', title: 'Siding or stucco' }, { id: 'window', title: 'Windows and trim' },
      { id: 'floor', title: 'Floor height' }, { id: 'door', title: 'Door style' }, { id: 'paint', title: 'Paint' },
    ],
  },
  checks: {
    badge: 'Before we price it',
    title: 'We walk your lot before we draw a line.',
    accent: 'before we draw a line.',
    lists: [
      { title: 'What we check on your lot', items: [
        ['ruler', 'Property lines', 'Local rules set how close we can build and how much of the lot we can cover.'],
        ['sun-horizon', 'The yard you want to keep', 'Show us the part you’d miss, and we plan around it.'],
        ['frame-corners', 'Daylight', 'We look at which windows light the rooms you already have.'],
        ['hard-hat', 'Access', 'We need a way in for materials and equipment.'],
      ] },
      { title: 'What changes the price', items: [
        ['drop', 'Plumbing', 'A bathroom far from the existing pipes takes more work than a bedroom.'],
        ['wall', 'The foundation', 'We look at where the new one meets the house.'],
        ['house-line', 'The roof', 'We look at how the new roof meets the one you have.'],
        ['hammer', 'Windows and doors', 'Moving the ones you have adds work.'],
      ] },
    ],
  },
  strip: { title: 'Have a spot in mind?', text: 'We’ll visit, measure it with you and price the work in writing. The consultation is free.' },
  areas: { badge: 'Where we work', title: 'We build additions around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you add on.', accent: 'before you add on.' },
  next: { badge: 'Other ways to gain space', title: 'We can also build out back or rework what’s inside.', accent: 'rework what’s inside.', services: ['/adu-garage-conversions/', '/residential-remodeling/', '/kitchen-remodeling/', '/bathroom-remodeling/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const ADDITIONS_SECTIONS = ['what', 'signs', 'kinds', 'build', 'match', 'checks'].map((k) => ({ heading: ADDITIONS[k].title.replace(/\.$/, ''), blocks: [] }));
