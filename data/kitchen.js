// The Kitchen Remodeling page's own sections (/kitchen-remodeling/, components/KitchenPage.jsx; owner, December 22 2026: "adapt the context
// … layout and elements and components unique to this topic", after roofreplacementca.com/roof-leak-repair/). Patterns only, no text from
// there. Company-first voice; the facts are the ones this page already stated, the rest is general guidance. No prices, sizes, timelines or
// guarantees. The title, description, H1 and intro are in data/pages.js, the questions in data/faqs.js.
export const KITCHEN = {
  // The reference's calculator band: pick a layout and what bothers you, and the plan is drawn with the path between fridge, sink and range
  layout: {
    badge: 'Kitchen planner',
    title: 'Which layout fits your kitchen?',
    accent: 'fits your kitchen?',
    text: 'Pick a layout and what bugs you today. We’ll add both to your free consultation request.',
    layoutLabel: 'What shape could work?',
    bugLabel: 'What bugs you today?',
    spots: ['Fridge', 'Sink', 'Range'],
    path: 'The gold line is the walk between the fridge, the sink and the range.',
    button: 'Free Consultation',
    layouts: [
      { id: 'galley', name: 'Galley', text: 'Two facing runs of counter make good use of a narrow room.' },
      { id: 'l', name: 'L-shape', text: 'Counters along two walls leave the room open to a table.' },
      { id: 'u', name: 'U-shape', text: 'Counters on three sides give you the most storage and work surface.' },
      { id: 'island', name: 'Island', text: 'A work surface or seating in the middle, where the room is wide enough to walk around it.' },
    ],
    bugs: [
      { id: 'counter', name: 'Too little counter', text: 'For more counter, we look at where the range and sink break it up.' },
      { id: 'storage', name: 'Not enough storage', text: 'For more storage, we look at the corners and the space above the cabinets.' },
      { id: 'dark', name: 'Too dark', text: 'For more light, we look at the windows and the lights over the counters.' },
      { id: 'closed', name: 'Closed off', text: 'To open it up, we check what the wall holds up and what runs inside it.' },
    ],
  },
  what: {
    badge: 'What it takes',
    title: 'More happens behind the cabinets than in front.',
    accent: 'than in front.',
    image: '/images/kitchen-greige-walnut-marble-range-hood.webp', // owner's photo and video, December 29 2026
    alt: 'Luxury kitchen remodeling idea: warm gray cabinets, a marble range hood framed in walnut, a marble island and green stools',
    video: '/videos/kitchen-greige-marble-zoom.webm', // plays over the photo, its fallback
  },
  // The reference's "finding the real source of the leak": what you notice, and where we look for the cause
  causes: {
    badge: 'Find the cause',
    title: 'We look for the reason behind the annoyance.',
    accent: 'behind the annoyance.',
    text: 'New cabinets won’t fix a doorway in the wrong place. So we start with what you notice.',
    look: 'Where we look',
    items: [
      { pic: 'door', title: 'Everyone bumps into each other', text: 'The doorways, and the path from the fridge to the sink to the range.' },
      { pic: 'pan', title: 'There’s nowhere to set a hot pan', text: 'The counter on each side of the range.' },
      { pic: 'drawer', title: 'Things get lost in the back', text: 'Deep lower cabinets, where drawers may work better than shelves.' },
      { pic: 'light', title: 'You cook in your own shadow', text: 'The lights over the counters, and where the window sits.' },
      { pic: 'hood', title: 'Cooking smells hang around', text: 'The hood, and whether it vents outside.' },
      { pic: 'plug', title: 'The breaker trips at breakfast', text: 'The circuits, and how many appliances share one.' },
    ],
  },
  // Two switches move the sink and the range in a kitchen cut open, and show what each move involves
  move: {
    badge: 'Keep it or move it',
    title: 'What happens when you move the sink?',
    accent: 'move the sink?',
    text: 'Try it here. We show you what each move involves before you decide.',
    lines: [['water', 'Water'], ['drain', 'Drain'], ['power', 'Gas or power'], ['duct', 'Vent']],
    spots: ['Keep it on the wall', 'Move it to the island'],
    parts: [
      { id: 'sink', name: 'Sink', keep: 'The water and drain lines stay where they are.', move: 'We run new water and drain lines under the floor.' },
      { id: 'range', name: 'Range', keep: 'The gas line or circuit stays, and so does the vent.', move: 'It can need a new gas line or circuit, and a new route for the hood to vent outside.' },
    ],
    result: {
      keep: 'More of the budget can go to the cabinets and counters you’ll see every day.',
      move: 'More of the budget goes under the floor and behind the walls.',
    },
  },
  appliances: {
    badge: 'Appliances first',
    title: 'We ask for the appliances before the cabinets.',
    accent: 'before the cabinets.',
    text: 'The cabinet sizes, outlets and circuits all depend on them. Early choices save us from redrawing the plan.',
    items: [
      { title: 'Refrigerator', text: 'A wider one changes the cabinets around it.' },
      { title: 'Range and hood', text: 'A larger hood takes the place of upper cabinets.' },
      { title: 'Cooktop or second oven', text: 'An induction cooktop or a second oven may need its own circuit.' },
      { title: 'Dishwasher', text: 'We usually put it beside the sink, close to the water and the drain.' },
    ],
  },
  // The reference's process, split by whether you can cook
  steps: {
    badge: 'How it goes',
    title: 'You’ll know when the kitchen is out of use.',
    accent: 'out of use.',
    text: 'We tell you ahead of time, along with the days the water or power will be off.',
    play: 'Play',
    pause: 'Pause',
    note: 'The pictures of the steps, layouts and close-ups are illustrations.',
    phases: [
      { name: 'You can still cook', items: [
        ['We visit', 'We listen and measure your kitchen.'],
        ['We draw', 'You compare layouts and renderings of your kitchen.'],
        ['You choose', 'Cabinets, counters and appliances.'],
        ['We get permits', 'We prepare the plans, apply, and arrange the inspections.'],
      ] },
      { name: 'Kitchen out of use', out: true, items: [
        ['We open the walls', 'Plumbing and wiring go in, and the city inspects them.'],
        ['We install', 'Cabinets, counters, fixtures and finishes.'],
      ] },
      { name: 'Cook again', items: [['Walkthrough', 'We walk the finished kitchen with you.']] },
    ],
    camp: { title: 'Set up a small kitchen somewhere else', items: ['The fridge, near an outlet', 'A microwave and a kettle', 'A folding table for prep', 'A tub for dishes, near a sink'] },
  },
  // What to bring, held on the fridge with magnets
  bring: {
    image: '/images/kitchen-white-shaker-navy-island.webp', // owner's photo and video, December 29 2026
    alt: 'A white shaker kitchen with a navy island, white tile, black handles and oak floors',
    video: '/videos/kitchen-navy-island-zoom.webm',
    badge: 'Your first visit',
    title: 'Four notes to leave on the fridge.',
    accent: 'on the fridge.',
    text: 'They make our visit more useful, and help us price the kitchen you want.',
    notes: ['What frustrates you about the kitchen today', 'Photos of kitchens you like', 'The appliances you want to keep or buy', 'How many people cook at once, and how often'],
    review: 'Aubrie Beasley',
  },
  areas: { badge: 'Where we work', title: 'We remodel kitchens around our three offices.', accent: 'our three offices.' },
  faq: { badge: 'Questions', title: 'What to know before you remodel a kitchen.', accent: 'before you remodel a kitchen.' },
  next: { badge: 'Related work', title: 'We can keep going past the kitchen door.', accent: 'past the kitchen door.', services: ['/bathroom-remodeling/', '/residential-remodeling/', '/room-additions/', '/adu-garage-conversions/'] },
};

// The section list the /okf/ files print for this page (data/knowledge.js)
export const KITCHEN_SECTIONS = ['what', 'causes', 'move', 'appliances', 'steps', 'bring'].map((k) => ({ heading: KITCHEN[k].title.replace(/\.$/, ''), blocks: [] }));
