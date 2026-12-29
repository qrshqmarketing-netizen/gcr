// Frequently asked questions for the service pages (owner, December 18 2026: "add faqs to pages"). Three per page, answered only with facts
// the page itself (or the home page FAQs) already states: no prices, lifespans, timelines beyond what the page says, or warranty terms.
// Questions follow the phrases people search. Rendered after the page text by ContentPage (components/SubPage.jsx) and repeated in the
// page's FAQPage structured data (app/[...slug]/page.js), so the two always match.
export const PAGE_FAQS = {
  '/roofing/': [
    { q: 'Do you work on both residential and commercial roofs?', a: 'Yes. We repair, replace and install roofs on homes, and we take on commercial roofing as well. On flat roofs, for homes and commercial buildings alike, we install CertainTeed systems.' },
    { q: 'Which roofing materials do you install on homes?', a: 'We install asphalt shingles and tile, with products from CertainTeed and Owens Corning. Our project manager compares the two with you during a free consultation.' },
    { q: 'What is a tile lift and relay?', a: 'We lift your clay tiles off, replace the worn underlayment and any rotted wood, then set the same tiles back. Broken tiles get a match. It suits a roof whose tile is still good but whose underlayment isn’t.' },
    { q: 'What does a new roof cost?', a: 'It depends on the size of the roof, the material, and the condition of the roof and the layers under it. After a free consultation we list every cost up front, with no hidden fees.' },
    { q: 'How long does a roof replacement take?', a: 'It depends on the size of the roof, the weather and how much wood needs replacing. Your project manager gives you a timeline that fits your house and keeps you posted if we find rot.' },
    { q: 'Are you a licensed roof contractor?', a: 'Yes. Golden City Remodeling holds a C-39 roofing license along with a General B and a C-33 painting license under CSLB #1011228, and we are bonded and insured.' },
  ],
  '/residential-remodeling/': [
    { q: 'Do you do kitchen remodeling as part of a whole-home remodel?', a: 'Yes. We usually start with the kitchen and bathrooms, because they hold most of the plumbing, wiring and ventilation that shape the rest of the plan.' },
    { q: 'Do you handle the design, permits and inspections?', a: 'Yes. We handle the design, the plans and permits, the construction and the city’s inspections, so the whole remodel runs through one contractor.' },
    { q: 'Can we stay home during a whole-home remodel?', a: 'Often, for part of it. We map out when you’ll lose access to your kitchen, bathrooms and entrances. If the only bathroom needs work or the whole house will be open at once, we talk through a temporary move with you before you settle on a schedule.' },
    { q: 'What changes the cost of a whole-home remodel?', a: 'The work, more than the square footage. Moving a sink, a toilet or a wall adds plumbing, wiring and framing, while keeping them where they are leaves more of the budget for finishes. We go over each choice with you and write the estimate after we visit.' },
    { q: 'Can you take out a wall to open up the kitchen?', a: 'Often, yes. We check what the wall carries and what runs inside it first. If it holds up part of the house, a beam has to take over that load, so we include it in the plans and the permit.' },
    { q: 'Do you offer financing for a home remodel?', a: 'Yes. We offer financing so you can start now and pay over time. Bring it up during your free consultation and we’ll go through the options with you.' },
  ],
  '/room-additions/': [
    { q: 'Do I need a permit for a home addition?', a: 'Yes. We prepare the plans and apply for the permits your city requires, and we check early how close the addition can sit to the property lines.' },
    { q: 'Will the addition match the rest of my house?', a: 'That is our goal. We match the roofline, siding or stucco, windows and trim outside, and the floor height, doors and paint inside.' },
    { q: 'What is the difference between a bump-out and a room addition?', a: 'A bump-out pushes one wall of an existing room outward, so that room gets bigger. A full room addition is a new room with its own foundation and roof, joined to the house by a new doorway. We look at both on your lot.' },
    { q: 'What affects the price of a room addition?', a: 'Mostly the work inside it. A bathroom costs more to build than a bedroom of the same size, because of the plumbing. We also look at how far the pipes travel, where the foundation meets the house and whether windows or doors have to move.' },
    { q: 'Should we add a room or remodel the space we have?', a: 'We start with the rooms you already have. If one sits empty, a remodel may be enough. If every room is in use, we look at where an addition could fit and how much yard you want to keep.' },
    { q: 'Can we stay home while the addition is built?', a: 'Usually. We open the wall into the house near the end, so most of the work happens outside your living space.' },
  ],
  '/adu-garage-conversions/': [
    { q: 'Should I convert my garage or build a detached ADU?', a: 'We compare both with you. A garage conversion starts with walls, a roof and a floor already in place. A detached ADU is built new, which gives you more freedom over size and layout and lets you keep the garage.' },
    { q: 'Do you handle the permits for an ADU?', a: 'Yes. We prepare the drawings and handle the permit application, and our project manager keeps you updated during the city’s plan review.' },
    { q: 'What are the types of ADU?', a: 'There are four common ones: a detached ADU in the back yard, an attached ADU built onto the house, a garage conversion, and a junior ADU made from space inside the house. Your city’s rules decide which ones your lot allows and how large each can be.' },
    { q: 'What affects the cost of a garage conversion?', a: 'Mostly the garage itself. We check the floor level, the condition of the structure and the distance to water, sewer and electrical connections. A bathroom close to existing plumbing can mean less floor to open.' },
    { q: 'Will my electrical panel handle an ADU?', a: 'It depends on the panel. Before the floor plan is final, we check whether it can carry a second kitchen and bathroom, and how far new lines would need to travel.' },
    { q: 'Can an ADU have its own entrance?', a: 'Yes. We plan the route from the street to a private front door and look at where the windows face, so both households have privacy.' },
  ],
  '/kitchen-remodeling/': [
    { q: 'Do you remodel kitchens on their own, or only as part of a full home remodel?', a: 'Both. We remodel kitchens on their own, and we also plan the kitchen together with the bathrooms and living spaces when you are remodeling more of the house.' },
    { q: 'Do you handle the permits for a kitchen remodel?', a: 'Yes. We check what your city requires, then we prepare the plans, apply for the permits and arrange the inspections.' },
    { q: 'Can I move the sink or the range?', a: 'Often, yes. Moving the sink to an island means new water and drain lines under the floor. Moving the range can mean a new gas line or circuit and a new route for the hood to vent outside. We show you what each move involves before you decide.' },
    { q: 'Can I use my kitchen during the remodel?', a: 'Not for all of it. We tell you ahead of time which part of the work takes the kitchen out of use, and which days the water or power will be off, so you can set up a small kitchen elsewhere in the house.' },
    { q: 'What should I choose first for a kitchen remodel?', a: 'The appliances. The cabinet sizes, outlets and circuits depend on them, and an induction cooktop or a second oven may need its own circuit.' },
    { q: 'Is the kitchen remodel estimate free?', a: 'Yes. Our team visits your home, measures the kitchen and talks through what you want before we price the work.' },
  ],
  '/bathroom-remodeling/': [
    { q: 'Can you replace a tub with a walk-in shower?', a: 'Yes. Our crew removes the tub, waterproofs the new shower and slopes its floor to the drain. When it is the only tub in the house, we first talk through who still needs one.' },
    { q: 'Do you handle the permits for a bathroom remodel?', a: 'Yes. We check what your city requires, prepare the plans, apply for the permits and arrange the plumbing and wiring inspections.' },
    { q: 'What if I only have one bathroom?', a: 'We put the schedule first. We tell you ahead of time which days the toilet and shower will be out of use, and we talk through the options with you before you settle on a start date.' },
    { q: 'Is shower tile waterproof?', a: 'Not on its own. Water can get past tile and grout, so we install a waterproof membrane behind a new shower and slope the floor to the drain before we tile.' },
    { q: 'Can you make a bathroom easier to use as we get older?', a: 'Yes. We can plan a curbless shower, a wider doorway, a comfort-height toilet and a handheld shower head, and add solid backing in the walls so grab bars can go in now or later.' },
    { q: 'Who runs my bathroom remodel day to day?', a: 'Our project manager, who meets you for the estimate, explains the plan and keeps you posted until the final walkthrough.' },
  ],
  '/landscape-hardscape/': [
    { q: 'What is the difference between landscape and hardscape?', a: 'Landscape is the living part of a yard: trees, beds and lawn. Hardscape is the solid part: patios, paths, walls, steps, driveways and covers. We design and build both.' },
    { q: 'Can I see the design before you build it?', a: 'Yes. We prepare plans and renderings, so you can look at the layout, the stone and the planting and change them before work starts.' },
    { q: 'Do patio covers and walls need a permit?', a: 'Many do. It depends on the size, the height and your city. We check the rules and handle the permits as part of the job.' },
    { q: 'Can you do the yard and the house together?', a: 'Yes. We often look at both on the same visit, so the doors, floor heights and patio line up.' },
  ],
  '/pools/': [
    { q: 'Does a new pool need a permit?', a: 'Yes. Cities review the pool’s location, structure, plumbing, power and safety barrier. We prepare the plans, apply for the permits and arrange the inspections.' },
    { q: 'Can I see the pool before you dig?', a: 'Yes. We show it to you in renderings on a plan of your own lot, so you can compare shapes, tile and stone first.' },
    { q: 'Is my yard big enough for a pool?', a: 'We measure it at the free consultation. Property lines, slopes, trees and buried pipes matter as much as the size, and a small, well-placed pool can work on many lots.' },
    { q: 'Can you build the deck and garden too?', a: 'Yes. We plan the deck, shade, lighting and planting with the pool, so the whole yard is finished as one project.' },
  ],
};
