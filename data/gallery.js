// The photo gallery (/gallery/, components/GalleryPage.jsx; owner, December 23 2026: "build a gallery page with all the photos in a luxurious
// content/image gallery"). Seven chapters; each row is shown as one line of photos at the same height, whole, never cropped (w and h are the
// files' own size, so keep them right). None of these are confirmed GCR jobs, so the captions only say what is in the picture and `note`
// says so. New photo: add it to a row (two or three to a row, or one alone for a wide one).
// The short title under each photo. It says what the picture shows, never whose home it is.
const TITLES = {
  'pool-fountain-jets-fire-pit-home-dusk': 'Fountains and a fire pit',
  'pool-infinity-spa-hillside-home-dusk': 'Infinity pool over the hills',
  'garden-curved-stone-walls-palm-dusk': 'Curved stone garden',
  'hillside-home-pool-golden-gate-dusk': 'Hillside home over the bay',
  'stone-wood-home-desert-garden': 'Stone and wood home',
  'wood-clad-home-driveway-sports-car': 'Wood-clad home at sunset',
  'kitchen-greige-walnut-marble-range-hood': 'Marble range hood kitchen',
  'kitchen-cream-marble-island-garden-doors': 'Cream and marble kitchen',
  'kitchen-walnut-bronze-island-steel-doors': 'Walnut and bronze kitchen',
  'kitchen-white-shaker-navy-island': 'White kitchen, navy island',
  'kitchen-charcoal-marble-island-linen-curtains': 'Charcoal kitchen, long island',
  'kitchen-charcoal-marble-island-garden-window': 'Charcoal kitchen, garden window',
  'bathroom-terracotta-plaster-curved-tile-shower': 'Terracotta bathroom',
  'bathroom-brick-wall-black-marble-double-vanity': 'Brick and black marble bathroom',
  'bathroom-dark-slate-tub-glass-shower': 'Dark slate bathroom',
  'glass-corner-home-pool-dusk': 'Glass corner home',
  'charcoal-siding-home-pool': 'Charcoal home with pool',
  'cedar-entry': 'Cedar entry',
  'roof-charcoal-shingle-stone-stucco-home': 'Charcoal shingle roof',
  'roof-clay-tile-spanish-courtyard-home': 'Clay tile courtyard home',
  'roof-shingle-cream-stucco-pool-home': 'Cream stucco home and pool',
  'wood-clad-two-story-home': 'Two-story wood home',
  'ranch-home-deck-fire-pit': 'Ranch home with deck',
  'black-siding-home-wood-garage': 'Black siding home',
  'green-craftsman-porch': 'Green Craftsman',
  'sage-ranch': 'Sage green ranch',
  'home-pool-covered-patio-dusk': 'Family home with covered patio',
  'room-addition-two-story-home': 'Stucco and wood home',
  'cedar-metal-pavilion-pool-deck': 'Poolside living room',
  'stucco-at-dusk': 'Two-story stucco home',
  'home-pool-fire-pit-dusk': 'Pool and fire pit home',
  'full-home-remodeling-drone': 'White and black home',
  'lifetime-paint': 'Arched oak entry',
  'glass-wall-home-wood-deck': 'Glass wall home',
  'wood-clad-home-pool-glass-doors': 'Wood home with pool',
  'charcoal-siding-home-backyard': 'Charcoal home backyard',
  'kitchen-marble-waterfall-island-dark-oak': 'Marble waterfall kitchen',
  'kitchen-oak-black-stone-island': 'Oak and black stone kitchen',
  'kitchen-marble-island-skylights': 'Skylight kitchen',
  'kitchen-black-island-garden-windows': 'Garden window kitchen',
  'kitchen-green-cabinets-marble-island': 'Green and marble kitchen',
  'kitchen-black-oak-hanging-shelf': 'Black and oak kitchen',
  'oak-kitchen': 'Light oak kitchen',
  'kitchen-oak-bar-picture-window': 'Picture window kitchen',
  'kitchen-oak-island-skylights': 'White stone island kitchen',
  'kitchen-walnut-shaker-marble-island': 'Walnut kitchen',
  'staircase-oak-black-railing': 'Oak staircase',
  'living-room-open-to-deck': 'Living room open to the deck',
  'window-replacement': 'Garden windows',
  'living-room-kitchen-vaulted': 'Vaulted living room',
  'living-room-tall-black-windows': 'Living room with tall windows',
  'room-addition-sunroom-dining-oak-beams': 'Oak beam sunroom',
  'room-addition-primary-suite-desert-view': 'Desert view bedroom suite',
  'room-addition-covered-outdoor-living-pool': 'Covered outdoor living room',
  'living-room-skylight-garden-window': 'Bright living room',
  'whole-home-remodel-living-room-kitchen': 'Open living room and kitchen',
  'staircase-gold-pendants': 'Staircase with gold pendants',
  'living-room-skylight-white-kitchen': 'Skylight living room',
  'bathroom-black-tub-floating-vanity': 'Black tub bathroom',
  'bathroom-stone-wall-tub-glass-shower': 'Stone wall bathroom',
  'bathroom-remodel-tub-walk-in-shower': 'Tub and walk-in shower',
  'bathroom-walnut-double-vanity-marble': 'Walnut double vanity',
  'bathroom-oak-vanity-marble-glass-shower-tub': 'Oak and marble bathroom',
  'bathroom-glass-shower-arabesque-tile-double-vanity': 'Glass corner shower',
  'bathroom-marble-walk-in-shower-white-vanity': 'Marble walk-in shower',
  'adu-detached-charcoal-siding-sloped-roof': 'Charcoal ADU with a sloped roof',
  'adu-detached-white-stucco-stone-cedar': 'White stucco ADU',
  'adu-detached-dark-wood-folding-doors': 'Dark wood ADU with folding doors',
  'adu-metal-roof-front-door-garden': 'ADU with its own front door',
  'adu-backyard-patio-olive-tree': 'ADU with a patio',
  'adu-backyard-wood-stucco': 'Wood and stucco ADU',
  'adu-kitchenette': 'ADU kitchen',
  'adu-pergola': 'ADU with a pergola',
  'backyard-studio-wood-black-metal': 'Backyard studio',
  'ranch-home-pavers-pool-pergola': 'Pavers, pool and pergola',
  'backyard-pergola-lawn-fire-pit': 'Backyard pergola',
  'garden-lounge': 'White patio cover',
  'paver-path': 'Garden path',
  'paver-patio': 'Paver patio',
  'concrete-paver-driveway-grass-joints': 'Concrete paver driveway',
  'patio-pergola-fire-pit-sunset': 'Patio with a fire pit',
  'commercial-warehouse-office-corner-dusk': 'Warehouse and offices',
  'commercial-office-reception-brick-loft': 'Office reception',
  'commercial-office-corridor-glass-walls': 'Office with glass rooms',
  'commercial-restroom-marble-counters': 'Commercial restroom',
  'commercial-office-stone-entrance': 'Office with a stone entrance',
  'commercial-office-glass-tower-wood-eaves': 'Office with a glass corner',
  'patio-cover-wood-ceiling-outdoor-kitchen-dusk': 'Covered outdoor kitchen',
  'patio-pergola-louvered-fire-pit-palms-dusk': 'Pergola and fire pit',
  'patio-cover-poolside-lounge-swings': 'Poolside covered deck',
  'paver-driveway': 'Herringbone driveway',
  'covered-deck-outdoor-kitchen': 'Covered outdoor kitchen',
  'solar-panel-home': 'Solar on a stucco home',
  'solar-panel-aerial': 'Solar from above',
  'solar-panel-detail': 'Black solar panels',
};
// The city of a finished GCR job, shown after its title: 'photo-name': 'San Jose'. Only for our own photos of our own jobs, never for the design images
// (a city on one of those would claim a job that never happened).
const PLACES = {};
const p = (name, w, h, alt) => ({ src: `/images/${name}.webp`, w, h, alt, title: TITLES[name], place: PLACES[name] });

