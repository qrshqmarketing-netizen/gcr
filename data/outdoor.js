// The two outdoor pages' own sections (owner, December 29 2026: "Landscape & Hardscape" and "Pools" join the services): /landscape-hardscape/ and /pools/, both laid out by
// components/OutdoorPage.jsx. General guidance in our own words: no prices, timelines, warranties, license claims or project counts, and no caption that claims a photo as our job.
// Titles, descriptions, H1s and intros are in data/pages.js, questions in data/faqs.js, hero slides in data/heroSlides.js, galleries in data/serviceGallery.js.
export const OUTDOOR = {
  '/landscape-hardscape/': {
    what: { badge: 'What it is', title: 'Your yard, planned like a room.', accent: 'like a room.', image: '/images/ranch-home-deck-fire-pit.webp', alt: 'The back of a ranch home at sunset, with a deck, a sunken fire pit and a pool' },
    kinds: {
      badge: 'What we build', title: 'Soft edges, solid ground.', accent: 'solid ground.', text: 'Landscape is what grows. Hardscape is what you walk, sit and cook on. We plan both together.',
      items: [
        { title: 'Patios and terraces', text: 'Large pavers or poured concrete, set level with the door.', image: '/images/paver-patio.webp', href: '/pavers-and-cement/' },
        { title: 'Pergolas and patio covers', text: 'Shade by day, soft light at dinner.', image: '/images/patio-pergola-louvered-fire-pit-palms-dusk.webp', href: '/patio-covers/' },
        { title: 'Outdoor kitchens', text: 'A grill, a counter and a sink, close to the indoor one.', image: '/images/patio-cover-wood-ceiling-outdoor-kitchen-dusk.webp' },
        { title: 'Fire pits and seating', text: 'A warm place to land after the sun goes down.', image: '/images/patio-pergola-fire-pit-sunset.webp' },
        { title: 'Driveways and paths', text: 'Stone that carries the car and leads guests to the door.', image: '/images/concrete-paver-driveway-grass-joints.webp', href: '/pavers-and-cement/' },
        { title: 'Planting', text: 'Trees, beds and lawn chosen for your sun, soil and water.', image: '/images/craftsman-garden.webp' },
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
    renderings: { badge: 'Plans and renderings', title: 'See the yard before we build it.', accent: 'before we build it.', paras: ['We draw the layout to scale, then show it to you in renderings: the stone, the planting, the shade and the lights after dark.', 'Changing your mind on a screen is easy. Changing it in concrete isn’t.'], image: '/images/patio-cover-wood-ceiling-outdoor-kitchen-dusk.webp', alt: 'A dark metal patio cover with a lit wood ceiling over an outdoor kitchen and dining table, beside a fire pit at dusk' },
    steps: {
      badge: 'How it goes', title: 'From bare ground to first dinner.', accent: 'to first dinner.',
      items: [
        { title: 'We walk it', text: 'You show us what you want to keep and what bothers you.' },
        { title: 'We design it', text: 'You get plans and renderings to go over with us.' },
        { title: 'We build the hard parts', text: 'Drainage, base, stone, walls and covers come first.' },
        { title: 'We plant', text: 'Trees, beds and lawn go in once the heavy work is done.' },
        { title: 'We walk it again', text: 'Your project manager goes through it all with you.' },
      ],
    },
    faq: { badge: 'Questions', title: 'What to know before you change the yard.', accent: 'before you change the yard.' },
    next: { badge: 'Related work', title: 'Now add the water.', accent: 'the water.', services: ['/pools/', '/adu-garage-conversions/', '/room-additions/', '/residential-remodeling/'] },
    areas: { badge: 'Where we work', title: 'We build outdoor spaces around our three offices.', accent: 'our three offices.' },
  },
  '/pools/': {
    what: { badge: 'What it is', title: 'A pool that belongs to the house.', accent: 'belongs to the house.', image: '/images/glass-corner-home-pool-dusk.webp', alt: 'A single-story home with a glass corner and a deep wood overhang beside a pool at dusk' },
    kinds: {
      badge: 'What we plan', title: 'The water is only the start.', accent: 'only the start.', text: 'We design the pool with everything around it, so it all reads as one place.',
      items: [
        { title: 'The pool', text: 'A long lap shape, a wide family pool or something in between.', image: '/images/hillside-home-pool-bay-view-dusk.webp' },
        { title: 'The spa', text: 'Beside the pool or built into it, near the door you’ll use.', image: '/images/charcoal-siding-home-pool.webp' },
        { title: 'The deck', text: 'Stone, pavers or wood that stays comfortable underfoot.', image: '/images/ranch-home-pavers-pool-pergola.webp', href: '/pavers-and-cement/' },
        { title: 'The shade', text: 'A covered place to sit, dry off and have lunch.', image: '/images/patio-cover-poolside-lounge-swings.webp', href: '/patio-covers/' },
        { title: 'The pool house', text: 'A bathroom, a bar or a guest room a few steps away.', image: '/images/cedar-metal-pavilion-pool-deck.webp', href: '/adu-garage-conversions/' },
        { title: 'The garden', text: 'Planting that gives privacy and keeps leaves out of the water.', image: '/images/wood-clad-home-pool-glass-doors.webp', href: '/landscape-hardscape/' },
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
    renderings: { badge: 'Plans and renderings', title: 'Look at the water before we dig.', accent: 'before we dig.', paras: ['We place the pool on a scaled plan of your lot, then show it to you in renderings, by day and with the lights on.', 'You can compare shapes, tile and stone side by side while they’re still easy to change.'], image: '/images/home-pool-fire-pit-dusk.webp', alt: 'A two-story home above a pool and a sunken fire pit at dusk' },
    steps: {
      badge: 'How it goes', title: 'Five steps to the first swim.', accent: 'the first swim.',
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
