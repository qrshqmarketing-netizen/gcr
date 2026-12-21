// Frequently asked questions for the service pages (owner, December 18 2026: "add faqs to pages"). Three per page, answered only with facts
// the page itself (or the home page FAQs) already states: no prices, lifespans, timelines beyond what the page says, or warranty terms.
// Questions follow the phrases people search. Rendered after the page text by ContentPage (components/SubPage.jsx) and repeated in the
// page's FAQPage structured data (app/[...slug]/page.js), so the two always match.
export const PAGE_FAQS = {
  '/roofing/': [
    { q: 'Do you work on both residential and commercial roofs?', a: 'Yes. We repair, replace and install roofs on homes, and we take on commercial roofing as well. On flat roofs, for homes and commercial buildings alike, we install CertainTeed systems.' },
    { q: 'Which roofing materials do you install on homes?', a: 'We install asphalt shingles and tile, with products from CertainTeed and Owens Corning. Our project manager compares the two with you during a free estimate.' },
    { q: 'Are you a licensed roof contractor?', a: 'Yes. Golden City Remodeling holds a C-39 roofing license along with a General B and a C-33 painting license under CSLB #1011228, and we are bonded and insured.' },
  ],
  '/roofing/roof-inspections/': [
    { q: 'How often should a roof be inspected?', a: 'We recommend what the National Roofing Contractors Association suggests: check your own roof twice a year and have a professional inspect it as well.' },
    { q: 'What do I get after a roof inspection?', a: 'We give you a detailed report on the condition of your roof, the repairs or replacement we recommend, and the parts of the roof to keep an eye on.' },
    { q: 'Do you inspect commercial roofs?', a: 'Yes. Our inspectors check roofs for homeowners and for commercial property owners.' },
  ],
  '/roofing/roof-repair/': [
    { q: 'Can my roof be repaired instead of replaced?', a: 'Often it can. Our roofers weigh the age of the roof, how far the damage has spread and how often it has needed work, and we explain what we recommend and why.' },
    { q: 'What roof problems do you repair?', a: 'We repair missing or cracked shingles and tiles, damaged flashing, gutters, active leaks, poor ventilation and drainage, badly sealed skylights and problems left by a poor installation.' },
    { q: 'Is the roof repair estimate free?', a: 'Yes. Call us or fill out the estimate form, and we’ll set up a visit to look at your roof.' },
  ],
  '/roofing/roof-replacement/': [
    { q: 'When is it time to replace a roof instead of repairing it?', a: 'We recommend replacing it when the roof is past 20 years old, needs repairs every year, has mold in the attic or rot in the decking. Our free inspection tells you which applies to yours.' },
    { q: 'What happens when you replace a roof?', a: 'Our crew tears off the old roofing, checks and repairs the decking, lays new underlayment and installs the new shingles or tile.' },
    { q: 'Which materials can I choose for my new roof?', a: 'We install asphalt shingles or tile, made by CertainTeed or Owens Corning. Shingles keep the budget in check, while tile costs more up front and lasts much longer.' },
  ],
  '/roofing/new-roof-installation/': [
    { q: 'What are the steps of a new roof installation?', a: 'Our crew takes off the old roof, repairs or replaces the decking where needed, lays the underlayment, installs the shingles or tile and finishes with flashing.' },
    { q: 'What if the decking under my old roof is damaged?', a: 'Our project manager checks for it during the estimate. If damage only shows once the old roof is off, we replace the damaged decking and tell you as the work goes.' },
    { q: 'Do you install new roofs on businesses?', a: 'Yes. Golden City Remodeling installs new roofs on homes and on commercial buildings.' },
  ],
  '/roofing/storm-damage-roof-repair/': [
    { q: 'How can I tell if a storm damaged my roof?', a: 'We look for damp spots or daylight in the attic, a heavy buildup of shingle granules in the gutters and missing shingles you can see from the ground.' },
    { q: 'Should I climb onto my roof after a storm?', a: 'We recommend checking as much as you can from the ground. Climbing onto a roof is a job for people with the right training, and only once the roof has dried out.' },
    { q: 'Does storm damage mean I need a new roof?', a: 'Not always. Depending on what we find, we recommend a repair to the damaged area, or a full replacement if the storm did widespread damage to an older roof.' },
  ],
  '/roofing/wind-damage-roof-repair/': [
    { q: 'What does wind damage on a roof look like?', a: 'The main signs we look for are missing or curled shingles, moisture or daylight in the attic and a damaged or leaning chimney.' },
    { q: 'Can moderate wind damage a roof?', a: 'Yes. Even winds of 45 to 57 mph can blow off shingles that are already loose and find a weak spot on an older roof.' },
    { q: 'Do you offer free wind damage estimates?', a: 'Yes. We offer them free. Phone us or request an estimate online.' },
  ],
  '/roofing/roof-leak-repair/': [
    { q: 'Where do roof leaks usually start?', a: 'We trace most leaks to worn-out roofing, missing or broken shingles and tiles, damaged flashing, clogged gutters, badly sealed valleys, damaged vent boots, poorly sealed skylights or damaged chimneys.' },
    { q: 'Is a ceiling stain always a roof leak?', a: 'No. Leaking pipes are the leading cause of indoor flooding, but stains that show up after heavy rain point to the roof. Either way, we recommend a prompt check.' },
    { q: 'How do you fix a roof leak for good?', a: 'We find where the water is getting in and repair that cause, not only the spot where the stain appears.' },
  ],
  '/roofing/emergency-roof-repair/': [
    { q: 'What counts as an emergency roof repair?', a: 'We treat these as emergencies: shingles torn off by wind, cracked shingles or broken tiles that let water through, and a sudden leak.' },
    { q: 'Why shouldn’t I wait to repair roof damage?', a: 'Every rain or gust after the damage gives water another way in, and we rarely see an opening in the roof stay the same size.' },
    { q: 'Which parts of the roof can you repair?', a: 'We repair every part, from shingles and tiles to the flashing, gutters, underlayment and decking.' },
  ],
  '/roofing/roof-insurance-claim/': [
    { q: 'Can a roofing contractor help with my insurance claim?', a: 'Yes. We inspect and document the damage, help with the paperwork and give you an itemized repair estimate to send to your insurer.' },
    { q: 'Do you decide what my insurance covers?', a: 'No. Your insurance company and your policy decide what is covered, and how much. We give you accurate information about the damage and the repair.' },
    { q: 'What should I do right after roof damage?', a: 'We ask you to photograph what you can see from the ground and inside the house, note the date of the storm and stay off the roof. Then call your insurer, and call us for an assessment.' },
  ],
  '/roofing/accurate-roof-quote/': [
    { q: 'What affects the price of a roof?', a: 'We price on the size of the roof, the material you choose, the condition of the existing roof and decking, and whether a repair or a replacement fits the job.' },
    { q: 'Does your roof quote have hidden fees?', a: 'No. We itemize the quote with all prices up front. If something changes once the old roof is off, our project manager tells you as the work progresses.' },
    { q: 'Is the roof quote free?', a: 'Yes. Our project manager visits, inspects your roof and puts the quote together at no charge.' },
  ],
  '/residential-remodeling/': [
    { q: 'Do you do kitchen remodeling as part of a whole-home remodel?', a: 'Yes. We usually start with the kitchen and bathrooms, because they hold most of the plumbing, wiring and ventilation that shape the rest of the plan.' },
    { q: 'Do you handle the design, permits and inspections?', a: 'Yes. We handle the design, the plans and permits, the construction and the city’s inspections, so the whole remodel runs through one contractor.' },
    { q: 'Do you offer financing for a home remodel?', a: 'Yes. We offer financing so you can start now and pay over time. Bring it up during your free estimate and we’ll go through the options with you.' },
  ],
  '/room-additions/': [
    { q: 'Do I need a permit for a home addition?', a: 'Yes. We prepare the plans and apply for the permits your city requires, and we check early how close the addition can sit to the property lines.' },
    { q: 'Will the addition match the rest of my house?', a: 'That is our goal. We match the roofline, siding or stucco, windows and trim outside, and the floor height, doors and paint inside.' },
    { q: 'Can we stay home while the addition is built?', a: 'Usually. We open the wall into the house near the end, so most of the work happens outside your living space.' },
  ],
  '/adu-garage-conversions/': [
    { q: 'Should I convert my garage or build a detached ADU?', a: 'We compare both with you. A garage conversion starts with walls, a roof and a floor already in place. A detached ADU is built new, which gives you more freedom over size and layout and lets you keep the garage.' },
    { q: 'Do you handle the permits for an ADU?', a: 'Yes. We prepare the drawings and handle the permit application, and our project manager keeps you updated during the city’s plan review.' },
    { q: 'Can an ADU have its own entrance?', a: 'Yes. We plan the route from the street to a private front door and look at where the windows face, so both households have privacy.' },
  ],
  '/kitchen-remodeling/': [
    { q: 'Do you remodel kitchens on their own, or only as part of a full home remodel?', a: 'Both. We remodel kitchens on their own, and we also plan the kitchen together with the bathrooms and living spaces when you are remodeling more of the house.' },
    { q: 'Do you handle the permits for a kitchen remodel?', a: 'Yes. We check what your city requires, then we prepare the plans, apply for the permits and arrange the inspections.' },
    { q: 'Is the kitchen remodel estimate free?', a: 'Yes. Our team visits your home, measures the kitchen and talks through what you want before we price the work.' },
  ],
  '/bathroom-remodeling/': [
    { q: 'Can you replace a tub with a walk-in shower?', a: 'Yes. Our crew removes the tub, waterproofs the new shower and slopes its floor to the drain. When it is the only tub in the house, we first talk through who still needs one.' },
    { q: 'Do you handle the permits for a bathroom remodel?', a: 'Yes. We check what your city requires, prepare the plans, apply for the permits and arrange the plumbing and wiring inspections.' },
    { q: 'Who runs my bathroom remodel day to day?', a: 'Our project manager, who meets you for the estimate, explains the plan and keeps you posted until the final walkthrough.' },
  ],
  '/lifetime-paint/': [
    { q: 'What is Cool Life lifetime paint?', a: 'A thick, elastic exterior coating that reflects the sun’s UV rays. It is made locally, and we have it applied only by installers with factory training.' },
    { q: 'Does reflective exterior paint keep a house cooler?', a: 'It helps. The coating we apply reflects UV rays instead of absorbing them, so the walls take in less heat and the rooms behind them can stay cooler for longer.' },
    { q: 'Can I finance lifetime paint?', a: 'Yes. We list materials, application and cleanup in your quote up front, and our financing lets you spread out the cost.' },
  ],
  '/exterior-painting/': [
    { q: 'What paint do you use for exterior house painting?', a: 'We recommend Cool Life coating and Dunn-Edwards paints, and we choose both because they stand up to the weather.' },
    { q: 'Do you prime the whole house?', a: 'Yes. Our painters apply a full primer coat to the whole house, not only the bare spots, so the topcoat bonds evenly.' },
    { q: 'What happens if the painters find damaged wood?', a: 'We repair or replace it on the spot. As a licensed General B contractor, we don’t hand it off, and we keep the project moving.' },
  ],
  '/window-replacement/': [
    { q: 'Which window brands do you install?', a: 'We install Milgard, Crystal and Value Windows. If you have another style in mind, our window specialists are glad to talk it through.' },
    { q: 'Can I replace windows during another remodel?', a: 'Yes. We fit the window work into the larger schedule. When windows are the only job, we can begin right away.' },
    { q: 'How long does window replacement take?', a: 'It depends on how many windows you are replacing and what type they are. Once we know, our project manager gives you an estimated timeline.' },
  ],
  '/earthquake-retrofitting/': [
    { q: 'Does my house need an earthquake retrofit?', a: 'Many homes, especially those built before 1985, were built without a secure connection to their foundations. We inspect yours and find the weak points.' },
    { q: 'What does foundation retrofitting involve?', a: 'Our crew assesses the foundation, bolts the house to it with specialized tools, then fills cracks and adds posts where they are needed.' },
    { q: 'How long does a seismic retrofit take?', a: 'We finish many retrofits in only a few days.' },
  ],
  '/patio-covers/': [
    { q: 'What types of patio covers do you build?', a: 'We build solid Alumawood, insulated and lattice covers, and we build carports the same way.' },
    { q: 'Can I add lights and a ceiling fan to a patio cover?', a: 'Yes, with an insulated cover. We build it to take electrical fittings.' },
    { q: 'Do you handle the permits for a patio cover?', a: 'Yes. We take care of the design, permits, construction and cleanup, and we finish many covers within a few days.' },
  ],
  '/pavers-and-cement/': [
    { q: 'Which pavers do you install?', a: 'We install Angelus Paving Stones, in many colors and styles to match your house.' },
    { q: 'Where can I use pavers?', a: 'We mostly lay driveways, walkways and patios.' },
    { q: 'Do pavers need much maintenance?', a: 'Very little. The paving stones we lay resist cracking and chipping, and we prepare the ground properly so they last.' },
  ],
  '/solar-panel/': [
    { q: 'Can solar panels power my home during an outage?', a: 'Yes. We pair your panels with a Tesla Powerwall that stores their energy, so your solar system can keep your home running during a grid outage.' },
    { q: 'Do solar panels need maintenance?', a: 'Very little. The panels we install usually need only a cleaning two or three times a year.' },
    { q: 'Are there rebates or financing for solar?', a: 'We offer several financing options, and rebates and incentives can lower the cost of a new system.' },
  ],
  '/foundation-repair/': [
    { q: 'What are the signs of foundation problems?', a: 'We look for large zig-zag cracks in the foundation or interior walls, doors out of square with cracks above them, floors that drop over an inch or two across 15 feet, and separated expansion joints.' },
    { q: 'Are hairline cracks in a foundation a problem?', a: 'Usually not. We take a closer look at large cracks that run in a zig-zag pattern.' },
    { q: 'Should I have my foundation checked after an earthquake?', a: 'Yes, after a significant quake. We also offer foundation retrofitting, which bolts the house to its foundation.' },
  ],
  '/siding-replacement/': [
    { q: 'Can damaged siding be repaired instead of replaced?', a: 'We can patch stucco. A damaged vinyl panel can’t be patched, so we replace the whole panel. Our project manager checks yours during a free estimate.' },
    { q: 'Is vinyl or stucco siding better?', a: 'We replace both. Vinyl is affordable and needs little care. Stucco resists fire and water and seals better as one continuous surface, but strong shaking can crack it.' },
    { q: 'How do I maintain vinyl siding?', a: 'We recommend a pressure wash once a year to keep dirt and grime from building up.' },
  ],
  '/commercial-exterior-services/': [
    { q: 'Can you paint an occupied apartment building?', a: 'Yes. We tell tenants the schedule and what we plan each day, and we keep the owner or manager informed at every stage.' },
    { q: 'What paint do you use on commercial buildings?', a: 'We use Dunn-Edwards on most of our commercial projects, and we also recommend Cool Life.' },
    { q: 'Do you protect the area around the building?', a: 'Yes. While we work, our crews protect landscaping, parked vehicles, signs and nearby structures.' },
  ],
  '/commercial-roofing-services/': [
    { q: 'How often should a commercial roof be inspected?', a: 'We recommend twice a year. After each visit we give you a full report on the roof’s condition and the work you are likely to need.' },
    { q: 'Which commercial roofing systems do you install?', a: 'We install CertainTeed systems, including TPO/PVC single-ply, roll shingle, polyurethane foam and elastomeric, acrylic and silicone coatings.' },
    { q: 'Do you offer commercial roof maintenance?', a: 'Yes. We offer scheduled maintenance programs that help your roof last longer.' },
  ],
  '/commercial-remodeling/': [
    { q: 'What kinds of commercial spaces do you remodel?', a: 'We remodel offices, restaurants, bars, hotels and apartment complexes.' },
    { q: 'Can you add units to an apartment building?', a: 'We can add onto an existing building to create more units. We have renovated apartment buildings before and can help you plan an expansion.' },
    { q: 'Is the commercial remodeling estimate free?', a: 'Yes. We talk through your goals, look at the space and give you a free estimate for the project.' },
  ],
};
