// The two outdoor pages' own sections (owner, December 29 2026: "Landscape & Hardscape" and "Pools" join the services): /landscape-hardscape/ and /pools/, laid out by components/LandscapePage.jsx (3D scenes)
// and components/PoolsPage.jsx (3D scenes too). General guidance in our own words: no prices, timelines, warranties, license claims or project counts, and no caption that claims a photo as our job.
// Titles, descriptions, H1s and intros are in data/pages.js, questions in data/faqs.js, hero slides in data/heroSlides.js, galleries in data/serviceGallery.js.
export const OUTDOOR = {
  '/landscape-hardscape/': {
    what: { badge: 'What it is', title: 'Your yard, planned like a room.', accent: 'like a room.',
      items: [
        { title: 'Drainage', text: 'Rain goes through the joints to a pipe and away from the house.' },
        { title: 'Stone', text: 'Pavers lie on sand and packed rock.' },
        { title: 'Structures', text: 'Posts stand on concrete, poured before the patio is laid.' },
        { title: 'Plants', text: 'Roots, water lines and garden lights get their own room.' },
      ],
    },
    // The planner at the top of the page; `id` is the part of the yard in components/garden/yard.js
    kinds: {
      badge: 'What we build', title: 'Soft edges, solid ground.', accent: 'solid ground.', text: 'Landscape is what grows. Hardscape is what you walk, sit and cook on. We plan both together.',
      items: [
        { id: 'patio', title: 'Patios and terraces', short: 'Patio', text: 'Large pavers or poured concrete, set level with the door.' },
        { id: 'pergola', title: 'Pergolas and patio covers', short: 'Pergola', text: 'Shade by day, soft light at dinner.' },
        { id: 'kitchen', title: 'Outdoor kitchens', short: 'Outdoor kitchen', text: 'A grill, a counter and a sink, close to the indoor one.' },
        { id: 'fire', title: 'Fire pits and seating', short: 'Fire pit', text: 'A warm place to land after the sun goes down.' },
        { id: 'path', title: 'Driveways and paths', short: 'Paths', text: 'Stone that carries the car and leads guests to the door.' },
        { id: 'planting', title: 'Planting', short: 'Planting', text: 'Trees, beds and lawn chosen for your sun, soil and water.' },
      ],
    },
    look: {
      badge: 'Before we dig', title: 'Four things your yard tells us.', accent: 'your yard tells us.',
      items: [
        { title: 'Where the water goes', text: 'Rain should run away from the house, never toward it.' },
        { title: 'Where the sun lands', text: 'It decides the shade, the plants and the best seat.' },
        { title: 'How the ground slopes', text: 'A slope may need steps, a terrace or a retaining wall.' },
        { title: 'How you move through it', text: 'We follow the paths you already take.' },
      ],
    },
    renderings: { badge: 'Plans and renderings', title: 'See the yard before we build it.', accent: 'before we build it.', paras: ['We draw the layout to scale, then show it to you in renderings: the stone, the planting, the shade and the lights after dark.', 'Changing your mind on a screen is easy. Changing it in concrete isn’t.'] },
    steps: {
      badge: 'How it goes', title: 'From bare ground to first dinner.', accent: 'to first dinner.',
      items: [
        { title: 'We walk it', text: 'You show us what you want to keep and what bothers you.' },
        { title: 'We design it', text: 'You get plans and renderings to go over with us.' },
        { title: 'We build the hard parts', text: 'Drainage, base, stone, walls and covers come first.' },
        { title: 'We plant', text: 'Trees, beds and lawn go in once the heavy work is done.' },
        { title: 'We walk it again', text: 'Your project manager goes through it all with you.' },
      ],
      drawn: 'The yards on this page are 3D illustrations, not photos of our jobs.',
    },
    faq: { badge: 'Questions', title: 'What to know before you change the yard.', accent: 'before you change the yard.' },
    next: { badge: 'Related work', title: 'Now add the water.', accent: 'the water.', services: ['/pools/', '/adu-garage-conversions/', '/room-additions/', '/residential-remodeling/'] },
    areas: { badge: 'Where we work', title: 'We build outdoor spaces around our three offices.', accent: 'our three offices.' },
  },
  '/pools/': {
    what: { badge: 'What it is', title: 'A pool that belongs to the house.', accent: 'belongs to the house.',
      items: [
        { title: 'The shell', text: 'A cage of steel, covered in concrete.' },
        { title: 'The plumbing', text: 'Water leaves by the skimmer and drain, and comes back clean.' },
        { title: 'The finish', text: 'Tile or plaster, picked with the stone around it.' },
        { title: 'The lights', text: 'Set in the walls, so the water glows after dark.' },
      ],
    },
    kinds: {
      badge: 'What we plan', title: 'The water is only the start.', accent: 'only the start.', text: 'We design the pool with everything around it, so it all reads as one place.',
      items: [
        { id: 'pool', short: 'Pool', title: 'The pool', text: 'A long lap shape, a wide family pool or something in between.' },
        { id: 'spa', short: 'Spa', title: 'The spa', text: 'Beside the pool or built into it, near the door you’ll use.' },
        { id: 'deck', short: 'Deck', title: 'The deck', text: 'Stone, pavers or wood that stays comfortable underfoot.' },
        { id: 'shade', short: 'Shade', title: 'The shade', text: 'A covered place to sit, dry off and have lunch.' },
        { id: 'house', short: 'Pool house', title: 'The pool house', text: 'A bathroom, a bar or a guest room a few steps away.' },
        { id: 'garden', short: 'Garden', title: 'The garden', text: 'Planting that gives privacy and keeps leaves out of the water.' },
      ],
    },
    look: {
      badge: 'Where it goes', title: 'Four questions place the pool.', accent: 'place the pool.',
      items: [
        { title: 'Who swims?', text: 'Small children, laps before work and summer parties need different shapes.' },
        { title: 'Where’s the sun?', text: 'An open, sunny spot helps keep the water warm.' },
        { title: 'What’s underground?', text: 'We check for pipes, power lines and roots before we choose a place.' },
        { title: 'Can you see it?', text: 'From the kitchen is good. It’s easier to watch the kids.' },
      ],
    },
    renderings: { badge: 'Plans and renderings', title: 'Look at the water before we dig.', accent: 'before we dig.', paras: ['We place the pool on a scaled plan of your lot, then show it to you in renderings, by day and with the lights on.', 'You can compare shapes, tile and stone side by side while they’re still easy to change.'] },
    steps: {
      badge: 'How it goes', title: 'Five steps to the first swim.', accent: 'the first swim.', drawn: 'The pools on this page are 3D illustrations, not photos of our jobs.',
      items: [
        { title: 'We visit', text: 'We look at the lot, the access and the view from the house.' },
        { title: 'We design', text: 'You get plans and renderings to go over with us.' },
        { title: 'We get permits', text: 'Pools need city approval, including the safety barrier.' },
        { title: 'We build', text: 'The shell, plumbing and power, then the finish and the deck.' },
        { title: 'We fill and walk it', text: 'We show you how everything runs before we leave.' },
      ],
    },
    faq: { badge: 'Questions', title: 'What to know before you add a pool.', accent: 'before you add a pool.' },
    next: { badge: 'Related work', title: 'Build the rest of the yard.', accent: 'rest of the yard.', services: ['/landscape-hardscape/', '/adu-garage-conversions/', '/room-additions/', '/residential-remodeling/'] },
    areas: { badge: 'Where we work', title: 'We build pools around our three offices.', accent: 'our three offices.' },
  },
};

// The section lists the /okf/ files print for these pages (data/knowledge.js)
export const outdoorSections = (path) => ['what', 'kinds', 'look', 'renderings', 'steps'].map((k) => ({ heading: OUTDOOR[path][k].title.replace(/\.$/, ''), blocks: [] }));
