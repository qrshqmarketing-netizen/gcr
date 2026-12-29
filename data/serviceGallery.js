// The photo gallery on every service page (components/ServiceGallery.jsx; owner, December 23 2026: "luxurious photo gallery on each service
// page with relevant images"). Each page names its photos in order; a photo's caption is written once in LINES, and OWN gives another one
// where a page needs it. Photos of our own come from data/gallery.js (size and alt text), the roofing and commercial ones from the current
// site's uploads (SITE; w and h are the files' own size). They aren't all GCR jobs, and `note` says so: keep it, and don't write captions
// that claim a photo as our work. No prices, timelines or guarantees.
import { GALLERY_PHOTOS } from './gallery';
import { UPLOADS } from './site';

const EXTRA = {
  'bathroom-remodeling-vanity': { w: 2048, h: 1152, alt: 'A bathroom with a freestanding tub, a marble walk-in shower and a wood double vanity with lights beside the mirrors' },
  'retrofit-post-and-beam': { w: 1443, h: 987, alt: 'Metal brackets securing wood posts to a beam in a crawl space' },
  'hero-old-site-poster': { w: 1600, h: 900, alt: 'A white apartment building with green balconies, seen from the air' },
  'foundation-repair': { w: 1672, h: 941, alt: 'Diagonal crack in a concrete foundation beneath a stucco wall' },
};
const LINES = {
  'glass-corner-home-pool-dusk': ["Glass at the corner", "We open up a corner when the view is worth it."],
  'hillside-home-pool-bay-view-dusk': ["Rooms that face the bay", "Tall panes and a low roofline keep the view in every room."],
  'stone-wood-home-desert-garden': ["Stone, wood and metal", "Three materials, repeated on the house, the garage and the gate."],
  'wood-clad-home-driveway-sports-car': ["Long boards, low lines", "Wide horizontal boards make a low house look longer."],
  'kitchen-greige-walnut-marble-range-hood': ["A hood dressed in marble", "The stone climbs from the counter over the hood, framed in walnut."],
  'kitchen-cream-marble-island-garden-doors': ["Cream, walnut and brass", "The range sits in its own alcove, and the doors open to the garden."],
  'kitchen-walnut-bronze-island-steel-doors': ["Walnut, bronze, dark stone", "Dark finishes need daylight, and steel doors bring it in."],
  'kitchen-white-shaker-navy-island': ["A navy island", "One strong color in the middle keeps a white kitchen from feeling plain."],
  'kitchen-charcoal-marble-island-linen-curtains': ["Six seats at the island", "A long island gives everyone a place while dinner is made."],
  'kitchen-charcoal-marble-island-garden-window': ["A window for a backsplash", "Glass behind the counter puts the garden at eye level."],
  'bathroom-terracotta-plaster-curved-tile-shower': ["A shower with no corners", "Narrow tile follows the curve, and the skylight washes down it."],
  'bathroom-brick-wall-black-marble-double-vanity': ["Black marble on old brick", "Smooth stone and brass sit well against a rough wall."],
  'bathroom-dark-slate-tub-glass-shower': ["Slate, with one lit shelf", "A long lit recess holds everything, so the walls stay clear."],
  'whole-home-remodel-living-room-kitchen': ["One room from two", "Take a wall out and the kitchen joins the living room."],
  'staircase-oak-black-railing': ["An open stair", "Open treads let daylight through to the rooms behind."],
  'full-home-remodeling-drone': ["The whole house at once", "Seen from above, the roof, walls and yard read as one plan."],
  'living-room-kitchen-vaulted': ["Up to the rafters", "A raised ceiling makes the same floor feel larger."],
  'kitchen-oak-island-skylights': ["Light from above", "Skylights reach the middle of a kitchen, where windows can’t."],
  'home-pool-covered-patio-dusk': ["A covered patio", "The roof carries on past the wall, so dinner can move outside."],
  'room-addition-two-story-home': ["A second story that belongs", "We match the lines of the house so new and old agree."],
  'living-room-open-to-deck': ["Doors that disappear", "Wide sliding doors turn the deck into another room."],
  'living-room-skylight-garden-window': ["A window to sit beside", "We place the glass where people already like to be."],
  'living-room-tall-black-windows': ["Tall black frames", "Slim dark frames draw the garden like a picture."],
  'home-pool-fire-pit-dusk': ["Rooms that face the yard", "We plan an addition from the yard as well as from the inside."],
  'living-room-skylight-white-kitchen': ["White, wood and sky", "One large skylight can light two rooms."],
  'adu-detached-charcoal-siding-sloped-roof': ["A roof that lifts", "The roof rises toward the patio, so high windows bring in light above the doors."],
  'adu-detached-white-stucco-stone-cedar': ["High windows, private walls", "Glass above eye level brings in light without a view into the yard next door."],
  'adu-detached-dark-wood-folding-doors': ["Doors that fold away", "A wide opening joins the living room to the patio, beside a front door of its own."],
  'adu-metal-roof-front-door-garden': ["A front door of its own", "A covered step and a path make an ADU feel like its own address."],
  'adu-backyard-patio-olive-tree': ["A patio of its own", "A few steps of paving give an ADU its own front yard."],
  'adu-backyard-wood-stucco': ["Wood and stucco", "We pick finishes that sit well beside the main house."],
  'adu-pergola': ["Dinner under the pergola", "Shade outside makes a small home live larger."],
  'backyard-studio-wood-black-metal': ["Small and quiet", "Dark metal and warm wood settle in among the trees."],
  'cedar-metal-pavilion-pool-deck': ["Walls of glass", "Glass on two sides keeps a compact room open to the yard."],
  'kitchen-oak-black-stone-island': ["Black stone, pale oak", "A dark island anchors a bright room."],
  'kitchen-marble-island-skylights': ["Marble under two skylights", "We line the skylights up with the island below."],
  'kitchen-black-island-garden-windows': ["Cook facing the garden", "Windows on two sides keep dark cabinets from feeling heavy."],
  'oak-kitchen': ["Light oak and brass", "Two pendants mark the island without closing it in."],
  'kitchen-oak-bar-picture-window': ["A bar at the window", "A long counter turns a wide window into a place to sit."],
  'kitchen-marble-waterfall-island-dark-oak': ["Stone to the floor", "The marble runs down to the floor, so the island reads as one block."],
  'kitchen-green-cabinets-marble-island': ["Deep green and brass", "A strong cabinet color sits well beside a veined stone."],
  'bathroom-glass-shower-arabesque-tile-double-vanity': ["Clear glass, patterned tile", "A glass corner lets one tiled wall carry the room."],
  'bathroom-marble-walk-in-shower-white-vanity': ["A shower with a bench", "A built-in seat and a wall niche keep the floor clear."],
  'bathroom-black-tub-floating-vanity': ["A black tub in the trees", "Dark plaster and warm oak let the garden be the picture."],
  'bathroom-stone-wall-tub-glass-shower': ["A wall of dark stone", "One strong wall, one white tub, and little else."],
  'bathroom-walnut-double-vanity-marble': ["Walnut and marble", "Two sinks and deep drawers share one long top."],
  'bathroom-remodel-tub-walk-in-shower': ["A tub by the window", "The tub takes the daylight, and the shower keeps its own corner."],
  'bathroom-oak-vanity-marble-glass-shower-tub': ["Pale oak, brass mirrors", "Light wood keeps a marble wall from feeling cold."],
  'bathroom-remodeling-vanity': ["Light at the mirror", "We set lights beside the glass, so faces aren’t in shadow."],
  'charcoal-siding-home-backyard': ["Charcoal at dusk", "A dark wall lets the lit windows do the work."],
  'green-craftsman-porch': ["Green siding and cream trim", "Cream trim frames the windows above the stone porch piers."],
  'sage-ranch': ["Sage and white", "A soft green sits easily among plants."],
  'black-siding-home-wood-garage': ["Black, warmed by wood", "A wood door keeps a black house friendly."],
  'stucco-at-dusk': ["Smooth stucco", "Evening light shows how even a wall is."],
  'lifetime-paint': ["Ivory around the arch", "A pale wall sets off an oak door and a clay tile roof."],
  'window-replacement': ["Black frames, open wide", "Casements swing out and catch the breeze."],
  'staircase-gold-pendants': ["Light down the stairwell", "A row of pendants leads the eye up."],
  'wood-clad-home-pool-glass-doors': ["Glass to the ground", "Full-height doors take the place of a wall."],
  'retrofit-post-and-beam': ["Under the floor", "Posts, beams and metal brackets hold the house above."],
  'foundation-repair': ["A crack worth a call", "We look at where a crack runs, not only how wide it is."],
  'backyard-pergola-lawn-fire-pit': ["A pergola on the lawn", "Open slats give shade and keep the sky."],
  'covered-deck-outdoor-kitchen': ["A kitchen outside", "A solid cover keeps the cook and the table dry."],
  'paver-driveway': ["Herringbone", "The pattern locks together under turning wheels."],
  'paver-patio': ["Large, pale pavers", "Fewer joints make a patio look calm."],
  'patio-pergola-fire-pit-sunset': ["Paving and fire", "We lay the ground first and build the seating round it."],
  'solar-panel-home': ["Two straight rows", "Panels look best when they follow the roof’s own lines."],
  'solar-panel-aerial': ["From above", "We plan a layout around vents, chimneys and shade."],
  'charcoal-siding-home-pool': ["Battens over boards", "Narrow upright battens give a long wall some rhythm."],
  'wood-clad-two-story-home': ["Boards that run up", "Upright wood boards make a wall look taller."],
  'cedar-entry': ["Cedar at the entry", "A second material marks the way in."],
};
// name: [address under UPLOADS, width, height, title, line, alt]
const SITE = {
  'flat-behind-tile': ["2021/01/flat-tile-roof.png", 1920, 1080, "Tile outside, flat within", "Many roofs are two roofs, and we look after both.", "A white flat roof framed by red clay tile, seen from above"],
  'roof-in-progress': ["2020/11/Street_View_In_Progress_Roof_Replacement.jpeg", 1600, 1200, "New decking first", "Bare wood tells you what the old roof was hiding.", "A single-story home with bare new roof decking and a yard sign in front"],
  'yellow-lap-siding': ["2020/08/rsz_2_1-1-scaled.jpg", 2048, 1152, "Lap siding and trim", "Narrow boards suit an older house.", "A yellow two-story home with lap siding and a covered porch"],
  'porch-steps': ["2020/08/rsz_1painting-windows-1024x683-1.jpg", 1024, 683, "Steps up to the door", "Steps like these often mean a raised floor with a crawl space.", "A dark green home with white windows and wood steps up to the front door"],
  'family-home-tile': ["2021/01/Exterior-painting-home-scaled.jpg", 2048, 1362, "Tile over stucco", "A roof is a large part of what you see from the street.", "A cream two-story home with a tile roof behind a green lawn"],
  'garden-patio-cover': ["2021/01/patio-roof-home.png", 1920, 1080, "A solid cover", "White posts and a full roof give all-day shade.", "A white patio cover on square posts beside a garden and lawn"],
  'gray-shingles': ["2020/08/thumbnail-474391_0004.jpg", 1024, 576, "A clean gray hip roof", "Neat ridges and hips are where good work shows.", "A gray shingle roof seen from above"],
  'bare-decking': ["2020/08/IMG_5262.JPG", 960, 720, "Down to the wood", "With the shingles off, we can check every sheet.", "A roof stripped to its wood decking, seen from above"],
  'roof-from-above': ["2020/08/DJI_0018_4-1920x800-1.jpg", 1920, 800, "A repair from above", "A drone shows where the trouble starts and stops.", "A shingle roof being worked on, seen from above"],
  'shingle-drone': ["2020/08/IMG_5258_0.JPG", 960, 720, "Every slope in one view", "We look at each slope, not only the one that leaks.", "A gray shingle roof and a back yard seen from straight above"],
  'two-roofs': ["2020/08/DJI_0055_0-scaled.jpg", 2048, 1535, "Where flat meets sloped", "The joint between two roofs needs the most care.", "A white flat roof meeting a sloped shingle roof, seen from above"],
  'new-underlayment': ["2020/08/thumbnail-474367_0001.jpg", 1024, 576, "Underlayment going down", "This layer keeps water out if a shingle ever lets go.", "Shingles and underlayment being installed on a roof"],
  'battens-tile': ["2021/04/roofing-2.jpg", 1920, 1080, "Battens, then tile", "Each row hangs on the strip of wood behind it.", "Dark roof tiles laid halfway across wood battens"],
  'nailing-shingles': ["2021/04/ROOF-REPLACEMENT-1.jpg", 1920, 1080, "Nailed by hand and eye", "Shingles hold when the nails sit in the right line.", "A roofer fastening gray shingles with a nail gun"],
  'new-sheets': ["2021/04/ROOF-REPLACEMENT-5.jpg", 1920, 1080, "Fresh sheets of wood", "New decking goes in where the old wood has gone soft.", "Two roofers replacing roof decking, seen from above"],
  'laying-tile': ["2021/04/ROOF-REPLACEMENT-2.jpg", 1920, 1080, "Row by row", "Tile is lifted, placed and checked one piece at a time.", "A roofer in a blue helmet laying orange roof tiles"],
  'decking-patched': ["2021/04/ROOF-REPLACEMENT.jpg", 1920, 1080, "Decking made good", "We cover the wood only once it is sound.", "A roof stripped to decking with new sheets in place"],
  'tear-off': ["2021/01/photo_2021-01-29_15-04-09.jpg", 960, 720, "A roof with many corners", "Hips, valleys and corners all count in a quote.", "A house with its roof partly stripped, seen from above"],
  'half-stripped': ["2020/08/DJI_0013_1-scaled.jpg", 2048, 1535, "Half way there", "Materials wait on the roof while the wood is checked.", "A cream house with bare roof decking and stacked materials"],
  'setting-shingle': ["2021/04/roofing-3.jpg", 1920, 1080, "Set and pressed", "Every shingle covers the nails of the one below.", "Gloved hands setting a gray shingle in place"],
  'clay-tile-hand': ["2021/04/roofing-5.jpg", 1920, 1080, "Clay tile, one at a time", "A cracked tile can come out without taking the rest.", "Gloved hands placing an orange clay tile"],
  'dark-tile': ["2021/04/roofing-1.jpg", 1920, 1080, "Tile around a chimney", "The metal at a chimney matters as much as the tile.", "Dark roof tiles being installed around a chimney"],
  'apartment-work': ["2021/03/Apartment_Roof_Replacement_1.jpg", 960, 720, "A crew on a large roof", "On a big roof we work in sections.", "A crew at work on the flat roof of an apartment building, seen from above"],
  'apartment-roof': ["2021/03/Apartment_Roof_Replacement_5.jpg", 1280, 960, "One building, one long roof", "Vents, drains and edges are planned as one job.", "A white apartment building with a flat roof, seen from the air"],
  'white-bungalow': ["2021/01/exterior-house-paint-home.png", 1920, 1080, "A house on a raised base", "The space under the floor is where we begin.", "A white home with lap siding, a brick chimney and steps to the front door"],
  'commercial-shingles': ["2020/12/roof-installation-in-progress.png", 1920, 1080, "Bundles laid out", "Shingles are set out first so the work can keep moving.", "Shingle bundles spread across a long roof while a crew works"],
  'spanish-tile': ["2021/04/IMG_0559-scaled.jpg", 2048, 1536, "Clay tile and white walls", "A short run of tile gives the whole house its character.", "A white Spanish-style home with a clay tile roof and flowers in front"],
  'tile-solar': ["2021/04/solar-panel-roofing-square.jpg", 500, 500, "Panels over tile", "Tile roofs can carry panels too, with the right mounts.", "Solar panels on an orange tile roof"],
  'tree-on-chimney': ["2021/04/STORM-DAMAGE-ROOF-REPAIR.jpg", 1920, 1080, "A tree on the roof", "Keep clear and call us; the damage often runs further than it looks.", "A fallen tree resting on a house roof beside a brick chimney"],
  'flat-roof-units': ["2020/08/DJI_0023_2-scaled.jpg", 2048, 1535, "Around the equipment", "Water collects where units and pipes come through.", "A long flat roof with vents and rooftop equipment"],
  'hillside-roof': ["2020/08/DJI_0017_3-scaled.jpg", 2048, 1535, "A hillside home", "The blue cover keeps the rain out until the work is done.", "A hillside home with a roof under repair and a blue tarp"],
  'tree-on-house': ["2021/04/STORM-DAMAGE-ROOF-REPAIR-3.jpg", 1920, 1080, "After the storm", "Take photos from the ground before anything is moved.", "A large tree fallen against a yellow two-story home"],
  'missing-tiles': ["2021/04/STORM-DAMAGE-ROOF-REPAIR-4.jpg", 1920, 1080, "Missing tiles", "A gap this size lets water straight in.", "A red tile roof with several tiles missing"],
  'uprooted-tree': ["2021/04/STORM-DAMAGE-ROOF-REPAIR-5.jpg", 1920, 1080, "Roots and all", "After a storm we check the ground side of the house too.", "An uprooted tree across a sidewalk on a residential street"],
  'cracked-wall': ["2021/04/cracked-brick-building-square.jpg", 500, 500, "Cracks from the corners", "Cracks often start at the corner of a window.", "A tan wall with wide cracks around a window"],
  'branch-on-roof': ["2021/04/WIND-DAMAGE-ROOF-REPAIR-4.jpg", 1920, 1080, "A limb across the ridge", "We check the framing under a hit like this, not only the shingles.", "A large limb fallen across the roof of a white house"],
  'lifted-metal': ["2021/04/WIND-DAMAGE-ROOF-REPAIR-2.jpg", 1920, 1080, "Lifted at the edge", "Wind gets under a loose edge first.", "A corrugated panel lifted from a red metal roof"],
  'torn-ridge': ["2021/04/WIND-DAMAGE-ROOF-REPAIR-1.jpg", 1920, 1080, "A torn ridge", "The ridge takes the wind from both sides.", "Torn material at the ridge of a red roof among trees"],
  'torn-shingles': ["2021/04/WIND-DAMAGE-ROOF-REPAIR.jpg", 1920, 1080, "Shingles torn back", "Bare spots need covering before the next rain.", "Dark shingles torn away, showing the wood beneath"],
  'lifting-shingle': ["2020/12/roof-repair.png", 1920, 1080, "Lift, look, replace", "We lift the shingles around a leak to find where it starts.", "Hands lifting an asphalt shingle to repair the roof beneath"],
  'worn-spot': ["2020/12/tile-roof-leak.png", 1920, 1080, "A small worn spot", "A leak can start with something this small.", "A finger pointing to a damaged spot on a brown shingle"],
  'curling-shingles': ["2020/09/old-asphalt-shingles.jpg", 1919, 1440, "Curled edges", "Edges that lift are a sign of age.", "Old dark shingles with curled edges and fallen leaves"],
  'cracked-shingles': ["2020/09/cracked-shingles.jpg", 1181, 886, "Cracks across the shingles", "One crack is a repair; many are a conversation.", "Gray shingles with cracks across several rows"],
  'chimney-flashing': ["2020/12/damaged-chimney-flashing.png", 1920, 1080, "Beside the chimney", "Damage here often shows up as a stain indoors.", "Damaged shingles beside a stone chimney"],
  'painter-on-lift': ["2020/08/Commercial-Exterior-painters-1024x683-1.jpg", 1024, 683, "Up on the lift", "A lift reaches the wall without a scaffold in front of the door.", "A painter on a lift painting a beige commercial building"],
  'apartment-block': ["2020/08/3.-Foam-anf-1st-Elastomeric-commercial-roof.jpeg", 960, 720, "Seen from the street and the air", "A large building is judged by its edges and its color.", "A long apartment building under a cloudy sky, seen from the air"],
  'many-vents': ["2020/08/Webp.net-resizeimage-2-min-1024x767-1.jpg", 1024, 767, "A roof with many openings", "Each vent and hatch is a place to seal.", "A flat roof with many vents, seen from the air"],
  'office-glass': ["2021/05/Commercial-office-building.png", 1920, 1080, "Glass and straight lines", "An office front says a lot before anyone walks in.", "A glass office building under a blue sky"],
};
const OWN = {
  '/lifetime-paint/ room-addition-two-story-home': ["Stucco and wood", "Stucco takes the sun all day, so its coat matters most."],
  '/lifetime-paint/ home-pool-covered-patio-dusk': ["An even evening", "Low light shows every patch, so the coat has to be even."],
  '/lifetime-paint/ full-home-remodeling-drone': ["White, all the way round", "Each side of a house gets a different share of sun."],
  '/exterior-painting/ full-home-remodeling-drone': ["White with black", "Strong contrast needs a sharp line where the two meet."],
  '/earthquake-retrofitting/ foundation-repair': ["Check the concrete first", "Bolts are only as good as the foundation they go into."],
  '/earthquake-retrofitting/ wood-clad-two-story-home': ["Two floors to hold", "A second story puts more weight above the foundation."],
  '/earthquake-retrofitting/ sage-ranch': ["A single-story ranch", "We check how a long, low house is held to its concrete."],
  '/earthquake-retrofitting/ full-home-remodeling-drone': ["Everything rests on it", "The roof, the walls and the rooms all stand on the foundation."],
  '/earthquake-retrofitting/ green-craftsman-porch': ["A home with a porch", "Many older homes sit on a raised floor."],
  '/pavers-and-cement/ backyard-pergola-lawn-fire-pit': ["Paving meets lawn", "A clean edge keeps the grass out and the pavers in."],
  '/pavers-and-cement/ adu-backyard-patio-olive-tree': ["Up to the door", "A level patio lets the doors open straight onto it."],
  '/patio-covers/ ranch-home-pavers-pool-pergola': ["Pavers, pool and pergola", "The paving, the posts and the shade are planned together."],
  '/patio-covers/ cedar-metal-pavilion-pool-deck': ["A roof that reaches out", "A deep overhang shades the deck beside the glass."],
  '/solar-panel/ full-home-remodeling-drone': ["Reading a roof", "From above we can see which slopes get the sun."],
  '/solar-panel/ r:gray-shingles': ["The roof comes first", "We look at the shingles before any panel goes on them."],
  '/commercial-exterior-services/ r:apartment-roof': ["White on every side", "A large building is painted in parts, one side at a time."],
  '/commercial-remodeling/ r:apartment-roof': ["Homes inside a building", "Each apartment is planned along with the ones beside it."],
  '/commercial-remodeling/ covered-deck-outdoor-kitchen': ["Dining outside", "A covered terrace adds tables without adding a room."],
  '/commercial-remodeling/ staircase-gold-pendants': ["A way in to remember", "Stairs and light can do the work of a lobby."],
  '/commercial-remodeling/ r:apartment-block': ["Balconies and frontage", "Shared entries and walkways are part of the plan too."],
  '/adu-garage-conversions/ cedar-metal-pavilion-pool-deck': ["Open on two sides", "Glass on two sides keeps a small home bright."],
  '/kitchen-remodeling/ living-room-skylight-white-kitchen': ["Open to the living room", "A white kitchen can sit in the background of a bigger room."],
};
// path: [title, its accent, photos]; r: marks a photo from SITE
const PAGES = {
  '/roofing/': ["Roofs, close up and from above.", "close up and from above.", 'r:spanish-tile r:two-roofs r:battens-tile r:family-home-tile r:commercial-shingles r:tile-solar'],
  '/roofing/roof-inspections/': ["What we look for on a roof.", "on a roof.", 'r:roof-in-progress r:two-roofs r:curling-shingles r:chimney-flashing r:gray-shingles r:flat-roof-units'],
  '/roofing/roof-repair/': ["Repairs, from the first lift to the last row.", "to the last row.", 'r:lifting-shingle r:bare-decking r:new-underlayment r:roof-from-above r:two-roofs r:shingle-drone'],
  '/roofing/roof-replacement/': ["A new roof, layer by layer.", "layer by layer.", 'r:decking-patched r:half-stripped r:nailing-shingles r:laying-tile r:setting-shingle r:clay-tile-hand'],
  '/roofing/new-roof-installation/': ["New roofs taking shape.", "taking shape.", 'r:dark-tile r:battens-tile r:commercial-shingles r:apartment-roof r:clay-tile-hand r:spanish-tile'],
  '/roofing/storm-damage-roof-repair/': ["What a storm leaves behind.", "leaves behind.", 'r:tree-on-house r:tree-on-chimney r:missing-tiles r:hillside-roof r:uprooted-tree r:flat-roof-units'],
  '/roofing/wind-damage-roof-repair/': ["What wind does to a roof.", "to a roof.", 'r:torn-shingles r:lifted-metal r:branch-on-roof r:torn-ridge r:curling-shingles'],
  '/roofing/roof-leak-repair/': ["Where leaks begin.", "leaks begin.", 'r:chimney-flashing r:worn-spot r:lifting-shingle r:missing-tiles r:two-roofs r:bare-decking'],
  '/roofing/emergency-roof-repair/': ["Damage that can’t wait.", "can’t wait.", 'r:torn-shingles r:branch-on-roof r:missing-tiles r:hillside-roof r:tree-on-chimney'],
  '/roofing/roof-insurance-claim/': ["Damage worth a photo.", "worth a photo.", 'r:branch-on-roof r:torn-shingles r:cracked-shingles r:tree-on-house r:worn-spot r:lifted-metal'],
  '/roofing/accurate-roof-quote/': ["What goes into a roof quote.", "a roof quote.", 'r:roof-in-progress r:tear-off r:new-sheets r:decking-patched r:setting-shingle r:gray-shingles'],
  '/residential-remodeling/': ["Whole homes, room by room.", "room by room.", 'hillside-home-pool-bay-view-dusk kitchen-cream-marble-island-garden-doors stone-wood-home-desert-garden bathroom-brick-wall-black-marble-double-vanity whole-home-remodel-living-room-kitchen staircase-oak-black-railing full-home-remodeling-drone living-room-kitchen-vaulted kitchen-oak-island-skylights'],
  '/room-additions/': ["Rooms worth adding.", "worth adding.", 'kitchen-cream-marble-island-garden-doors room-addition-two-story-home living-room-open-to-deck living-room-skylight-garden-window home-pool-fire-pit-dusk living-room-tall-black-windows living-room-skylight-white-kitchen'],
  '/adu-garage-conversions/': ["Small homes, beautifully made.", "beautifully made.", 'adu-detached-charcoal-siding-sloped-roof adu-detached-white-stucco-stone-cedar adu-detached-dark-wood-folding-doors adu-metal-roof-front-door-garden adu-backyard-patio-olive-tree adu-backyard-wood-stucco adu-pergola backyard-studio-wood-black-metal cedar-metal-pavilion-pool-deck'],
  '/kitchen-remodeling/': ["Kitchens to linger in.", "to linger in.", 'kitchen-greige-walnut-marble-range-hood kitchen-charcoal-marble-island-linen-curtains kitchen-walnut-bronze-island-steel-doors kitchen-cream-marble-island-garden-doors kitchen-white-shaker-navy-island kitchen-charcoal-marble-island-garden-window kitchen-marble-waterfall-island-dark-oak kitchen-green-cabinets-marble-island kitchen-oak-black-stone-island kitchen-marble-island-skylights kitchen-black-island-garden-windows kitchen-oak-bar-picture-window kitchen-oak-island-skylights living-room-skylight-white-kitchen'],
  '/bathroom-remodeling/': ["Bathrooms with a quiet kind of luxury.", "quiet kind of luxury.", 'bathroom-terracotta-plaster-curved-tile-shower bathroom-brick-wall-black-marble-double-vanity bathroom-dark-slate-tub-glass-shower bathroom-black-tub-floating-vanity bathroom-glass-shower-arabesque-tile-double-vanity bathroom-marble-walk-in-shower-white-vanity bathroom-stone-wall-tub-glass-shower bathroom-walnut-double-vanity-marble bathroom-remodel-tub-walk-in-shower bathroom-oak-vanity-marble-glass-shower-tub bathroom-remodeling-vanity'],
  '/lifetime-paint/': ["Walls worth protecting.", "worth protecting.", 'room-addition-two-story-home home-pool-covered-patio-dusk full-home-remodeling-drone sage-ranch green-craftsman-porch stucco-at-dusk charcoal-siding-home-backyard'],
  '/exterior-painting/': ["Color, from the street.", "from the street.", 'black-siding-home-wood-garage lifetime-paint sage-ranch charcoal-siding-home-backyard green-craftsman-porch full-home-remodeling-drone stucco-at-dusk'],
  '/window-replacement/': ["Rooms made by their windows.", "their windows.", 'hillside-home-pool-bay-view-dusk kitchen-charcoal-marble-island-garden-window window-replacement living-room-tall-black-windows kitchen-black-island-garden-windows living-room-skylight-garden-window wood-clad-home-pool-glass-doors staircase-oak-black-railing'],
  '/earthquake-retrofitting/': ["The homes, and what holds them up.", "what holds them up.", 'green-craftsman-porch retrofit-post-and-beam wood-clad-two-story-home foundation-repair sage-ranch full-home-remodeling-drone'],
  '/foundation-repair/': ["What we see at the base of a house.", "the base of a house.", 'foundation-repair r:cracked-wall retrofit-post-and-beam r:white-bungalow r:porch-steps'],
  '/patio-covers/': ["Shade, made to stay under.", "to stay under.", 'backyard-pergola-lawn-fire-pit covered-deck-outdoor-kitchen ranch-home-pavers-pool-pergola home-pool-covered-patio-dusk adu-pergola cedar-metal-pavilion-pool-deck living-room-open-to-deck'],
  '/pavers-and-cement/': ["Ground worth walking on.", "walking on.", 'paver-driveway paver-patio patio-pergola-fire-pit-sunset adu-backyard-patio-olive-tree backyard-pergola-lawn-fire-pit'],
  '/solar-panel/': ["Panels that suit the roof.", "suit the roof.", 'solar-panel-home solar-panel-aerial r:tile-solar full-home-remodeling-drone r:gray-shingles'],
  '/siding-replacement/': ["Walls with clean lines.", "clean lines.", 'stone-wood-home-desert-garden wood-clad-home-driveway-sports-car charcoal-siding-home-pool wood-clad-two-story-home r:white-bungalow cedar-entry charcoal-siding-home-backyard r:yellow-lap-siding wood-clad-home-pool-glass-doors'],
  '/commercial-exterior-services/': ["Buildings people notice.", "people notice.", 'r:painter-on-lift r:office-glass r:apartment-block r:apartment-roof'],
  '/commercial-roofing-services/': ["Large roofs, seen from the air.", "seen from the air.", 'r:apartment-roof r:flat-roof-units r:apartment-work r:commercial-shingles r:flat-behind-tile r:many-vents'],
  '/commercial-remodeling/': ["Places people come back to.", "come back to.", 'r:office-glass staircase-gold-pendants r:apartment-roof covered-deck-outdoor-kitchen r:apartment-block'],
};

