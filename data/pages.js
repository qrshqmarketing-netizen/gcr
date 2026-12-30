// Service, city and company pages, one entry per address (the current site's addresses, so nothing has to redirect). The facts and
// photos come from the company's current site (gcr-socal.com, read November 30 2026); every word was rewritten for this site at the owner's
// request (no copied text). Blocks: { p }, { h3 }, { h4 }, { list }, { img, alt }. A paragraph or list item may open with "Label: ", shown
// in bold. "image" is the page photo for pages with no photo in their text, "gallery" holds the page's project photos (still served from the current site, see next.config.mjs).
import { outdoorSections } from './outdoor.js';
import { ABOUT_SECTIONS } from './about';
import { ROOFING_SECTIONS } from './roofing';
import { BATHROOM_SECTIONS } from './bathroom';
import { KITCHEN_SECTIONS } from './kitchen';
import { ADU_SECTIONS } from './adu';
import { ADDITIONS_SECTIONS } from './additions';
import { REMODEL_SECTIONS } from './remodel';

export const PAGES = {
 "/roofing/": {
  "path": "/roofing/",
  "group": "roofing",
  "label": "Roofing",
  "title": "Roofing services — repairs, replacements and new roofs",
    "metaTopic": "Luxury home roofing contractor",
  "description": "Hire a luxury home roofing contractor for repairs, replacements and tile lift and relay, with one project manager from first visit to final check.",
  "image": "/images/roof-charcoal-shingle-stone-stucco-home.webp",
  "imageAlt": "A two-story stone and stucco home with a steep charcoal shingle roof and curved dormers",
  "h1": "Your luxury home roofing contractor, start to finish.",
  "intro": [
   {
    "p": "As a luxury home roofing contractor, we inspect, repair and replace shingle and clay tile roofs. We also lift and relay clay tile when only the layer under it has worn out."
   },
   {
    "p": "We take on commercial roofs too. One project manager stays with you from the first visit to the last check."
   }
  ],
  "sections": ROOFING_SECTIONS,
  "gallery": []
 },
 "/residential-remodeling/": {
  "path": "/residential-remodeling/",
  "group": "residential",
  "label": "Full Home Remodel",
  "title": "Luxury home remodeling — layouts, permits and construction",
  "metaTopic": "Luxury home remodeling",
  "description": "Plan luxury home remodeling as one project: your kitchen, bathrooms and living spaces, from design and renderings to permits and construction.",
  "image": "/images/ranch-home-deck-fire-pit.webp",
  "imageAlt": "The back of a remodeled ranch home at sunset, with a deck, a sunken fire pit and a pool",
  "h1": "Luxury home remodeling, planned as one project.",
  "intro": [
   {
    "p": "As your luxury home remodeling contractor, we walk through the house with you before we plan a full remodel. We want to see where everyone crowds into the kitchen, which rooms sit empty and where you need more storage, because those details shape the floor plan."
   },
   {
    "p": "We treat a whole-home remodel as one project, from the kitchen and bathrooms to the living spaces, instead of a string of separate jobs. Because we plan them together, we decide the layout, the plumbing and the wiring once and build each room to fit the others."
   }
  ],
  "sections": REMODEL_SECTIONS, // this page has its own layout: components/RemodelPage.jsx, words in data/remodel.js
  "gallery": []
 },
 "/room-additions/": {
  "path": "/room-additions/",
  "group": "residential",
  "label": "Room Additions",
  "title": "Luxury room additions — bedrooms, family rooms and more",
    "metaTopic": "Luxury home additions",
  "description": "Plan luxury home additions with one contractor for design, renderings, permits and construction. See where a new bedroom or family room could fit on your lot.",
  "image": "/images/room-addition-sunroom-dining-oak-beams.webp",
  "imageAlt": "A sunroom with black steel doors on both sides, oak ceiling beams and a round dining table with leather chairs",
  "h1": "Luxury home additions that belong.",
  "intro": [
   {
    "p": "Golden City Remodeling designs and builds luxury home additions, from bedrooms to family rooms. We start where the new room meets the house. A bedroom needs a quiet approach, while a family room might open directly off the kitchen."
   },
   {
    "p": "Our team plans the foundation, the roof connection and the exterior finishes together. Inside, we look at floor levels, trim and door placement, so walking from the old part of the house to the new one feels natural."
   }
  ],
  "sections": ADDITIONS_SECTIONS, // this page has its own layout: components/AdditionsPage.jsx, words in data/additions.js
  "gallery": []
 },
 "/adu-garage-conversions/": {
  "path": "/adu-garage-conversions/",
  "group": "residential",
  "label": "ADUs & Garages",
  "title": "Luxury ADUs and garage conversions — compare your options",
    "metaTopic": "Luxury ADUs & garage conversions",
  "description": "Compare luxury ADUs and garage conversions with one ADU contractor. Convert your garage into living space or build a new home in the back yard.",
  "image": "/images/adu-detached-charcoal-siding-sloped-roof.webp",
  "imageAlt": "A detached backyard ADU with charcoal siding, a sloped roof on exposed wood beams and glass doors onto a paver patio at dusk",
  "h1": "Luxury ADUs and garage conversions with private entrances.",
  "intro": [
   {
    "p": "Golden City Remodeling is an ADU contractor that plans luxury ADUs and garage conversions around the person who will live there. For a parent moving closer to family, we know a short path to the main house and a private entrance can both matter."
   },
   {
    "p": "ADU is short for accessory dwelling unit: a smaller second home on the same lot as yours. It can be a converted garage, a new building in the back yard, or space added to or made inside your house. We handle the design, the permits and the construction."
   }
  ],
  "sections": ADU_SECTIONS, // this page has its own layout: components/AduPage.jsx, words in data/adu.js
  "gallery": []
 },
 "/kitchen-remodeling/": {
  "path": "/kitchen-remodeling/",
  "group": "residential",
  "label": "Kitchen Remodeling",
  "title": "Luxury kitchen remodeling — layouts, cabinets and permits",
  "metaTopic": "Luxury kitchen remodeling",
  "description": "Plan luxury kitchen remodeling with one contractor for the layout, renderings, cabinets, plumbing, wiring and permits.",
  "image": "/images/kitchen-greige-walnut-marble-range-hood.webp",
  "imageAlt": "A kitchen with warm gray cabinets, a marble range hood framed in walnut, a marble island and green stools",
  "h1": "Luxury kitchen remodeling around how you cook.",
  "intro": [
   {
    "p": "Golden City Remodeling is a luxury kitchen remodeling contractor that starts with how your household uses the room: who cooks, where the groceries land and where everyone gathers while dinner is made. Those habits tell us where the sink, the range and the refrigerator belong."
   },
   {
    "p": "A kitchen holds more plumbing, wiring and ventilation than almost any other room, so our remodels reach into the walls and the floor as much as the cabinets. We plan all of it as one project, and our project manager runs it from the first visit to the final walkthrough."
   }
  ],
  "sections": KITCHEN_SECTIONS, // this page has its own layout: components/KitchenPage.jsx, words in data/kitchen.js
  "gallery": []
 },
 "/bathroom-remodeling/": {
  "path": "/bathroom-remodeling/",
  "image": "/images/bathroom-terracotta-plaster-curved-tile-shower.webp",
  "imageAlt": "A terracotta plaster bathroom with a curved tile shower under a skylight, a planter and a round lit mirror",
  "group": "residential",
  "label": "Bathroom Remodeling",
  "title": "Luxury bathroom remodeling — showers, tubs, vanities and permits",
  "metaTopic": "Luxury bathroom remodeling",
  "description": "Plan luxury bathroom remodeling with one contractor for the shower or tub, vanity, tile, renderings, plumbing and permits.",
  "h1": "Luxury bathroom remodeling starts behind the walls.",
  "intro": [
   {
    "p": "As a luxury bathroom remodeling contractor, we open the walls and the floor where we need to, so the new tile goes over sound framing, updated plumbing and a proper waterproof layer. We know most of a bathroom remodel is about water, from where it comes in and drains to where it must never reach."
   },
   {
    "p": "We start by asking who uses the room and when. We plan a bathroom shared by children before school differently from a primary bath, or from a guest bath that sees use a few nights a month."
   }
  ],
  "sections": BATHROOM_SECTIONS, // this page has its own layout: components/BathroomPage.jsx, words in data/bathroom.js
  "gallery": []
 },
 "/landscape-hardscape/": {
  "path": "/landscape-hardscape/",
  "group": "residential",
  "label": "Landscape & Hardscape",
  "title": "Luxury landscaping and hardscape — patios, pergolas and gardens",
  "metaTopic": "Luxury landscape & hardscape design",
  "description": "Plan luxury landscape and hardscape work with one contractor: patios, pergolas, outdoor kitchens, fire pits, driveways and planting.",
  "image": "/images/garden-curved-stone-walls-palm-dusk.webp",
  "imageAlt": "A garden at dusk with lit curved stone walls, a tall palm, colorful planting and a bed of black, white and tan stones, in front of a tile-roofed home",
  "h1": "Luxury landscape and hardscape, built to live in.",
  "intro": [
   {
    "p": "We design and build luxury landscape and hardscape projects for homes: the patio, the shade above it, the path to the gate and the planting around them all."
   },
   {
    "p": "One contractor handles the whole yard. The drainage, stone, structures and plants are planned together, so nothing has to come out later to make room for something else."
   }
  ],
  "sections": outdoorSections('/landscape-hardscape/'), // this page has its own layout: components/LandscapePage.jsx, words in data/outdoor.js
  "gallery": []
 },
 "/pools/": {
  "path": "/pools/",
  "group": "residential",
  "label": "Pools",
  "title": "Luxury pools — design, permits and construction",
  "metaTopic": "Luxury pool design & construction",
  "description": "Plan luxury pool design and construction with one contractor for the renderings, permits, deck and garden around it.",
  "image": "/images/pool-infinity-spa-hillside-home-dusk.webp",
  "imageAlt": "A long infinity pool with a spa on a stone terrace, below a two-story stucco and wood home among oak-covered hills at sunset",
  "h1": "Luxury pool design that starts with your home.",
  "intro": [
   {
    "p": "Good luxury pool design starts with the house. We look at the doors, the views and the afternoon light, then place the water where it looks like it was always there."
   },
   {
    "p": "The pool, the deck, the shade and the garden are one project with one project manager. You see it all in renderings before anyone digs."
   }
  ],
  "sections": outdoorSections('/pools/'), // this page has its own layout: components/PoolsPage.jsx, words in data/outdoor.js
  "gallery": []
 },
 "/about-us/": {
  "path": "/about-us/",
  "image": "/images/staircase-oak-black-railing.webp",
  "imageAlt": "An oak staircase with a black metal railing beside tall windows",
  "group": "company",
  "label": "About Us",
  "title": "Family-owned remodeling contractor — Golden City Remodeling",
  "description": "Meet Golden City Remodeling, a family-owned remodeling contractor for luxury homes, founded in 2014 and licensed General B, C-39 and C-33.",
  "h1": "Meet your family-owned remodeling contractor.",
  "intro": [],
  "sections": ABOUT_SECTIONS, // this page has its own layout: components/AboutPage.jsx, words in data/about.js
  "gallery": []
 },
 "/careers/": {
  "path": "/careers/",
  "group": "company",
  "label": "Careers",
  "title": "Roofing jobs with training — Golden City Remodeling",
  "description": "Explore roofing jobs at Golden City Remodeling, from roofer to crew manager. Learn about training, benefits and how to apply.",
  "h1": "Roofing jobs with a team that trains you.",
  "intro": [],
  "sections": [
   {
    "heading": "Build your career with our roofing team",
    "blocks": [
     {
      "p": "Golden City Remodeling is always looking for skilled, experienced people for its roofing jobs. We offer many services, but we’re best known for our roofing work."
     },
     {
      "p": "Our current openings are listed below. To apply, send us your details through the contact form and we’ll reply as soon as we can. Thank you for your interest in joining GCR."
     }
    ]
   },
   {
    "heading": "Open position: roofing contractor",
    "blocks": [
     {
      "h3": "Who we are"
     },
     {
      "p": "GCR is a roofing company. Our roofers work on everything from shingle roofs on houses to PVC membrane systems on commercial buildings, and we handle repairs, full and partial replacements, inspections and more."
     },
     {
      "h3": "The role"
     },
     {
      "p": "We’re hiring dedicated, hard-working people with roofing experience. Besides roofing, our crews also install gutters and flashing."
     },
     {
      "p": "If gutters and flashing are new to you, that’s fine. Every new roofer gets on-the-job training so they can meet our standards and our clients’ expectations."
     },
     {
      "h4": "What you’ll do"
     },
     {
      "list": [
       "Build friendly, professional relationships with clients",
       "Offer courteous customer service whenever you’re on a job site",
       "Spot problems and work out the right fix",
       "Work as part of a roofing crew",
       "Follow building codes and regulations on every installation, repair and inspection",
       "Install, repair, maintain and inspect asphalt shingle, tile and commercial roofs"
      ]
     },
     {
      "h4": "What you need"
     },
     {
      "list": [
       "At least 2 years of roofing work, or experience in a related trade",
       "Safe handling of power tools, ladders and roofing materials",
       "Comfort working at heights",
       "A professional, friendly manner",
       "Strong communication skills"
      ]
     },
     {
      "h4": "Physical demands"
     },
     {
      "list": [
       "Lifting 50 pounds or more on a regular basis",
       "Working outdoors for the full day in changing weather and temperatures",
       "Handling repeated lifting, bending, standing and climbing"
      ]
     },
     {
      "h4": "Pay and benefits"
     },
     {
      "list": [
       "Pay: $20 to $30 per hour, based on experience",
       "Paid time off",
       "Health insurance",
       "Dental insurance",
       "Vision insurance",
       "Disability insurance",
       "401(k)"
      ]
     },
     {
      "p": "Golden City Remodeling is an equal opportunity employer. We never make hiring or employment decisions based on race, religion, color, national origin, sex, age, disability, veteran status or any other trait the law protects."
     },
     {
      "p": "Veterans: we encourage you to apply. We’re proud to support those who have served."
     }
    ]
   },
   {
    "heading": "Open position: roofing crew manager",
    "blocks": [
     {
      "h3": "Who we are"
     },
     {
      "p": "GCR provides residential and commercial roofing. We work with clay tiles, asphalt shingles, PVC membranes and other materials, and our services include repairs, full and partial replacements, inspections and more."
     },
     {
      "h3": "The role"
     },
     {
      "p": "We’re looking for an experienced leader to run a GCR roofing crew. The crew manager carries our customer service through every project, keeps clients satisfied from start to finish and helps direct the daily work of the roofers on the team."
     },
     {
      "h4": "What you’ll do"
     },
     {
      "list": [
       "Install, repair and replace asphalt shingle, tile and commercial roofs",
       "Build good relationships with clients",
       "Deliver excellent customer service throughout each project",
       "Diagnose problems quickly and choose the right fix",
       "Lead and supervise a roofing crew on repairs, installations, replacements and maintenance",
       "Help work out the materials, quantities and time each project needs",
       "Find and remove safety hazards on the job site"
      ]
     },
     {
      "h4": "What you need"
     },
     {
      "list": [
       "At least 5 years of roofing experience",
       "The ability to manage a roofing crew well and efficiently",
       "Safe handling of power tools, ladders and roofing materials",
       "Solid knowledge of roofing materials, methods and standards",
       "Familiarity with roofing building codes and regulations",
       "Comfort working at heights",
       "A professional, friendly manner with crew members and clients",
       "Excellent communication skills"
      ]
     },
     {
      "h4": "Physical demands"
     },
     {
      "list": [
       "Regularly lifting at least 50 pounds",
       "Spending the whole workday outdoors in all kinds of weather and temperatures",
       "Keeping up with repetitive lifting, bending, standing and climbing"
      ]
     },
     {
      "h4": "Pay and benefits"
     },
     {
      "list": [
       "Pay: $30 to $40 per hour, based on experience",
       "Paid time off",
       "Health insurance",
       "Dental insurance",
       "Vision insurance",
       "Disability insurance",
       "401(k)"
      ]
     },
     {
      "p": "GCR is an equal opportunity employer. Race, religion, color, national origin, sex, age, disability, veteran status and every other trait the law protects play no part in our hiring or personnel decisions."
     },
     {
      "p": "Veterans are encouraged to apply. Supporting the men and women who served is something we’re proud of."
     }
    ]
   },
   {
    "heading": "Our roofing crews at work",
    "blocks": [
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/Complete-apartment-building-roofing-project.jpg",
      "alt": "A finished roofing project on an apartment building"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/roof-repair.png",
      "alt": "A roofer repairing a section of roof"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/roof-installation-in-progress.png",
      "alt": "A roof installation in progress"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/roofer-installing-shingles.png",
      "alt": "A roofer installing asphalt shingles"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/removing-old-roof.png",
      "alt": "Old asphalt shingles being torn off a roof"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/installing-new-roof-with-ladder.png",
      "alt": "Roofers installing a new roof with a ladder against the house"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/12/nailing-asphalt-shingles.png",
      "alt": "Close-up of a roofer nailing down asphalt shingles"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/privacy-policy/": {
  "path": "/privacy-policy/",
  "group": "company",
  "label": "Privacy Policy",
  "title": "Golden City Remodeling privacy policy",
  "description": "Read our privacy policy: what Golden City Remodeling collects through the contact form, how we use it and how to request a copy or deletion.",
  "h1": "Privacy policy",
  "intro": [
   {
    "p": "Last updated: December 30, 2026"
   },
   {
    "p": "This policy explains what personal information Golden City Remodeling, Inc. collects through this website and what we do with it. In short, we use what you type into our contact form to answer you, and we use Google Analytics and Microsoft Clarity to see how visitors use the website so we can improve it."
   }
  ],
  "sections": [
   {
    "heading": "Information we collect and how we use it",
    "blocks": [
     {
      "h3": "What we collect"
     },
     {
      "p": "When you fill out the contact form, we receive the details you enter: your name, email address, phone number, the service you’re interested in and your message. We also collect information about how visitors use the website, described under Website analytics below."
     },
     {
      "h3": "How we use it"
     },
     {
      "p": "Your form submission is emailed to our office through Resend, an email delivery provider, or, when the website can’t send it, your own email app opens with the request filled in for you to send. That email goes to scheduling@qualityroofingspecialists.com. Our team uses it to reply to you, answer your questions and set up an estimate if you ask for one."
     },
     {
      "h3": "Requests from an AI assistant"
     },
     {
      "p": "If you connect an AI assistant to our website and ask it to request a consultation, we receive the name, phone number, email address and project details it sends for you, and we use them the same way. The company that runs your assistant handles your conversation under its own privacy policy."
     },
     {
      "h3": "What we don’t do"
     },
     {
      "p": "We don’t sell your information, and we don’t use it for advertising."
     },
     {
      "h3": "Website analytics and cookies"
     },
     {
      "p": "We use Microsoft Clarity to understand how people use this website. Clarity sets cookies and records visits: the pages viewed, clicks, scrolling and mouse movement, and details such as the browser, device and approximate location. What you type into our forms is masked in those recordings. We use this information to fix problems and improve the site. Microsoft also receives and handles it under the Microsoft Privacy Statement (privacy.microsoft.com)."
     },
     {
      "p": "We also use Google Analytics, loaded through Google Tag Manager, to count visits and see which pages and links people use. It sets cookies and collects the pages viewed, clicks, scrolling, when a form is started or sent, and details such as the browser, device and approximate location. Depending on its settings, it can also send Google a scrambled (hashed) version of contact details typed into a form. Google handles this information under its own privacy policy (policies.google.com/privacy)."
     },
     {
      "p": "To opt out, turn on Global Privacy Control in your browser: we don’t load Google Analytics or Clarity when your browser sends that signal. You can also block or delete cookies in your browser’s settings."
     }
    ]
   },
   {
    "heading": "Links to other websites",
    "blocks": [
     {
      "h3": "Social media, reviews and financing"
     },
     {
      "p": "Our site links to Facebook, Instagram, Yelp and our financing provider, Synchrony. When you follow one of those links, you leave our website, and that company’s own privacy policy applies to anything you do there."
     }
    ]
   },
   {
    "heading": "Your choices and rights",
    "blocks": [
     {
      "h3": "Seeing, correcting or deleting your information"
     },
     {
      "p": "You can ask us what information we have about you, or ask us to correct or delete it. Call us at (650) 610-2484 or write to Golden City Remodeling, Inc., 171 5th Ave, Suite 104, Redwood City, CA 94063. We may need to confirm who you are before we act on a request."
     },
     {
      "h3": "California residents"
     },
     {
      "p": "If you live in California, state law gives you the right to know what personal information a business has collected about you, to ask that it be corrected or deleted, and to opt out of its sale or sharing. We don’t sell or share your information, and we won’t treat you differently for using any of these rights. To make a request, contact us as described above."
     }
    ]
   },
   {
    "heading": "Changes to this policy",
    "blocks": [
     {
      "h3": "How we post updates"
     },
     {
      "p": "If we change how we handle personal information, we’ll post the updated policy on this page and change the date at the top."
     }
    ]
   }
  ],
  "gallery": []
 }
};