export const GALLERY = {
  note: 'We gathered these photos as design ideas. They aren’t all homes we’ve worked on.',
  labels: { chapters: 'Gallery chapters', open: 'View larger', close: 'Close', prev: 'Previous photo', next: 'Next photo', viewer: 'Photo viewer' },
  chapters: [
    {
      id: 'homes', label: 'Whole homes', title: 'Whole homes, inside and out.', accent: 'inside and out.',
      text: 'We look at the roofline, the siding, the windows and the entry together, so the house reads as one.',
      href: '/residential-remodeling/', link: 'Full home remodeling',
      rows: [
        [
          p('hillside-home-pool-golden-gate-dusk', 2400, 1350, 'A mid-century style home with glass walls and a pool on a hillside, looking over the San Francisco skyline and the Golden Gate Bridge at dusk'),
        ],
        [
          p('stone-wood-home-desert-garden', 2400, 1350, 'A single-story home with pale stone, warm wood siding, dark metal roof edges and a concrete driveway through a dry garden'),
          p('wood-clad-home-driveway-sports-car', 1902, 827, 'A low home with horizontal wood siding, a stone garage and tall windows, with a black sports car in the driveway'),
        ],
        [
          p('glass-corner-home-pool-dusk', 2000, 1125, 'A single-story home with a glass corner and a deep wood overhang beside a pool at dusk'),
        ],
        [
          p('charcoal-siding-home-pool', 1900, 828, 'The back of a charcoal two-story home with its doors open to a lawn and pool'),
          p('cedar-entry', 760, 504, 'A white two-story home with cedar siding above the entry and a front garden of native plants'),
        ],
        [
          p('wood-clad-two-story-home', 2000, 1125, 'A two-story home with vertical wood siding and wide windows at dusk'),
          p('ranch-home-deck-fire-pit', 2000, 1125, 'The back of a ranch home at sunset, with a deck, a sunken fire pit and a pool'),
        ],
        [
          p('roof-charcoal-shingle-stone-stucco-home', 2400, 1029, 'A two-story stone and stucco home with a steep charcoal shingle roof and curved dormers'),
        ],
        [
          p('roof-clay-tile-spanish-courtyard-home', 2400, 1029, 'A Spanish-style home from above, with clay tile roofs around a stone courtyard and fountain'),
          p('roof-shingle-cream-stucco-pool-home', 2400, 1029, 'A cream stucco home with steep gray-brown shingle roofs, stone chimneys, a pool and a covered pavilion'),
        ],
        [
          p('black-siding-home-wood-garage', 1902, 827, 'A single-story home with black vertical siding and a wood garage door at sunset'),
        ],
        [
          p('green-craftsman-porch', 2720, 1530, 'A green Craftsman bungalow with cream trim and stone porch piers'),
          p('sage-ranch', 760, 504, 'A sage green ranch house with white trim and a garden path'),
        ],
        [
          p('home-pool-covered-patio-dusk', 2000, 1125, 'A two-story home with a covered patio and a long pool at dusk'),
          p('room-addition-two-story-home', 2000, 1125, 'A two-story stucco home with wood siding around the entry'),
        ],
        [
          p('cedar-metal-pavilion-pool-deck', 1902, 827, 'A wood and black metal living space with glass walls, opening onto a deck by a pool'),
          p('stucco-at-dusk', 760, 504, 'A two-story stucco home with a wood garage door at dusk'),
        ],
        [
          p('home-pool-fire-pit-dusk', 2000, 1125, 'A two-story home above a pool and a sunken fire pit at dusk'),
          p('full-home-remodeling-drone', 2048, 1152, 'A white and black two-story home with a pool, seen from above'),
        ],
        [
          p('lifetime-paint', 1536, 1024, 'Ivory stucco around an arched oak entry beneath a clay tile roof'),
          p('glass-wall-home-wood-deck', 2000, 1125, 'A home with floor-to-ceiling windows and sliding glass doors onto a wood deck at dusk'),
        ],
        [
          p('wood-clad-home-pool-glass-doors', 2000, 1125, 'A home with vertical wood siding and glass doors open to a pool'),
          p('charcoal-siding-home-backyard', 1902, 827, 'A charcoal two-story home lit up at dusk behind a lawn and pool'),
        ],
      ],
    },
    {
      id: 'kitchens', label: 'Kitchens', title: 'Kitchens with room to gather.', accent: 'room to gather.',
      text: 'We start with the layout, then choose the cabinets, stone and light that suit it.',
      href: '/kitchen-remodeling/', link: 'Kitchen remodeling',
      rows: [
        [
          p('kitchen-greige-walnut-marble-range-hood', 2400, 1029, 'A kitchen with warm gray cabinets, a marble range hood framed in walnut, a marble island and green stools'),
        ],
        [
          p('kitchen-walnut-bronze-island-steel-doors', 2400, 1029, 'A dark walnut kitchen with a bronze-sided island, a brown marble wall and black steel doors'),
          p('kitchen-charcoal-marble-island-linen-curtains', 2400, 1029, 'A charcoal kitchen with a long veined marble island, six oak stools and glass doors with linen curtains'),
        ],
        [
          p('kitchen-cream-marble-island-garden-doors', 2400, 1029, 'A cream kitchen with a marble island, a walnut-lined range alcove and tall glass doors to the garden'),
          p('kitchen-white-shaker-navy-island', 2400, 1029, 'A white shaker kitchen with a navy island, white tile, black handles and oak floors'),
        ],
        [
          p('kitchen-marble-waterfall-island-dark-oak', 2000, 1125, 'A bright kitchen with a veined marble island, white cabinets, a dark oak wall of ovens and linen curtains by the garden doors'),
        ],
        [
          p('kitchen-oak-black-stone-island', 2000, 1125, 'A kitchen with oak cabinets, a black stone island and tall windows onto a garden'),
          p('kitchen-marble-island-skylights', 2000, 1125, 'A kitchen with oak and white cabinets and a marble island under two skylights'),
        ],
        [
          p('kitchen-black-island-garden-windows', 2000, 1125, 'An open kitchen with dark cabinets, a long island and a wood dining table by garden windows'),
          p('kitchen-green-cabinets-marble-island', 2000, 1125, 'A kitchen with dark green cabinets, a veined marble island, woven leather stools and three brass pendant lights'),
        ],
        [
          p('kitchen-black-oak-hanging-shelf', 1902, 827, 'A black and oak kitchen with a long island, wood stools and a hanging shelf'),
          p('oak-kitchen', 760, 504, 'A light oak kitchen with a stone island and two brass pendant lights'),
        ],
        [
          p('kitchen-oak-bar-picture-window', 1902, 827, 'A black and oak kitchen beside a wide picture window with a garden view'),
          p('kitchen-oak-island-skylights', 2000, 1125, 'A kitchen with oak cabinets, a white stone island and two skylights'),
        ],
        [
          p('kitchen-walnut-shaker-marble-island', 1902, 827, 'A kitchen with brown wood cabinets, brass handles, white marble counters and an island under two pendant lights'),
        ],
        [
          p('kitchen-charcoal-marble-island-garden-window', 2400, 1029, 'A charcoal kitchen with a marble island, four oak stools and a low window behind the range looking onto a garden'),
        ],
      ],
    },
    {
      id: 'living', label: 'Living spaces', title: 'Rooms that open to the light.', accent: 'open to the light.',
      text: 'We take down walls, raise openings and add rooms where the house needs them.',
      href: '/room-additions/', link: 'Room additions',
      rows: [
        [
          p('room-addition-sunroom-dining-oak-beams', 2400, 1029, 'A sunroom with black steel doors on both sides, oak ceiling beams and a round dining table with leather chairs'),
        ],
        [
          p('room-addition-primary-suite-desert-view', 2400, 1029, 'A primary bedroom with an oak platform bed, a glass-walled bathroom behind it, a fireplace and windows on a desert garden'),
        ],
        [
          p('staircase-oak-black-railing', 2000, 1125, 'An open oak staircase with a black metal railing beside tall black-framed windows'),
        ],
        [
          p('living-room-open-to-deck', 1899, 828, 'A living room with a fireplace, its sliding doors open to a covered deck'),
          p('window-replacement', 1536, 1024, 'A living room corner with black-framed windows open to a garden'),
        ],
        [
          p('living-room-kitchen-vaulted', 2000, 1125, 'A vaulted living room with wood beams and skylights, open to the kitchen'),
          p('living-room-tall-black-windows', 2000, 1125, 'A living room with skylights and tall black-framed windows'),
        ],
        [
          p('living-room-skylight-garden-window', 1902, 827, 'A bright living room and white kitchen with a wide garden window'),
          p('whole-home-remodel-living-room-kitchen', 2000, 1125, 'An open living room and kitchen with wood beams and glass doors to the garden'),
        ],
        [
          p('staircase-gold-pendants', 1902, 827, 'An oak staircase with a black railing under a row of gold pendant lights'),
          p('living-room-skylight-white-kitchen', 1902, 827, 'A bright living room under a large skylight, open to a white kitchen'),
        ],
      ],
    },
    {
      id: 'bathrooms', label: 'Bathrooms', title: 'Bathrooms made for slow mornings.', accent: 'slow mornings.',
      text: 'We plan the shower, the tub and the vanity around the people who use them.',
      href: '/bathroom-remodeling/', link: 'Bathroom remodeling',
      rows: [
        [
          p('bathroom-terracotta-plaster-curved-tile-shower', 2400, 1029, 'A terracotta plaster bathroom with a curved tile shower under a skylight, a planter and a round lit mirror'),
        ],
        [
          p('bathroom-brick-wall-black-marble-double-vanity', 2400, 1029, 'A bathroom with exposed brick, a black marble double vanity, dark oak drawers and brass faucets'),
          p('bathroom-dark-slate-tub-glass-shower', 2400, 1029, 'A dark slate bathroom with a white freestanding tub, a glass walk-in shower and a lit wall shelf'),
        ],
        [
          p('bathroom-black-tub-floating-vanity', 2000, 1125, 'A dark plaster bathroom with a black freestanding tub by tall windows, a floating stone vanity and a herringbone oak floor'),
        ],
        [
          p('bathroom-stone-wall-tub-glass-shower', 2000, 1125, 'A dark bathroom with a glass shower, a walnut vanity under a lit round mirror and a white tub by a stone wall'),
          p('bathroom-remodel-tub-walk-in-shower', 2000, 1125, 'A bathroom with a freestanding tub by a window, a marble walk-in shower and a double vanity'),
        ],
        [
          p('bathroom-walnut-double-vanity-marble', 2000, 1125, 'A walnut vanity with two sinks and a veined marble top, beside a glass shower'),
          p('bathroom-oak-vanity-marble-glass-shower-tub', 1899, 828, 'A pale oak vanity with two sinks and brass mirrors against marble, beside a glass shower and a white tub'),
        ],
        [
          p('bathroom-glass-shower-arabesque-tile-double-vanity', 2000, 1125, 'A white bathroom with a glass corner shower, a marble bench and patterned tile, beside a floating vanity with two sinks'),
          p('bathroom-marble-walk-in-shower-white-vanity', 1900, 828, 'A marble-tiled bathroom with a large glass walk-in shower, a built-in bench and a floating white vanity under a wide mirror'),
        ],
      ],
    },
    {
      id: 'adus', label: 'ADUs', title: 'A second home in the back yard.', accent: 'in the back yard.',
      text: 'We build detached and attached ADUs and turn garages into homes with their own front door.',
      href: '/adu-garage-conversions/', link: 'ADUs and garage conversions',
      rows: [
        [
          p('adu-detached-charcoal-siding-sloped-roof', 2400, 1029, 'A detached backyard ADU with charcoal siding, a sloped roof on exposed wood beams and glass doors onto a paver patio at dusk'),
        ],
        [
          p('adu-detached-white-stucco-stone-cedar', 2400, 1029, 'A detached white stucco ADU with cedar siding, a dark stone corner and a row of high windows at dusk'),
          p('adu-detached-dark-wood-folding-doors', 2400, 1029, 'A detached ADU in dark wood with a cedar entry, four folding glass doors and its own front door among trees'),
        ],
        [
          p('adu-metal-roof-front-door-garden', 2000, 1125, 'A white stucco ADU with a dark metal roof, wood accents, its own covered front door and a garden path'),
        ],
        [
          p('adu-backyard-patio-olive-tree', 2000, 1125, 'A detached backyard ADU with its sliding doors open to a patio'),
          p('adu-backyard-wood-stucco', 2000, 1125, 'A backyard ADU with wood siding and wide glass doors under a deep roof overhang'),
        ],
        [
          p('adu-kitchenette', 760, 504, 'Inside a compact ADU, with a skylight, an oak kitchenette and doors to the garden'),
          p('adu-pergola', 760, 504, 'A backyard ADU opening onto a stone dining patio under a pergola'),
        ],
        [
          p('backyard-studio-wood-black-metal', 1902, 827, 'A small backyard building with black metal and wood siding, lit up among trees at dusk'),
        ],
      ],
    },
    {
      id: 'outdoors', label: 'Outdoors', title: 'Patios, pavers and evenings outside.', accent: 'evenings outside.',
      text: 'We build the cover overhead, lay the ground beneath it and plant what grows around it.',
      href: '/landscape-hardscape/', link: 'Landscape and hardscape',
      rows: [
        [
          p('pool-infinity-spa-hillside-home-dusk', 2400, 1029, 'A long infinity pool with a spa on a stone terrace, below a two-story stucco and wood home among oak-covered hills at sunset'),
        ],
        [
          p('pool-fountain-jets-fire-pit-home-dusk', 2400, 1029, 'A long pool with four arching water jets beside a stone fire pit and lounge chairs, below a two-story stucco and brick home at dusk'),
        ],
        [
          p('garden-curved-stone-walls-palm-dusk', 2400, 1029, 'A garden at dusk with lit curved stone walls, a tall palm, colorful planting and a bed of black, white and tan stones, in front of a tile-roofed home'),
        ],
        [
          p('patio-cover-wood-ceiling-outdoor-kitchen-dusk', 2400, 1029, 'A dark metal patio cover with a lit wood ceiling over an outdoor kitchen and dining table, beside a fire pit at dusk'),
        ],
        [
          p('patio-pergola-louvered-fire-pit-palms-dusk', 2400, 1029, 'A black pergola with wood slats over a sofa and a fire pit on a raised patio with wide steps, among palms at dusk'),
          p('patio-cover-poolside-lounge-swings', 2400, 1029, 'A covered wood deck with two sofas and two hanging daybeds, looking down a long pool'),
        ],
        [
          p('room-addition-covered-outdoor-living-pool', 2400, 1029, 'A covered outdoor living room with a wood ceiling, two sofas, a dining table and a kitchen, open to a pool and hills'),
        ],
        [
          p('ranch-home-pavers-pool-pergola', 2000, 1125, 'Large concrete pavers with greenery in the joints between a pool and a fire pit'),
        ],
        [
          p('backyard-pergola-lawn-fire-pit', 1903, 826, 'A wood pergola over a backyard patio with a fire pit, a lawn and a deck'),
          p('garden-lounge', 760, 504, 'A white timber patio cover above a garden seating area'),
        ],
        [
          p('paver-path', 1536, 1024, 'Rectangular concrete pavers with a dark border along a garden path'),
          p('paver-patio', 1536, 1024, 'A patio of large pale pavers with wood lounge chairs and garden beds'),
          p('concrete-paver-driveway-grass-joints', 2000, 1333, 'A driveway of large concrete pavers with grass between them, leading to a wood garage door'),
        ],
        [
          p('patio-pergola-fire-pit-sunset', 1902, 827, 'A wood pergola on a patio with a fire pit and a deck at sunset'),
          p('paver-driveway', 1672, 941, 'A herringbone paver driveway in front of a wood garage door'),
        ],
        [
          p('covered-deck-outdoor-kitchen', 1900, 828, 'A covered deck with an outdoor kitchen and a long dining table, seen from the living room'),
        ],
      ],
    },
    {
      hidden: true, // a service we no longer list: not shown on /gallery/
      id: 'commercial', label: 'Commercial', title: 'Buildings that work all day.', accent: 'work all day.',
      text: 'We paint, roof and remodel the places people do business.',
      href: '/services/', link: 'Services',
      rows: [
        [
          p('commercial-office-glass-tower-wood-eaves', 2400, 1029, 'A two-story office building with a glass corner, wood eaves and white walls beside a parking lot'),
        ],
        [
          p('commercial-office-stone-entrance', 2400, 1029, 'A two-story office building with a pale stone entrance, dark metal panels and wide steps'),
          p('commercial-warehouse-office-corner-dusk', 2400, 1029, 'A gray warehouse with a lit two-story glass office at its corner and a row of loading doors at dusk'),
        ],
        [
          p('commercial-office-reception-brick-loft', 2400, 1029, 'An office reception with a black and white marble desk, wood slats, brick walls and steel-framed windows'),
        ],
        [
          p('commercial-office-corridor-glass-walls', 2400, 1029, 'An office corridor with black-framed glass rooms on both sides, a concrete floor and a lit wood wall at the end'),
          p('commercial-restroom-marble-counters', 2400, 1029, 'A commercial restroom with two long marble counters, white sinks, wide mirrors and wood stall doors'),
        ],
      ],
    },
    {
      hidden: true,
      id: 'solar', label: 'Solar', title: 'Roofs that make their own power.', accent: 'their own power.',
      text: 'We set the panels low on the roof, in straight rows.',
      href: '/roofing/', link: 'Roofing',
      rows: [
        [
          p('solar-panel-home', 1672, 941, 'Two rows of solar panels on the shingle roof of a single-story stucco home'),
          p('solar-panel-aerial', 1536, 1024, 'Rooftop solar panels above a landscaped backyard, seen from the air'),
          p('solar-panel-detail', 1536, 1024, 'Black solar panels on a shingle roof, close up'),
        ],
      ],
    },
  ],
};

// What /gallery/ and the sitemap show
export const SHOWN_CHAPTERS = GALLERY.chapters.filter((c) => !c.hidden);
export const SHOWN_PHOTOS = SHOWN_CHAPTERS.flatMap((c) => c.rows.flat());
export const GALLERY_PHOTOS = GALLERY.chapters.flatMap((c) => c.rows.flat());