const BY_NAME = Object.fromEntries(GALLERY_PHOTOS.map((p) => [p.src.slice(8, -5), p]));
function photo(path, key) {
  const own = OWN[`${path} ${key}`];
  if (key.startsWith('r:')) {
    const [file, w, h, title, text, alt] = SITE[key.slice(2)];
    return { src: `${UPLOADS}/${file}`, w, h, alt, title: own?.[0] ?? title, text: own?.[1] ?? text };
  }
  const { w, h, alt } = BY_NAME[key] ?? EXTRA[key];
  const [title, text] = own ?? LINES[key];
  return { src: `/images/${key}.webp`, w, h, alt, title, text };
}

// A photo by name for the page heroes (data/heroSlides.js): its address and alt text
export function heroPhoto(key) {
  if (key.startsWith('r:')) return { src: `${UPLOADS}/${SITE[key.slice(2)][0]}`, alt: SITE[key.slice(2)][5] };
  return { src: `/images/${key}.webp`, alt: (BY_NAME[key] ?? EXTRA[key]).alt };
}

export const SERVICE_GALLERY = {
  badge: 'Gallery',
  note: 'We chose these photos to show ideas and the kind of work involved. They aren’t all homes we’ve worked on.',
  link: 'See the full gallery',
};
export function serviceGallery(path) {
  const page = PAGES[path];
  return page ? { title: page[0], accent: page[1], photos: page[2].split(' ').map((k) => photo(path, k)) } : null;
}
