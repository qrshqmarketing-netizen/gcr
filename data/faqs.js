// Frequently asked questions for the service pages (owner, December 18 2026: "add faqs to pages"). Three per page, answered only with facts
// the page itself (or the home page FAQs) already states: no prices, lifespans, timelines beyond what the page says, or warranty terms.
// Questions follow the phrases people search. Rendered after the page text by ContentPage (components/SubPage.jsx) and repeated in the
// page's FAQPage structured data (app/[...slug]/page.js), so the two always match.
export const PAGE_FAQS = {
  '/roofing/': [
    { q: 'Do you work on both residential and commercial roofs?', a: 'Yes. We repair, replace and install roofs on homes, and we take on commercial roofing as well. Flat roofs on homes and commercial buildings use CertainTeed systems.' },
    { q: 'Which roofing materials do you install on homes?', a: 'Asphalt shingles and tile, with products from CertainTeed and Owens Corning. Your project manager compares the two with you during a free estimate.' },
    { q: 'Are you a licensed roof contractor?', a: 'Yes. We hold a C-39 roofing license along with a General B and a C-33 painting license under CSLB #1011228, and we are bonded and insured.' },
  ],
  '/roofing/roof-inspections/': [
    { q: 'How often should a roof be inspected?', a: 'The National Roofing Contractors Association suggests checking your own roof twice a year and having a professional inspect it as well.' },
    { q: 'What do I get after a roof inspection?', a: 'A detailed report on the condition of your roof, the repairs or replacement we recommend, and the parts of the roof to keep an eye on.' },
    { q: 'Do you inspect commercial roofs?', a: 'Yes. We inspect roofs for homeowners and for commercial property owners.' },
  ],
  '/roofing/roof-repair/': [
    { q: 'Can my roof be repaired instead of replaced?', a: 'Often it can. We weigh the age of the roof, how far the damage has spread and how often it has needed work, then explain what we recommend and why.' },
    { q: 'What roof problems do you repair?', a: 'Missing or cracked shingles and tiles, damaged flashing, gutters, active leaks, poor ventilation and drainage, badly sealed skylights and problems left by a poor installation.' },
    { q: 'Is the roof repair estimate free?', a: 'Yes. Call us or fill out the estimate form, and we will set up a visit to look at your roof.' },
  ],
  '/roofing/roof-replacement/': [
    { q: 'When is it time to replace a roof instead of repairing it?', a: 'When the roof is past 20 years old, needs repairs every year, has mold in the attic or rot in the decking. A free inspection tells you which applies to yours.' },
    { q: 'What happens when you replace a roof?', a: 'We tear off the old roofing, check and repair the decking, lay new underlayment and install the new shingles or tile.' },
    { q: 'Which materials can I choose for my new roof?', a: 'Asphalt shingles or tile, made by CertainTeed or Owens Corning. Shingles keep the budget in check, while tile costs more up front and lasts much longer.' },
  ],
  '/roofing/new-roof-installation/': [
    { q: 'What are the steps of a new roof installation?', a: 'We take off the old roof, repair or replace the decking where needed, lay the underlayment, install the shingles or tile and finish with flashing.' },
    { q: 'What if the decking under my old roof is damaged?', a: 'Your project manager checks for it during the estimate. If damage only shows once the old roof is off, we replace the damaged decking and tell you as the work goes.' },
    { q: 'Do you install new roofs on businesses?', a: 'Yes. We install new roofs on homes and on commercial buildings.' },
  ],
  '/roofing/storm-damage-roof-repair/': [
    { q: 'How can I tell if a storm damaged my roof?', a: 'Look for damp spots or daylight in the attic, a heavy buildup of shingle granules in the gutters and missing shingles you can see from the ground.' },
    { q: 'Should I climb onto my roof after a storm?', a: 'Check as much as you can from the ground. Climbing onto a roof is a job for people with the right training, and only once the roof has dried out.' },
    { q: 'Does storm damage mean I need a new roof?', a: 'Not always. Depending on what we find, it may be a repair to the damaged area, or a full replacement if the storm did widespread damage to an older roof.' },
  ],
  '/roofing/wind-damage-roof-repair/': [
    { q: 'What does wind damage on a roof look like?', a: 'Missing or curled shingles, moisture or daylight in the attic and a damaged or leaning chimney are the main signs.' },
    { q: 'Can moderate wind damage a roof?', a: 'Yes. Even winds of 45 to 57 mph can blow off shingles that are already loose, and they can find a weak spot on an older roof.' },
    { q: 'Do you offer free wind damage estimates?', a: 'Yes. Phone us or request an estimate online.' },
  ],
  '/roofing/roof-leak-repair/': [
    { q: 'Where do roof leaks usually start?', a: 'Worn-out roofing, missing or broken shingles and tiles, damaged flashing, clogged gutters, badly sealed valleys, damaged vent boots, poorly sealed skylights and damaged chimneys.' },
    { q: 'Is a ceiling stain always a roof leak?', a: 'No. Leaking pipes are the leading cause of indoor flooding, but stains that show up after heavy rain point to the roof. Either way, have it checked promptly.' },
    { q: 'How do you fix a roof leak for good?', a: 'We find where the water is getting in and repair that cause, not just the spot where the stain appears.' },
  ],
  '/roofing/emergency-roof-repair/': [
    { q: 'What counts as an emergency roof repair?', a: 'Shingles torn off by wind, cracked shingles or broken tiles that let water through, and a sudden leak.' },
    { q: 'Why shouldn’t I wait to repair roof damage?', a: 'Every rain or gust after the damage gives water another way in, and an opening in the roof rarely stays the same size.' },
    { q: 'Which parts of the roof can you repair?', a: 'Every part, from shingles and tiles to the flashing, gutters, underlayment and decking.' },
  ],
  '/roofing/roof-insurance-claim/': [
    { q: 'Can a roofing contractor help with my insurance claim?', a: 'Yes. We inspect and document the damage, help with the paperwork and give you an itemized repair estimate to send to your insurer.' },
    { q: 'Do you decide what my insurance covers?', a: 'No. What is covered, and how much, is up to your insurance company and your policy. We give you accurate information about the damage and the repair.' },
    { q: 'What should I do right after roof damage?', a: 'Photograph what you can see from the ground and inside the house, note the date of the storm and stay off the roof. Then call your insurer and call us for an assessment.' },
  ],
  '/roofing/accurate-roof-quote/': [
    { q: 'What affects the price of a roof?', a: 'The size of the roof, the material you choose, the condition of the existing roof and decking, and whether a repair or a replacement fits the job.' },
    { q: 'Does your roof quote have hidden fees?', a: 'No. The quote is itemized with all prices up front. If something changes once the old roof is off, your project manager tells you as the work progresses.' },
    { q: 'Is the roof quote free?', a: 'Yes. A project manager visits, inspects your roof and puts the quote together at no charge.' },
  ],
  '/residential-remodeling/': [
    { q: 'Do you do kitchen remodeling as part of a whole-home remodel?', a: 'Yes. Kitchens and bathrooms usually come first, because they hold most of the plumbing, wiring and ventilation that shape the rest of the plan.' },
    { q: 'Do you handle the design, permits and inspections?', a: 'Yes. We handle the design, the plans and permits, the construction and the city’s inspections, so the whole remodel runs through one contractor.' },
    { q: 'Do you offer financing for a home remodel?', a: 'Yes. Financing lets you start now and pay over time. Bring it up during your free estimate and we will go through the options.' },
  ],
  '/room-additions/': [
    { q: 'Do I need a permit for a home addition?', a: 'Yes. We prepare the plans and apply for the permits your city requires, and we check early how close the addition can sit to the property lines.' },
    { q: 'Will the addition match the rest of my house?', a: 'That is the goal. We match the roofline, siding or stucco, windows and trim outside, and the floor height, doors and paint inside.' },
    { q: 'Can we stay home while the addition is built?', a: 'Usually. The wall into the house opens near the end, so most of the work happens outside your living space.' },
  ],
  '/adu-garage-conversions/': [
    { q: 'Should I convert my garage or build a detached ADU?', a: 'A garage conversion starts with walls, a roof and a floor already in place. A detached ADU is built new, which gives you more freedom over size and layout and lets you keep the garage.' },
    { q: 'Do you handle the permits for an ADU?', a: 'Yes. We prepare the drawings and handle the permit application, and your project manager keeps you updated during the city’s plan review.' },
    { q: 'Can an ADU have its own entrance?', a: 'Yes. We plan the route from the street to a private front door and look at where the windows face, so both households have privacy.' },
  ],
  '/kitchen-remodeling/': [
    { q: 'Do you remodel kitchens on their own, or only as part of a full home remodel?', a: 'Both. We take on kitchen remodels on their own, and we can plan the kitchen together with the bathrooms and living spaces when you are remodeling more of the house.' },
    { q: 'Do you handle the permits for a kitchen remodel?', a: 'Yes. We check what your city requires, prepare the plans, apply for the permits and arrange the inspections.' },
    { q: 'Is the kitchen remodel estimate free?', a: 'Yes. We visit your home, measure the kitchen and talk through what you want before we price the work.' },
  ],
  '/bathroom-remodeling/': [
    { q: 'Can you replace a tub with a walk-in shower?', a: 'Yes. We remove the tub, waterproof the new shower and slope its floor to the drain. If it is the only tub in the house, we talk through who still needs one first.' },
    { q: 'Do you handle the permits for a bathroom remodel?', a: 'Yes. We check what your city requires, prepare the plans, apply for the permits and arrange the inspections of the plumbing and wiring.' },
    { q: 'Who runs my bathroom remodel day to day?', a: 'Your project manager. They meet you for the estimate, explain the plan and keep you posted until the final walkthrough.' },
  ],
  '/lifetime-paint/': [
    { q: 'What is Cool Life lifetime paint?', a: 'A thick, elastic exterior coating that reflects the sun’s UV rays. It is made locally and applied only by installers with factory training.' },
    { q: 'Does reflective exterior paint keep a house cooler?', a: 'It helps. Because UV rays are reflected instead of absorbed, the walls take in less heat and the rooms behind them can stay cooler for longer.' },
    { q: 'Can I finance lifetime paint?', a: 'Yes. Your quote lists materials, application and cleanup up front, and financing lets you spread out the cost.' },
  ],
  '/exterior-painting/': [
    { q: 'What paint do you use for exterior house painting?', a: 'We recommend Cool Life coating and Dunn-Edwards paints, both made to stand up to the weather.' },
    { q: 'Do you prime the whole house?', a: 'Yes. We apply a full primer coat to the whole house, not only the bare spots, so the topcoat bonds evenly.' },
    { q: 'What happens if the painters find damaged wood?', a: 'As a licensed General B contractor, we repair or replace damaged wood on the spot instead of handing it off, and keep the project moving.' },
  ],
  '/window-replacement/': [
    { q: 'Which window brands do you install?', a: 'Milgard, Crystal and Value Windows. If you have another style in mind, our window specialists are glad to talk it through.' },
    { q: 'Can I replace windows during another remodel?', a: 'Yes. We fit the window work into the larger schedule, and if windows are the only job, we can begin right away.' },
    { q: 'How long does window replacement take?', a: 'It depends on how many windows you are replacing and what type they are. A project manager gives you an estimated timeline once we know.' },
  ],
  '/earthquake-retrofitting/': [
    { q: 'Does my house need an earthquake retrofit?', a: 'Many homes, especially those built before 1985, were built without a secure connection to their foundations. We inspect yours to find the weak points.' },
    { q: 'What does foundation retrofitting involve?', a: 'We assess the foundation, bolt the house to it with specialized tools, then fill cracks and add posts where they are needed.' },
    { q: 'How long does a seismic retrofit take?', a: 'Many retrofits take only a few days.' },
  ],
  '/patio-covers/': [
    { q: 'What types of patio covers do you build?', a: 'Solid Alumawood, insulated and lattice covers. We build carports the same way.' },
    { q: 'Can I add lights and a ceiling fan to a patio cover?', a: 'Yes, with an insulated cover, which is built to take electrical fittings.' },
    { q: 'Do you handle the permits for a patio cover?', a: 'Yes. We take care of the design, permits, construction and cleanup, and many covers are finished within a few days.' },
  ],
  '/pavers-and-cement/': [
    { q: 'Which pavers do you install?', a: 'Angelus Paving Stones, in many colors and styles to match your house.' },
    { q: 'Where can I use pavers?', a: 'Most of our projects are driveways, walkways and patios.' },
    { q: 'Do pavers need much maintenance?', a: 'Very little. Paving stones resist cracking and chipping, and proper ground preparation helps them last.' },
  ],
  '/solar-panel/': [
    { q: 'Can solar panels power my home during an outage?', a: 'With a Tesla Powerwall storing your panels’ energy, your solar system can keep your home running during a grid outage.' },
    { q: 'Do solar panels need maintenance?', a: 'Very little. A cleaning two or three times a year is usually all it takes.' },
    { q: 'Are there rebates or financing for solar?', a: 'Rebates and incentives can lower the cost of a new system, and we offer several financing options.' },
  ],
  '/foundation-repair/': [
    { q: 'What are the signs of foundation problems?', a: 'Large zig-zag cracks in the foundation or interior walls, doors out of square with cracks above them, floors that drop over an inch or two across 15 feet, and separated expansion joints.' },
    { q: 'Are hairline cracks in a foundation a problem?', a: 'Usually not. Large cracks that run in a zig-zag pattern are the ones that deserve a closer look.' },
    { q: 'Should I have my foundation checked after an earthquake?', a: 'Yes, after a significant quake. Ask us about foundation retrofitting too, which bolts the house to its foundation.' },
  ],
  '/siding-replacement/': [
    { q: 'Can damaged siding be repaired instead of replaced?', a: 'Stucco can be patched. A damaged vinyl panel can’t, so the whole panel is replaced. A project manager checks yours during a free estimate.' },
    { q: 'Is vinyl or stucco siding better?', a: 'Vinyl is affordable and needs little care. Stucco resists fire and water and seals better as one continuous surface, but strong shaking can crack it.' },
    { q: 'How do I maintain vinyl siding?', a: 'A pressure wash once a year keeps dirt and grime from building up.' },
  ],
  '/commercial-exterior-services/': [
    { q: 'Can you paint an occupied apartment building?', a: 'Yes. We tell tenants the schedule and what we plan each day, and keep the owner or manager informed at every stage.' },
    { q: 'What paint do you use on commercial buildings?', a: 'Most of our commercial projects use Dunn-Edwards, and we also recommend Cool Life.' },
    { q: 'Do you protect the area around the building?', a: 'Yes. Our crews protect landscaping, parked vehicles, signs and nearby structures while we work.' },
  ],
  '/commercial-roofing-services/': [
    { q: 'How often should a commercial roof be inspected?', a: 'We recommend twice a year. After each visit you get a full report on the roof’s condition and the work you are likely to need.' },
    { q: 'Which commercial roofing systems do you install?', a: 'CertainTeed systems, including TPO/PVC single-ply, roll shingle, polyurethane foam and elastomeric, acrylic and silicone coatings.' },
    { q: 'Do you offer commercial roof maintenance?', a: 'Yes. Scheduled maintenance programs help your roof last longer.' },
  ],
  '/commercial-remodeling/': [
    { q: 'What kinds of commercial spaces do you remodel?', a: 'Offices, restaurants, bars, hotels and apartment complexes.' },
    { q: 'Can you add units to an apartment building?', a: 'Adding onto an existing building can create more units. We have renovated apartment buildings before and can help you plan an expansion.' },
    { q: 'Is the commercial remodeling estimate free?', a: 'Yes. We talk through your goals, look at the space and give you a free estimate for the project.' },
  ],
};
