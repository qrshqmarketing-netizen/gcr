// Service, city and company pages, one entry per address (the current site's addresses, so nothing has to redirect). The facts and
// photos come from the company's current site (gcr-socal.com, read November 30 2026); every word was rewritten for this site at the owner's
// request (no copied text). Blocks: { p }, { h3 }, { h4 }, { list }, { img, alt }. A paragraph or list item may open with "Label: ", shown
// in bold. "image" is the page photo for pages with no photo in their text, "gallery" holds the page's project photos (still served from the current site, see next.config.mjs).
import { COMMERCIAL_PAINT_SECTIONS } from './commercialPaint';
import { COMMERCIAL_REMODEL_SECTIONS } from './commercialRemodel';
import { SIDING_SECTIONS } from './siding';
import { SOLAR_SECTIONS } from './solar';
import { PAVERS_SECTIONS } from './pavers';
import { PATIO_SECTIONS } from './patio';
import { FOUNDATION_SECTIONS } from './foundation';
import { RETROFIT_SECTIONS } from './retrofit';
import { WINDOWS_SECTIONS } from './windows';
import { EXTERIOR_SECTIONS } from './exterior';
import { PAINT_SECTIONS } from './paint';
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
    "metaTopic": "Roof contractor",
  "description": "Hire a roof contractor for residential and commercial roofs. Compare repair and replacement with a project manager who oversees every step.",
  "h1": "We’re your roof contractor, estimate to final check.",
  "intro": [
   {
    "p": "Golden City Remodeling is the roof contractor homeowners call when the part of the house they think about least finally lets them down. We repair, replace and install residential roofs, and we take on commercial roofing work as well."
   },
   {
    "p": "Here is how we approach a roofing job: the materials we install, the two roof types we offer for homes, what our crew does the day your old roof comes off, and how we tell whether a repair will do."
   }
  ],
  "sections": [
   {
    "heading": "We assign you a project manager",
    "blocks": [
     {
      "p": "We assign a project manager to every roofing job we take on. That person is your single point of contact for the whole project. Our project manager meets you for the estimate, explains the plan and keeps you posted while our roofers work."
     },
     {
      "p": "When a question comes up halfway through, you know exactly who to call. Our project manager answers it, keeps the schedule moving and follows up with you once the new roof is finished. We keep communication clear and steady, a big part of why homeowners are happy with the result."
     },
     {
      "p": "We have roofed both homes and commercial buildings, so whatever kind of roof you have, there’s a good chance our crews have worked on one like it."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/roofing.jpg",
      "alt": "Roofer working on the roof of a house"
     }
    ]
   },
   {
    "heading": "We build with CertainTeed and Owens Corning",
    "blocks": [
     {
      "p": "We see a new roof as a long-term investment, and the materials decide much of how long it holds up. So we build ours with products from two established manufacturers, CertainTeed and Owens Corning."
     },
     {
      "p": "CertainTeed: We rely on CertainTeed for flat roofs on homes and commercial properties alike. Most commercial buildings have a flat roof, so we install its commercial roofing systems for business owners who need a roof that keeps doing its job year after year."
     },
     {
      "p": "Owens Corning: For homes, we turn to Owens Corning and its more than 60 years in roofing manufacturing. Its shingles are engineered to handle tough conditions, and the company has worked to stretch the service life of asphalt shingles, which traditionally wear out sooner than other roofing materials, while improving their weather resistance."
     }
    ]
   },
   {
    "heading": "We help you choose the right roof",
    "blocks": [
     {
      "p": "On homes, we install two materials: asphalt shingles and tile. Both are everywhere here, and our roofers consider both sound choices. The right one depends on your budget, the style of your house and how long you want the roof to last."
     },
     {
      "h3": "Asphalt shingles"
     },
     {
      "p": "Asphalt shingles are the most widely used roof covering in the U.S., and homes across the country have relied on them for well over a century. They are also among the most budget-friendly roofs we put on a house today."
     },
     {
      "p": "We offer shingles in many colors and quality levels. The three main styles are 3-tab, dimensional and luxury shingles, and each has its own strengths and trade-offs. Our project manager lays those out for your home. Kept up with regular care, an asphalt shingle roof can generally be expected to last up to about 20 years."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Roofing-1.png",
      "alt": "Asphalt shingles being installed on a roof"
     },
     {
      "h3": "Tile"
     },
     {
      "p": "Tile gives you even more to choose from: the material, the profile, the color and more. Clay tile leads the way, and concrete, slate, composite and terracotta round out the options. The Spanish look of a tile roof is a big reason it is so popular."
     },
     {
      "p": "Concrete and clay are the most affordable tiles. They cost more than asphalt shingles, but they give you more variety and a far longer life. A clay tile roof commonly lasts somewhere between 50 and 100 years, well beyond even a high-end shingle roof."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/clay-tile-roofing.png",
      "alt": "Clay tile roof on a house"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/flat-tile-roof.png",
      "alt": "Home with a tile roof and a flat roof section"
     },
     {
      "p": "We’re happy to compare the two options with you in detail during a free estimate. It’s your home, so the final choice is always yours."
     }
    ]
   },
   {
    "heading": "What our crew does during a roof replacement",
    "blocks": [
     {
      "p": "We start every replacement with a full inspection of your current roof. Our project manager then walks you through what we found and hands you a detailed estimate for the new roof. Once you approve it, our crew follows the same basic order whether you choose shingles or tile."
     },
     {
      "p": "Tear-off: Our crew strips off the old shingles or tiles and hauls them away properly. In many cases, the old material we remove can be recycled into new roofing products."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/removing-shingles.png",
      "alt": "Old shingles being removed from a roof"
     },
     {
      "p": "Decking check: With the old roof gone, we can see the decking, the layer that ties your roof to the rest of the house. Water is the main reason decking rots, and we replace any badly rotted boards. Our project manager tells you about decking problems as soon as we find them, and replacing decking does add time to the job."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/replacing-roof-decking.png",
      "alt": "New decking boards being installed on a roof"
     },
     {
      "p": "Underlayment: Next, we lay the underlayment, a second line of defense that sits on top of the decking and under the roofing. We usually install asphalt-saturated felt, often called tar paper, and rubberized asphalt and synthetic underlayments are other common options."
     },
     {
      "p": "New roof: Last, our roofers install the new shingles or tile from CertainTeed or Owens Corning. We handle this step differently depending on the material you picked."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/installing-asphalt-shingles.png",
      "alt": "Roofer installing new asphalt shingles"
     },
     {
      "p": "Before work begins, our project manager goes over each of these steps with you, stays in touch while the roof goes on and checks back in once the job is complete."
     }
    ]
   },
   {
    "heading": "We answer your questions about a new roof",
    "blocks": [
     {
      "h3": "What will a new roof cost?"
     },
     {
      "p": "We price a roof only once we know its size and the material you want. The condition of your existing roof, and of the layers underneath it, also affects the total. Call Golden City Remodeling for a free estimate, and we’ll list every cost up front, with no hidden fees."
     },
     {
      "h3": "How often does a roof need replacing?"
     },
     {
      "p": "We tell homeowners it depends mostly on the material and on how well the roof has been looked after. An asphalt shingle roof that gets regular inspections and maintenance can last up to about 20 years. Tile lasts far longer, often somewhere in the 50- to 100-year range. If you can’t pin down your roof’s age, we suggest watching for warning signs like frequent leaks, missing pieces or moisture in the attic."
     },
     {
      "h3": "How long does the installation take?"
     },
     {
      "p": "A typical home roof measures roughly 1,500 square feet, and our crews can often finish one that size in about a day. Weather, decking repairs or other work happening at the same time can stretch the schedule. Our project managers give you a timeline that fits your house."
     }
    ]
   },
   {
    "heading": "We’ll tell you when a repair is enough",
    "blocks": [
     {
      "p": "We know not every problem calls for a new roof. Our roofers fix many common issues with a targeted repair, including leaks, missing shingles, damaged flashing and damaged gutters. How big the fix is depends on how far the damage has spread."
     },
     {
      "p": "Wind is one of the weak spots of an asphalt shingle roof. When gusts hit at the right angle, wind uplift can pull shingles loose. The bare spot they leave behind can lead to a leak or to rotting wood underneath. No one can stop the wind, but we can help you catch the damage early."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/roof-repair.png",
      "alt": "Nail gun fastening shingles during a roof repair"
     },
     {
      "p": "Call us when you notice something wrong. Our roofers replace missing shingles and take care of most other roof problems. Regular repairs from our crew protect your house and keep the roof going longer, which saves you from paying for a replacement before its time."
     }
    ]
   },
   {
    "heading": "Count on us to repair or replace",
    "blocks": [
     {
      "p": "We pair current roofing products with careful, old-fashioned attention to detail. Before we call a project finished, we make sure you are completely satisfied with your roof."
     },
     {
      "p": "Golden City Remodeling is ready to protect your home. Contact us to schedule your free estimate, and our project manager will help you decide between a repair, a replacement or a brand-new roof."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Roofing_workers_fall_prevention_9253637735.jpg",
      "alt": "Roofers working on a tile roof"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/roofing/roof-inspections/": {
  "path": "/roofing/roof-inspections/",
  "group": "roofing",
  "label": "Roof Inspections",
  "title": "Roof inspections — get a written condition report",
  "description": "Get a written roof inspection report covering your attic, roof deck and flashing so you can decide what needs attention.",
  "h1": "We inspect what’s happening beneath your shingles.",
  "intro": [
   {
    "p": "Golden City Remodeling offers a professional roof inspection designed to find wear while it is still small. Sun, wind and rain work on your roof every day, and that wear builds up quietly. We inspect roofs for homeowners and commercial property owners."
   },
   {
    "p": "We’ve seen that skipping inspections rarely saves money. A small problem left alone tends to become a repair bill far larger than the cost of having us look at the roof in the first place."
   },
   {
    "p": "We agree with the National Roofing Contractors Association (NRCA): check your own roof twice a year and have a professional inspect it as well. If the roof only gets looked at once a year, a problem has nearly twelve months to grow. In that stretch, water can seep into the attic and decking, tiles may crack or break, and shingles can slip out of position."
   }
  ],
  "sections": [
   {
    "heading": "What we check on every roof",
    "blocks": [
     {
      "p": "Our inspectors don’t stop at the shingles. We go over the entire roof system, inside and out, so nothing gets skipped. We check all of this on every inspection:"
     },
     {
      "list": [
       "The inside of the attic",
       "Attic ventilation and insulation",
       "The chimney and its flashing",
       "All other flashing",
       "The roof decking",
       "Signs of dry rot or moisture getting in",
       "Eaves, gables, soffits and rakes",
       "The main field of the roof",
       "Gutters and downspouts",
       "Rafters",
       "Fasteners",
       "Vents, seals, storm collars and anything else that sticks up through the roof",
       "Underlayment"
      ]
     }
    ]
   },
   {
    "heading": "We give you a report you can act on",
    "blocks": [
     {
      "p": "When the inspection is done, we give you a detailed report on the condition of your roof. It spells out any repairs or replacements we recommend, so you know where you stand."
     },
     {
      "p": "We also flag the parts of the roof to keep an eye on. Some items don’t need attention today but are likely to need it down the road, and we point them out early so you can plan and budget instead of reacting to a surprise."
     }
    ]
   },
   {
    "heading": "Why we recommend regular inspections",
    "blocks": [
     {
      "p": "We look at the roof as the shield for the rest of your property, so its condition affects everything under it. Problems that go unnoticed, like a slipped shingle or a cracked tile, can let moisture reach the decking and attic and eventually damage the structure of the home."
     },
     {
      "p": "We see an inspection as one of the simplest ways to make sure your roof is still safe and still doing its job. If we find something, our roofers handle the repair, and if the roof is near the end of its life, we talk with you about a replacement."
     }
    ]
   },
   {
    "heading": "Schedule your roof inspection with us",
    "blocks": [
     {
      "p": "Golden City Remodeling gives you a free estimate whether you want an inspection, a replacement or both. Reach out, and one of our project managers will contact you to find an inspection time that suits your schedule."
     },
     {
      "p": "While we have you on the phone, we can walk you through our other roofing services, from repairs to complete new roofs. We aim for every client to be fully satisfied with the work."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/12/Street-View-Roof-Replacement.jpg",
    "alt": "Street view roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/10/neighbors-house-paint-color.png",
    "alt": "Neighbors house paint color"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/55-1024x683-1.jpg",
    "alt": "Painting contractor"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/11/Street_View_In_Progress_Roof_Replacement.jpeg",
    "alt": "Street view in progress roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/rsz_exterior-11-1024x683-1.jpg",
    "alt": "Roof Inspections project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/rsz_2_1-1-scaled.jpg",
    "alt": "Roof Inspections project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/rsz_94bd4c2d18a9772f3aaa385c1138920a-1024x683-1.jpg",
    "alt": "Roof Inspections project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/rsz_1painting-windows-1024x683-1.jpg",
    "alt": "lifetime paint"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/IMG_0521_0-scaled.jpg",
    "alt": "front of home with new exterior paint"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/01/installing-asphalt-shingles.png",
    "alt": "roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/01/Exterior-painting-home-scaled.jpg",
    "alt": "Exterior painting home"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/01/patio-roof-home.png",
    "alt": "Patio roof home"
   }
  ]
 },
 "/roofing/roof-repair/": {
  "path": "/roofing/roof-repair/",
  "group": "roofing",
  "label": "Roof Repair",
  "title": "Roof repair for leaks, broken tiles and missing shingles",
  "description": "Get a free repair estimate for a leaking roof, cracked tiles or missing shingles. We check what caused the damage before recommending repairs.",
  "h1": "We start every roof repair at the cause.",
  "intro": [
   {
    "p": "Our roofers handle roof repair because a well-kept roof lasts longer and keeps the weather out. A neglected roof will eventually start to leak, and the water damage that follows almost always costs more to fix than the original repair, sometimes more than a whole new roof."
   },
   {
    "p": "That’s why we encourage homeowners to fix problems as soon as they appear. Our experienced roofers at Golden City Remodeling start by figuring out what is actually wrong, then recommend a repair that solves it."
   }
  ],
  "sections": [
   {
    "heading": "Roof problems our crews fix",
    "blocks": [
     {
      "p": "Our crews repair all of these, whether you spotted the problem yourself or we found it during an inspection:"
     },
     {
      "list": [
       "Shingles or tiles that are missing",
       "Shingles or tiles that are cracked or damaged",
       "Flashing that is missing or damaged",
       "Gutters that need repair or maintenance",
       "Active roof leaks",
       "Ventilation that isn’t working well",
       "Problems left behind by a poor installation",
       "Drainage that needs to be restored",
       "Skylights that were installed or sealed incorrectly"
      ]
     },
     {
      "p": "Our goal with every repair is the same: we keep your roof healthy so it reaches the full lifespan it was built for."
     }
    ]
   },
   {
    "heading": "What our timely repairs do for you",
    "blocks": [
     {
      "p": "We fix roofs when they first need it, which pays off in several ways."
     },
     {
      "p": "Lower costs: We keep a small problem from turning into a big one with a small repair, so your roof can keep protecting the house. If you’re calling us for repairs again and again, though, the roof may be ready to be replaced, and we’ll tell you honestly which option makes more sense."
     },
     {
      "p": "A longer roof life: Our ongoing care and repairs add years to a roof. Asphalt shingles have a fairly short lifespan to begin with, and tile lasts much longer, but we see either one wear out early when it’s neglected."
     },
     {
      "p": "Less risk of water damage: Roofs are among the leading sources of water damage inside homes. Every month a problem goes unrepaired raises the odds that water gets in, and the cleanup costs more than the roof repair we could have done to prevent it."
     }
    ]
   },
   {
    "heading": "Repair or replace? We help you decide",
    "blocks": [
     {
      "p": "We know not every roof problem needs a new roof, and not every old roof is worth patching. When we look at your roof, we weigh the age of the material, the extent of the damage and how often it has needed work before. Then we explain what we recommend and why."
     },
     {
      "p": "When a repair is the right answer, our roofers fix it with care. When a replacement is the better investment, our project manager walks you through that process instead."
     }
    ]
   },
   {
    "heading": "Book a roof repair with us",
    "blocks": [
     {
      "p": "We built our repair service to save you money and keep your roof in good shape. Call us to set up an appointment, or fill out our free estimate form and we’ll reach out to you. Our roofing page shows everything else we do."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/thumbnail-474403_0004.jpg",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/thumbnail-474391_0004.jpg",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/IMG_5262.JPG",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/Roofing-1.png",
    "alt": "asphalt shingles roofing installation"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DJI_0018_4-1920x800-1.jpg",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/IMG_5255_1.JPG",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/IMG_5258_0.JPG",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/IMG_5257_1.jpg",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DJI_0055_0-scaled.jpg",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/thumbnail-474367_0001.jpg",
    "alt": "Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-2.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing.png",
    "alt": "Roofing"
   }
  ]
 },
 "/roofing/roof-replacement/": {
  "path": "/roofing/roof-replacement/",
  "group": "roofing",
  "label": "Roof Replacement / Re-Roofing",
  "title": "Roof replacement — compare shingles and tile",
    "metaTopic": "Roof replacement contractor",
  "description": "Compare shingles and tile before replacing your roof, see when repairs stop making sense and get a free roof replacement estimate.",
  "h1": "We replace worn-out roofs in shingle or tile.",
  "intro": [
   {
    "p": "We plan every roof replacement knowing that no roof lasts forever. Sooner or later every house needs a full re-roof, and the material decides when. An asphalt shingle roof typically lasts around 15 to 30 years, and good care pushes it toward the longer end. Clay or terracotta tile can go 50 years or more."
   },
   {
    "p": "Once a roof reaches the end of its useful life, we stop recommending patches. Our roofers and project managers at Golden City Remodeling bring years of hands-on experience and proven methods to replacing roofs on homes."
   }
  ],
  "sections": [
   {
    "heading": "How we tell a roof needs replacing",
    "blocks": [
     {
      "p": "We know it isn’t easy to spot the moment a roof has worn out if you don’t know the warning signs. Each of these signs means the roof should at least be inspected, so call us if you notice any of them."
     },
     {
      "p": "It’s past 20 years old: We give any roof older than two decades a close look for aging and deterioration. For asphalt shingles, 20 years is close to the whole expected lifespan, so our inspection tells you whether it’s time."
     },
     {
      "p": "It keeps needing repairs: We expect any roof to need an occasional fix. Needing work every year, or every few months, is different. It tells us the roof as a whole is failing, and replacing it will usually cost you less over time than paying for repair after repair."
     },
     {
      "p": "There’s mold in the attic: When we find mold on the decking or in the attic, we know moisture is getting through the roof. Aging shingles and tiles let the weather in more easily, and damp wood is where mold and mildew start to grow."
     },
     {
      "p": "You’ve found rot: We see moisture as the biggest threat a roof faces. Once it reaches the decking and the framing that holds the roof up, the damage can be serious and expensive. The earlier we catch rot, the more you save."
     }
    ]
   },
   {
    "heading": "We help you choose your new roof’s material",
    "blocks": [
     {
      "p": "We see every replacement as your chance to choose the roof you really want. On houses, our crews install either asphalt shingles or tile, made by CertainTeed or Owens Corning. Shingles keep the budget in check and come in many colors and styles, while tile costs more up front and lasts much longer."
     },
     {
      "p": "Our project manager compares the options with you, explains how the old roof comes off and the new one goes on, and stays your single contact until the job is done."
     }
    ]
   },
   {
    "heading": "We start with a free replacement estimate",
    "blocks": [
     {
      "p": "Do any of these signs sound familiar? Golden City Remodeling gives you a roof replacement estimate at no cost. Our project manager inspects your roof, then tells you how much of it needs replacing, or whether a repair would serve you better."
     },
     {
      "p": "Request your estimate online and we’ll get you on the schedule. Our main roofing page covers more on the materials and steps involved."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-1.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-5.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-4.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-3.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-2.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT.jpg",
    "alt": "Parts of a Roof System Decking"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/01/photo_2021-01-29_15-04-09.jpg",
    "alt": "Roof Replacement / Re-Roofing project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DJI_0013_1-scaled.jpg",
    "alt": "Roof Replacement / Re-Roofing project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-3.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-4.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-5.jpg",
    "alt": "Roofing"
   }
  ]
 },
 "/roofing/new-roof-installation/": {
  "path": "/roofing/new-roof-installation/",
  "group": "roofing",
  "label": "New Roof Installation",
  "title": "New roof installation — from decking to flashing",
  "description": "See how we install a new roof in five steps, from tear-off to flashing, and get a free estimate for your home or business.",
  "h1": "We start every new roof at the deck.",
  "intro": [
   {
    "p": "Golden City Remodeling looks at two things to decide whether you need a new roof: how old your current one is and what shape it’s in. Asphalt shingle roofs usually last about 15 to 30 years, and some shingles can reach 50 with good maintenance. Tile can hold up for anywhere from half a century to a hundred years, depending on the material."
   },
   {
    "p": "Those numbers are averages, not promises. Harsh conditions or poor upkeep can wear a roof out well before its time, and at that point a new roof installation is the right fix. We put new roofs on homes and businesses, and we make sure you are fully satisfied with the result."
   }
  ],
  "sections": [
   {
    "heading": "How we install your new roof in five steps",
    "blocks": [
     {
      "p": "We tell you what to expect, which makes the project easier. Here is how our crews install a new roof on a home. Many installations wrap up in a single day, though weather can stretch some to two or three."
     },
     {
      "h3": "1. We take off the old roof"
     },
     {
      "p": "Our crew removes the existing shingles or tiles before anything new goes on, then hauls them away and disposes of them properly. We work to keep the debris contained, so your yard isn’t buried in old roofing."
     },
     {
      "h3": "2. We repair or replace the decking"
     },
     {
      "p": "We don’t do decking work on every job. Our project manager checks for it while inspecting the roof for your estimate and lets you know up front. Sometimes damage only shows up once the old roof is off, and when it does, our team removes and replaces the damaged decking."
     },
     {
      "h3": "3. We lay the underlayment"
     },
     {
      "p": "With the decking sound, our crew puts down the underlayment. We think of it as a backup layer: if water ever gets past the roofing on top, the underlayment helps keep it away from the decking."
     },
     {
      "h3": "4. We install the shingles or tile"
     },
     {
      "p": "Now we put the new roofing on. Asphalt shingles and tile are installed in different ways, so this step depends on which one you choose. Our crews handle both."
     },
     {
      "h3": "5. We finish with flashing"
     },
     {
      "p": "We finish with flashing, which covers the seams of the roof. Wherever the roof changes height or meets a pipe, chimney or similar feature, we put flashing around the base. These spots are where a roof is most vulnerable, and flashing keeps moisture from getting in there."
     }
    ]
   },
   {
    "heading": "We help you decide what goes on top",
    "blocks": [
     {
      "p": "We install residential roofs in two families, asphalt shingle and tile. Shingles are the budget-friendly choice with plenty of colors and styles, while tile has a longer lifespan and a classic look. Our project manager goes over the trade-offs with you so you can choose the roof that fits your house and your plans."
     }
    ]
   },
   {
    "heading": "Request your new roof estimate from us",
    "blocks": [
     {
      "p": "Golden City Remodeling is ready to put a new roof on your home. Phone us to book your free estimate, and we’ll answer any questions about the installation. Our roofing overview page covers the rest of our services."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-1.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-2.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/03/Apartment_Roof_Replacement_1.jpg",
    "alt": "Apartment roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/03/Apartment_Roof_Replacement_5.jpg",
    "alt": "Apartment roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/installing-tile-roofing-square.jpg",
    "alt": "Installing tile roofing square"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/01/exterior-house-paint-home.png",
    "alt": "Exterior house paint home"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-5.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/12/roof-installation-in-progress.png",
    "alt": "view of roof installation in progress"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-5.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/IMG_0559-scaled.jpg",
    "alt": "New Roof Installation project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/solar-panel-roofing-square.jpg",
    "alt": "Solar panel roofing square"
   }
  ]
 },
 "/roofing/storm-damage-roof-repair/": {
  "path": "/roofing/storm-damage-roof-repair/",
  "group": "roofing",
  "label": "Storm Damage Roof Repair",
  "title": "Storm damage roof repair — signs to look for",
  "description": "Learn the signs of storm damage on your roof and how to check for it safely, then get a free storm damage repair estimate from GCR.",
  "h1": "We find the storm damage on your roof.",
  "intro": [
   {
    "p": "Golden City Remodeling repairs roof storm damage. Thunderstorms don’t come often here, but when they do, your roof takes the brunt of it. Its most important job is keeping your family safe from the weather, and a severe storm can compromise that in one afternoon."
   },
   {
    "p": "The Insurance Information Institute lists thunderstorms as the most destructive and costly natural disasters in the United States, with damage adding up to billions of dollars a year. We may only see a handful of storms each year, but once one has passed, we recommend checking your roof for damage that needs repair."
   }
  ],
  "sections": [
   {
    "heading": "Our safety advice after a storm",
    "blocks": [
     {
      "p": "After the weather clears, we suggest a look around your house, starting with the roof. Do as much as you can from the ground. We leave climbing onto a roof to people with the right training and experience, and if you have that experience, wait until the roof has dried out completely before going up."
     }
    ]
   },
   {
    "heading": "Three signs of storm damage we look for",
    "blocks": [
     {
      "p": "Here’s what we look for:"
     },
     {
      "p": "Water or light in the attic: We begin indoors. The attic and roof work as a team to keep weather out, so check the attic for damp spots or daylight showing through gaps. Moisture there tells us rain got past the roofing. You may need a roof leak repair, or the damage may go further."
     },
     {
      "p": "Lots of granules in the gutters: Asphalt shingles shed some granules as they age, and a hard storm with driving rain and gusts can make them shed far faster than normal. Use a ladder to look inside your gutters. We expect a sprinkling of granules, but a heavy buildup tells us the storm damaged your shingles."
     },
     {
      "p": "Shingles that are gone: Missing shingles are usually easy to spot from the ground. Many newer shingle systems are rated for gusts as high as 100 mph, but older roofs and some shingle types won’t hold up that well. If you can see bare spots on the roof, call us for a repair right away."
     }
    ]
   },
   {
    "heading": "What we do when you call",
    "blocks": [
     {
      "p": "One of our project managers comes out and examines your roof carefully, looking for the kinds of damage storms leave behind, including the spots you can’t see from your yard. We then give you a detailed estimate that explains what needs to be fixed."
     },
     {
      "p": "Depending on what we find, we recommend a repair to the damaged area or, if the storm did widespread damage to an older roof, a full replacement. Either way, we make sure you understand your options before any work begins."
     }
    ]
   },
   {
    "heading": "Get a free storm damage estimate from us",
    "blocks": [
     {
      "p": "Golden City Remodeling gives you a free estimate whether the storm calls for a repair or a whole new roof. If you spot any of the signs above, or just have a feeling the last storm did some harm, give our team a call or send in the estimate request form on our site."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-1.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DJI_0023_2-scaled.jpg",
    "alt": "Storm Damage Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DJI_0017_3-scaled.jpg",
    "alt": "Storm Damage Roof Repair project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DSC_0001_0-scaled.jpg",
    "alt": "GCR employees cleaning brick on house"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-3.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-4.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-5.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/cracked-brick-building-square.jpg",
    "alt": "Cracked brick building square"
   }
  ]
 },
 "/roofing/wind-damage-roof-repair/": {
  "path": "/roofing/wind-damage-roof-repair/",
  "group": "roofing",
  "label": "Wind Damage Roof Repair",
  "title": "Wind damage roof repair — lifted and missing shingles",
  "description": "See how wind speed affects a roof, spot the signs of wind damage safely and get a free repair estimate from Golden City Remodeling.",
  "h1": "We repair the wind damage on your roof.",
  "intro": [
   {
    "p": "Here, strong wind is a bigger threat to your roof than thunderstorms, because windstorms happen far more often. Fire officials describe red flag conditions as times when humidity falls below 15% and winds top 25 miles per hour. During those events, power lines can be damaged, brush fires move faster and homes can take minor damage."
   },
   {
    "p": "Golden City Remodeling steps in when a windstorm leaves your roof worse for wear, repairing the damage before it lets water in."
   }
  ],
  "sections": [
   {
    "heading": "How wind speed turns into roof damage",
    "blocks": [
     {
      "p": "We use the National Weather Service’s scale, which groups wind speeds by the damage they tend to cause:"
     },
     {
      "list": [
       "45 to 57 mph: Classed as non-severe. Shingles that are already loose can blow off, and tree branches can snap.",
       "58 to 74 mph: Classed as severe. Landscaping and buildings can be damaged, large limbs can come down, trees can be uprooted and shingles can be torn away.",
       "75 mph and up: Strong enough to overturn mobile homes and damage the roofs of houses and commercial buildings."
      ]
     },
     {
      "p": "Even winds at the lower end of that scale can find a weak spot on an older roof, so we recommend a check after any strong wind event."
     }
    ]
   },
   {
    "heading": "How we suggest looking for damage",
    "blocks": [
     {
      "p": "Once the wind has died down, we suggest inspecting your roof from the ground first. Stay off the roof unless you have the training and experience to be up there, and never climb up while it’s still windy or the surface is wet."
     }
    ]
   },
   {
    "heading": "Signs of wind damage we look for",
    "blocks": [
     {
      "p": "Moisture or daylight in the attic: Take a flashlight into the attic and look for damp areas, and watch for sunlight coming through openings. Cracks and holes give water an easy way in, so we seal and repair them quickly."
     },
     {
      "p": "Missing shingles: We see this as the clearest sign of wind damage, and you can usually spot it from the ground, since a strong gust rarely takes just one shingle. We repair bare areas promptly so the damage doesn’t spread."
     },
     {
      "p": "Curled shingles: Wind hitting at the right angle can make shingles curl. When we find curling along the roof’s edge, we know moisture can slip underneath and cause water damage, and curled shingles are weaker than they were before."
     },
     {
      "p": "A damaged or leaning chimney: When a chimney looks crooked, we recommend an inspection right away. Sometimes the cause is missing flashing, and when that seal around the chimney fails, water gets into the house."
     }
    ]
   },
   {
    "heading": "Get a free wind damage estimate from us",
    "blocks": [
     {
      "p": "Golden City Remodeling provides wind damage repair as one of our many roofing services. Phone us to set up a no-cost estimate or request one online. For everything else our roofers handle, head to the main roofing section of our site."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/WIND-DAMAGE-ROOF-REPAIR-4.jpg",
    "alt": "Wind damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/WIND-DAMAGE-ROOF-REPAIR-3.jpg",
    "alt": "Wind damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/WIND-DAMAGE-ROOF-REPAIR-2.jpg",
    "alt": "Wind damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/WIND-DAMAGE-ROOF-REPAIR-1.jpg",
    "alt": "Wind damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/WIND-DAMAGE-ROOF-REPAIR.jpg",
    "alt": "Wind damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-4.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-3.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/STORM-DAMAGE-ROOF-REPAIR-1.jpg",
    "alt": "Storm damage roof repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/12/roof-repair.png",
    "alt": "roofing repair"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/12/tile-roof-leak.png",
    "alt": "cracked shingles how to fix a roof leak"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/09/old-asphalt-shingles.jpg",
    "alt": "old shingles showing signs of needing a new roof"
   }
  ]
 },
 "/roofing/roof-leak-repair/": {
  "path": "/roofing/roof-leak-repair/",
  "group": "roofing",
  "label": "Roof Leak Repair",
  "title": "Roof leak repair — tracing water back to its source",
  "description": "Find out how water travels from the roof to your ceiling. We trace the leak to its entry point and estimate the repair.",
  "image": "https://gcr-socal.com/wp-content/uploads/2020/09/shingles-representing-slate.jpg",
  "imageAlt": "Close view of gray asphalt shingles laid in neat rows",
  "h1": "We trace every roof leak to its source.",
  "intro": [
   {
    "p": "Golden City Remodeling repairs leaking roofs, the most common roof problem there is. Almost every homeowner deals with one at some point, because water is good at finding its way through roofing and into the house. We know the trouble can start in nearly any part of the roof."
   },
   {
    "p": "We know not every leak announces itself with a drip from the ceiling. Some quietly soak the structure for years before anyone notices the damage. That’s why we spell out the quieter signs, and why our roofers track every leak back to where it actually starts."
   }
  ],
  "sections": [
   {
    "heading": "The leak clues we look for",
    "blocks": [
     {
      "p": "We know some leak symptoms are easy to miss, so we ask homeowners to watch for these, both inside the house and on the roof. By one estimate, around 14,000 people in the United States face a water damage emergency every day, and catching a leak early keeps you from becoming one of them."
     },
     {
      "p": "Stains on walls and ceilings: Discolored patches inside your home point to water damage, though we never assume the roof is the source. Broken or leaking pipes are the leading cause of indoor flooding in the U.S. When the stains show up after a heavy rain, the roof is a likely suspect. Either way, we recommend a prompt check, and if the roof is to blame, we repair it."
     },
     {
      "p": "Gaps where shingles or tiles used to be: When roofing is missing, moisture can reach the underlayment and then the decking. Given enough time, it works its way into your living space. Any time you notice missing pieces, call us and we’ll schedule an inspection and repair."
     },
     {
      "p": "Flashing that is damaged or gone: Flashing, usually made of metal, guards the weakest parts of a roof, such as the bases of pipes and chimneys and the places where the roof changes height. We check it closely, because when it fails, water has a direct path inside."
     },
     {
      "p": "Damp spots in the attic: The decking is the final barrier between rain and your house. We tell homeowners to shine a flashlight around the attic. Wet areas mean water is already getting through."
     }
    ]
   },
   {
    "heading": "Where we find most roof leaks",
    "blocks": [
     {
      "p": "We trace most leaking roofs back to one of these:"
     },
     {
      "list": [
       "Roofing materials that have reached the end of their life",
       "Shingles or tiles that are missing or broken",
       "Flashing that is missing or damaged",
       "Gutters that are clogged",
       "Roof valleys that weren’t sealed correctly",
       "Vent boots that are missing or damaged",
       "Skylights with a poor seal",
       "A damaged chimney"
      ]
     }
    ]
   },
   {
    "heading": "We track down your leak",
    "blocks": [
     {
      "p": "We only call a leak fixed when the real cause is fixed. Our roofers pinpoint where the water is getting in and recommend a repair that stops it."
     },
     {
      "p": "We start with a call to Golden City Remodeling or a request through the estimate page. Our roofing page covers the repairs, replacements and new roofs we handle."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/roofing/emergency-roof-repair/": {
  "path": "/roofing/emergency-roof-repair/",
  "group": "roofing",
  "label": "Emergency Roof Repair",
  "title": "Emergency roof repair for sudden leaks and storm damage",
  "description": "Blown-off shingles, cracked tiles or a sudden leak? Call Golden City Remodeling for emergency roof repair and keep water out of your home.",
  "image": "https://gcr-socal.com/wp-content/uploads/2020/09/cracked-shingles.jpg",
  "imageAlt": "Cracked and curling asphalt shingles on a roof slope",
  "h1": "We move fast on a sudden roof leak.",
  "intro": [
   {
    "p": "Golden City Remodeling offers emergency roof repair, because roof damage should never sit and wait. Every rain or gust of wind after the damage happens gives water another chance to get inside. Call us the moment you notice a problem, and we’ll get to work on the repairs that stop the damage from spreading."
   },
   {
    "p": "Our roofers repair every part of a roof, from shingles and tiles to the flashing, gutters, underlayment and decking."
   }
  ],
  "sections": [
   {
    "heading": "Damage we repair right away",
    "blocks": [
     {
      "p": "Wind damage tops the list of home insurance claims each year, so we recommend a look over your roof after any serious windstorm. These are the problems our crews see most often:"
     },
     {
      "h3": "Shingles torn off by wind uplift"
     },
     {
      "p": "Asphalt shingles are vulnerable to a force called wind uplift. As wind rushes across a building, the air pressure above the roof drops. At the same time, air pushes in through cracks and openings and raises the pressure underneath. Together they push the roof upward, and that force can peel shingles right off during a storm."
     },
     {
      "h3": "Cracked shingles and broken tiles"
     },
     {
      "p": "Shingles don’t have to blow away to be damaged. Strong wind can force them upward until they crack or snap, even if they still look fine from the street, so we recommend a professional inspection. Clay and terracotta tiles can crack from a hard impact, such as a tree branch landing on the roof. Once tiles are broken badly enough to let moisture through, we treat the repair as urgent."
     },
     {
      "h3": "A sudden leak"
     },
     {
      "p": "We know a leak is the roof problem homeowners run into most. Behind it, we usually find a damaged shingle or tile, a bare patch of roof, or roofing that has simply grown too old to keep the weather out. Damaged or exposed flashing is another frequent cause, because once the flashing protecting a seam fails, water gets in quickly."
     }
    ]
   },
   {
    "heading": "Why we move fast",
    "blocks": [
     {
      "p": "Roof damage rarely stays the same size. A missing shingle exposes the layer beneath it, a cracked tile lets water reach the underlayment, and a failed seal lets moisture creep into the decking and attic. The sooner we close the opening, the less damage you have to deal with inside the house."
     },
     {
      "p": "So we ask you to reach out as soon as you see a problem, instead of waiting to see whether it gets worse."
     }
    ]
   },
   {
    "heading": "We handle emergency roof repairs",
    "blocks": [
     {
      "p": "Golden City Remodeling is the call to make when unexpected damage hits your roof. Our team moves quickly to get the roof repaired so the damage stops where it is. We take calls for an emergency repair or a free estimate, and the roofing section of our website describes the full range of repairs our crews take on."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/roofing/roof-insurance-claim/": {
  "path": "/roofing/roof-insurance-claim/",
  "group": "roofing",
  "label": "Roof Insurance Claim",
  "title": "Roof insurance claims — photos and itemized estimates",
  "description": "Get photos, an itemized repair estimate and help organizing the paperwork for your roof insurance claim.",
  "image": "https://gcr-socal.com/wp-content/uploads/2020/12/damaged-chimney-flashing.png",
  "imageAlt": "Torn shingles and loose flashing at the base of a stone chimney",
  "h1": "We document the damage behind your roof claim.",
  "intro": [
   {
    "p": "Golden City Remodeling helps homeowners with a roof insurance claim after storm or wind damage. A claim can help cover the cost of the repairs that keep the damage from spreading to the rest of the roof and the house. We know the process can take a while and involves a fair amount of detail."
   },
   {
    "p": "We guide you through it. As your roofing contractor, we assess and document the damage, giving you a clear, professional record to work from when you file. Call us to learn how we can help, or read on for what we provide."
   }
  ],
  "sections": [
   {
    "heading": "What we add to your claim",
    "blocks": [
     {
      "p": "We handle all of this when you hire us as the roofing contractor on your roof insurance claim:"
     },
     {
      "p": "Thorough documentation: Our team inspects your roof and documents everything we find, because a clear record of the damage is central to any roof claim. We give your insurance company solid evidence of your roof’s condition."
     },
     {
      "p": "Help with the paperwork: We know insurance claims come with a lot of forms, and working through them alone can be stressful. Our team is familiar with this paperwork and helps you fill it out with complete, accurate information. We review what you’ve prepared or walk you through it step by step."
     },
     {
      "p": "An itemized estimate: We break down every cost of the repair line by line, giving your insurer a detailed picture of the work and giving you a clear view of what you’d be paying for. We never charge hidden fees."
     }
    ]
   },
   {
    "heading": "What we ask you to do first",
    "blocks": [
     {
      "p": "We ask you to take photos of the damage you can see from the ground and inside the house, such as stains on a ceiling or water in the attic, and to write down the date of the storm. Please stay off the roof. Then call your insurance company to open the claim and ask what they need from you, and call us to set up a damage assessment."
     }
    ]
   },
   {
    "heading": "What we can and can’t do",
    "blocks": [
     {
      "p": "We help you present an accurate, well-documented claim. The decision on what is covered, and how much, belongs to your insurance company and depends on your policy. We don’t promise a particular outcome. We do give you honest information about the damage and what it takes to fix it."
     },
     {
      "p": "Whatever your insurer decides, our project manager walks you through your options for the repair itself, from a targeted fix to a full replacement."
     }
    ]
   },
   {
    "heading": "We start with a damage assessment",
    "blocks": [
     {
      "p": "We’re here when you’re getting ready to submit a roof insurance claim. Call Golden City Remodeling and we’ll set up a time to assess the damage. We help keep your claim accurate and moving forward, and when it’s time for the repair, our roofers are ready."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/roofing/accurate-roof-quote/": {
  "path": "/roofing/accurate-roof-quote/",
  "group": "roofing",
  "label": "Accurate Roof Quote",
  "title": "Free roof quote — materials, measurements and labor",
  "description": "Get an itemized estimate based on your roof’s size, the materials you choose and the condition of the deck underneath.",
  "h1": "We itemize every cost in your roof quote.",
  "intro": [
   {
    "p": "Golden City Remodeling writes every roof quote to match the job you actually need done. Our project manager looks at your roof before pricing it, so the quote never comes from a guess, and we list every cost so you know exactly what you’re paying for."
   }
  ],
  "sections": [
   {
    "heading": "What we price into your quote",
    "blocks": [
     {
      "p": "We price no two roofs the same, because the cost depends on a few specific things:"
     },
     {
      "list": [
       "Roof size: We measure the total area to be covered, which drives the amount of material and labor.",
       "Material: We price asphalt shingles and tile differently, and the styles within each as well.",
       "Current condition: We check the state of your existing roof, and of the decking and layers beneath it, because it affects how much work is involved.",
       "Repair or replacement: Sometimes a repair solves the problem and a full replacement isn’t needed. We quote the option that fits your roof."
      ]
     },
     {
      "p": "Our project manager checks each of these in person before we put numbers on paper."
     }
    ]
   },
   {
    "heading": "We itemize your quote, with no hidden fees",
    "blocks": [
     {
      "p": "We break the job down item by item and include all prices up front. We don’t add surprise charges later. If something changes once the old roof is off, such as damaged decking that couldn’t be seen beforehand, our project manager lets you know as the work progresses."
     }
    ]
   },
   {
    "heading": "When we suggest asking for a quote",
    "blocks": [
     {
      "p": "Not sure your roof needs attention yet? We suggest requesting a quote if any of these sound familiar:"
     },
     {
      "list": [
       "The roof is more than 20 years old, which is close to the full life of most asphalt shingle roofs.",
       "You’re paying for repairs every year or every few months.",
       "You’ve noticed mold or mildew on the decking or in the attic.",
       "You’ve found rotting wood in the decking or the roof framing."
      ]
     },
     {
      "p": "We read each as a sign that moisture is getting past the roofing, and the longer that goes on, the more the eventual fix costs."
     }
    ]
   },
   {
    "heading": "We start your free roof quote with a visit",
    "blocks": [
     {
      "p": "Golden City Remodeling gives estimates for free. Call us or submit the estimate form, and we’ll send a project manager to inspect your roof and put your quote together. Not sure which service you need? Our roofing page explains repairs, replacements and new roof installations."
     }
    ]
   }
  ],
  "gallery": [
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-1.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-5.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-4.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-3.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT-2.jpg",
    "alt": "Roof replacement"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/ROOF-REPLACEMENT.jpg",
    "alt": "Parts of a Roof System Decking"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/01/photo_2021-01-29_15-04-09.jpg",
    "alt": "Accurate Roof Quote project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2020/08/DJI_0013_1-scaled.jpg",
    "alt": "Accurate Roof Quote project"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-3.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-4.jpg",
    "alt": "Roofing"
   },
   {
    "src": "https://gcr-socal.com/wp-content/uploads/2021/04/roofing-5.jpg",
    "alt": "Roofing"
   }
  ]
 },
 "/residential-remodeling/": {
  "path": "/residential-remodeling/",
  "group": "residential",
  "label": "Full Home Remodel",
  "title": "Whole-home remodeling — layouts, permits and construction",
  "metaTopic": "Home remodeling contractor",
  "description": "Hire one home remodeling contractor for your kitchen, bathrooms and living spaces. We coordinate the design, permits and construction of your remodel.",
  "image": "/images/ranch-home-deck-fire-pit.webp",
  "imageAlt": "The back of a remodeled ranch home at sunset, with a deck, a sunken fire pit and a pool",
  "h1": "One home remodeling contractor for every room.",
  "intro": [
   {
    "p": "As your home remodeling contractor, we walk through the house with you before we plan a full remodel. We want to see where everyone crowds into the kitchen, which rooms sit empty and where you need more storage, because those details shape the floor plan."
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
  "title": "Room additions — bedrooms, family rooms and more",
    "metaTopic": "Home addition contractor",
  "description": "Plan a home addition with one contractor for design, permits and construction. See where a new bedroom or family room could fit on your lot.",
  "image": "/images/wood-clad-two-story-home.webp",
  "imageAlt": "A two-story home with vertical wood siding and wide windows at dusk",
  "h1": "We build a home addition that belongs.",
  "intro": [
   {
    "p": "Golden City Remodeling is a home addition contractor that designs and builds room additions, from bedrooms to family rooms. We start where the new room meets the house. A bedroom needs a quiet approach, while a family room might open directly off the kitchen."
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
  "label": "ADU & Garage Conversions",
  "title": "ADUs and garage conversions — compare your options",
    "metaTopic": "ADU contractor & garage conversions",
  "description": "Convert your garage into living space or build a backyard ADU. Compare both with an ADU contractor who plans the entrance, kitchen and bath.",
  "image": "/images/backyard-studio-wood-black-metal.webp",
  "imageAlt": "A small backyard building with black metal and wood siding, lit up among trees at dusk",
  "h1": "We build ADUs and garage conversions with private entrances.",
  "intro": [
   {
    "p": "Golden City Remodeling is an ADU contractor that plans ADUs and garage conversions around the person who will live there. For a parent moving closer to family, we know a short path to the main house and a private entrance can both matter."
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
  "title": "Kitchen remodeling — layouts, cabinets and permits",
  "metaTopic": "Kitchen remodeling contractor",
  "description": "Plan your kitchen remodel with one contractor for the layout, cabinets, plumbing, wiring and permits.",
  "image": "/images/kitchen-black-oak-hanging-shelf.webp",
  "imageAlt": "A black and oak kitchen with a long island, wood stools and a hanging shelf",
  "h1": "We plan kitchen remodeling around how you cook.",
  "intro": [
   {
    "p": "Golden City Remodeling is a kitchen remodeling contractor that starts with how your household uses the room: who cooks, where the groceries land and where everyone gathers while dinner is made. Those habits tell us where the sink, the range and the refrigerator belong."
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
  "image": "/images/bathroom-remodeling-vanity.webp",
  "imageAlt": "Remodeled bathroom with a freestanding tub, marble walk-in shower and oak double vanity",
  "group": "residential",
  "label": "Bathroom Remodeling",
  "title": "Bathroom remodeling — showers, tubs, vanities and permits",
  "metaTopic": "Bathroom remodeling contractor",
  "description": "Remodel your bathroom with one contractor for the shower or tub, vanity, tile, plumbing and permits.",
  "h1": "Our bathroom remodeling starts behind the walls.",
  "intro": [
   {
    "p": "As a bathroom remodeling contractor, we open the walls and the floor where we need to, so the new tile goes over sound framing, updated plumbing and a proper waterproof layer. We know most of a bathroom remodel is about water, from where it comes in and drains to where it must never reach."
   },
   {
    "p": "We start by asking who uses the room and when. We plan a bathroom shared by children before school differently from a primary bath, or from a guest bath that sees use a few nights a month."
   }
  ],
  "sections": BATHROOM_SECTIONS, // this page has its own layout: components/BathroomPage.jsx, words in data/bathroom.js
  "gallery": []
 },
 "/lifetime-paint/": {
  "path": "/lifetime-paint/",
  "group": "residential",
  "label": "Lifetime Paint",
  "title": "Cool Life exterior paint — a heat-reflective coating",
  "description": "Protect your home’s exterior with Cool Life lifetime paint, a thick UV-reflective coating applied by factory-trained crews. Get a free estimate.",
  "image": "/images/lifetime-paint.webp",
  "imageAlt": "Ivory stucco around an arched oak entry beneath a clay tile roof",
  "h1": "Our Cool Life coating reflects the sun’s heat.",
  "intro": [
   {
    "p": "We apply lifetime paint so you can protect your exterior for the long run instead of planning on another repaint every few years. Your house is probably the largest purchase you will ever make, and its exterior takes the full force of the weather year after year."
   },
   {
    "p": "Golden City Remodeling recommends Cool Life™. The coating is made locally and formulated for the hot summers, dry and windy autumns and wet winters we see here."
   }
  ],
  "sections": PAINT_SECTIONS, // this page has its own layout: components/PaintPage.jsx, words in data/paint.js
  "gallery": []
 },
 "/exterior-painting/": {
  "path": "/exterior-painting/",
  "group": "residential",
  "label": "Exterior Painting",
  "title": "Exterior house painting — prep, primer and finish coats",
    "metaTopic": "Exterior painting contractor",
  "description": "Refresh your home with exterior painting that starts with full prep and a complete primer coat, in Cool Life or Dunn-Edwards paint. Free estimates.",
  "image": "/images/charcoal-siding-home-pool.webp",
  "imageAlt": "The back of a charcoal two-story home with its doors open to a lawn and pool",
  "h1": "Our exterior painting starts before the first coat.",
  "intro": [
   {
    "p": "Our new exterior paint changes how your house looks from the street, and its value goes beyond curb appeal. We add a protective layer against sun and weather that helps your property value. For many of the homeowners we paint for, it is the update that makes them love the house all over again."
   },
   {
    "p": "Golden City Remodeling paints homes, and our painters concentrate on the steps that decide how long a paint job lasts. We treat every client as a neighbor, from the first estimate to the final inspection."
   }
  ],
  "sections": EXTERIOR_SECTIONS, // this page has its own layout: components/ExteriorPage.jsx, words in data/exterior.js
  "gallery": []
 },
 "/window-replacement/": {
  "path": "/window-replacement/",
  "group": "residential",
  "label": "Window Replacement",
  "title": "Window replacement — compare double-pane options",
  "description": "Swap drafty single-pane windows for argon-filled double-pane units from Milgard, Crystal and Value Windows. Get a free quote from GCR.",
  "image": "/images/glass-wall-home-wood-deck.webp",
  "imageAlt": "A home with floor-to-ceiling windows and sliding glass doors onto a wood deck at dusk",
  "h1": "Our window replacement keeps the light, not the drafts.",
  "intro": [
   {
    "p": "We know your windows do a lot. They let in light, warmth and fresh air, and they shape how your house looks inside and out. When yours fall short on more than one of those jobs, we suggest thinking about new ones, and the payoff often goes further than homeowners expect."
   },
   {
    "p": "Golden City Remodeling handles window replacement as a project on its own or as part of a larger home improvement job."
   }
  ],
  "sections": WINDOWS_SECTIONS, // this page has its own layout: components/WindowsPage.jsx, words in data/windows.js
  "gallery": []
 },
 "/earthquake-retrofitting/": {
  "path": "/earthquake-retrofitting/",
  "group": "residential",
  "label": "Foundation Retrofitting",
  "title": "Earthquake retrofitting — securing your foundation",
  "description": "Bolt your house to its foundation with seismic retrofitting before the next California earthquake. Get a free foundation retrofitting estimate from GCR.",
  "image": "/images/retrofit-post-and-beam.webp",
  "imageAlt": "Metal brackets securing wood posts to a beam in a crawl space",
  "h1": "We bolt your home to its foundation.",
  "intro": [
   {
    "p": "We work in one of the world’s most active earthquake zones. The U.S. Geological Survey puts the chance of a magnitude 6.7 earthquake in the next 30 years at 60% in the Los Angeles region and 72% in the San Francisco Bay Area."
   },
   {
    "p": "We know large quakes are not the only threat. The small tremors that happen far more often can wear on a house a little at a time. Our foundation earthquake retrofitting lets you know your home and family are better protected from both."
   }
  ],
  "sections": RETROFIT_SECTIONS, // this page has its own layout: components/RetrofitPage.jsx, words in data/retrofit.js
  "gallery": []
 },
 "/patio-covers/": {
  "path": "/patio-covers/",
  "group": "residential",
  "label": "Patio Covers",
  "title": "Patio covers — insulated, lattice and Alumawood options",
  "description": "Choose an Alumawood, insulated or lattice patio cover, designed, permitted and built by Golden City Remodeling. Carports too. Request a free estimate.",
  "image": "/images/patio-pergola-fire-pit-sunset.webp",
  "imageAlt": "A wood pergola on a patio with a fire pit and a deck at sunset",
  "h1": "We build patio covers that shade your yard.",
  "intro": [
   {
    "p": "We build each patio cover to turn your backyard into a room you can use whatever the weather, rain included. Whether we add your first patio cover or replace a worn one, you get a space for cooking, reading, hosting friends or simply spending time with family."
   },
   {
    "p": "When the patio itself is too small or worn, we fix that first. Our pavers and cement crews lay a new patio with quality paving stones from a dealer we trust, and then we build the cover over it. As a General B contractor, we handle both parts of the job."
   }
  ],
  "sections": PATIO_SECTIONS, // this page has its own layout: components/PatioPage.jsx, words in data/patio.js
  "gallery": []
 },
 "/pavers-and-cement/": {
  "path": "/pavers-and-cement/",
  "group": "residential",
  "label": "Pavers and Cement",
  "title": "Pavers and concrete for driveways, paths and patios",
  "description": "Lay interlocking Angelus Paving Stones or concrete for your driveway, walkway or patio, installed by Golden City Remodeling. Ask about financing.",
  "image": "/images/concrete-paver-driveway-grass-joints.webp",
  "imageAlt": "A driveway of large concrete pavers with grass between them, leading to a wood garage door",
  "h1": "We lay pavers from driveway to doorstep.",
  "intro": [
   {
    "p": "We install interlocking paving stones that turn a tired concrete driveway or walkway into one of the most noticeable upgrades you can make. Our pavers dress up the front of your house, stand up to years of use and add to what your property is worth."
   },
   {
    "p": "Golden City Remodeling installs pavers and cement for homeowners, and our crews give close attention to every detail that makes an installation last."
   }
  ],
  "sections": PAVERS_SECTIONS, // this page has its own layout: components/PaversPage.jsx, words in data/pavers.js
  "gallery": []
 },
 "/solar-panel/": {
  "path": "/solar-panel/",
  "group": "residential",
  "label": "Solar Panels",
  "title": "Solar panels and Tesla Powerwall battery storage",
  "description": "Go solar with low-profile solar panels for your roof and Tesla Powerwall storage, with upfront pricing and financing options from Golden City Remodeling.",
  "image": "/images/solar-panel-home.webp",
  "imageAlt": "Two rows of solar panels on the shingle roof of a single-story stucco home",
  "h1": "We plan solar around the roof you have.",
  "intro": [
   {
    "p": "We install solar panels for the growing number of homeowners who want to make their own power from sunlight. The appeal is simple: lower energy costs, a lighter footprint on the environment and a home that is worth more."
   },
   {
    "p": "We set it up so your daily routine doesn’t change. You keep running the air conditioning, the television, the Wi-Fi and your appliances, only now on energy that starts with the sun."
   }
  ],
  "sections": SOLAR_SECTIONS, // this page has its own layout: components/SolarPage.jsx, words in data/solar.js
  "gallery": []
 },
 "/foundation-repair/": {
  "path": "/foundation-repair/",
  "group": "residential",
  "label": "Foundation Repair",
  "title": "Foundation repair — cracks, uneven floors and sticking doors",
    "metaTopic": "Foundation repair contractor",
  "description": "Spot zig-zag cracks, uneven floors and doors out of square early, then have Golden City Remodeling inspect and repair your home’s foundation.",
  "image": "/images/foundation-repair.webp",
  "imageAlt": "Diagonal crack in a concrete foundation beneath a stucco wall",
  "h1": "We handle foundation repair before small cracks spread.",
  "intro": [
   {
    "p": "We take foundation repair seriously because your foundation carries the load of the whole house and passes it down into the ground. When it is damaged, that weight can shift, and the rest of your home can be seriously harmed as a result. That is when a foundation repair becomes necessary."
   },
   {
    "p": "In California, earthquakes are behind much of the foundation damage we see. After a significant quake, we recommend having a professional inspect your foundation or checking it yourself. Catching damage early keeps it from getting worse, and once you find it, we advise repairing it as soon as possible."
   }
  ],
  "sections": FOUNDATION_SECTIONS, // this page has its own layout: components/FoundationPage.jsx, words in data/foundation.js
  "gallery": []
 },
 "/siding-replacement/": {
  "path": "/siding-replacement/",
  "group": "residential",
  "label": "Siding Replacement",
  "title": "Siding replacement — vinyl and stucco options",
  "description": "Repair or replace damaged vinyl or stucco house siding with an exterior home remodeling contractor. Free estimates.",
  "image": "/images/black-siding-home-wood-garage.webp",
  "imageAlt": "A single-story home with black vertical siding and a wood garage door at sunset",
  "h1": "We replace cracked stucco and worn vinyl siding.",
  "intro": [
   {
    "p": "We replace siding, your home’s outer shell. It keeps the weather out and makes up much of what people see when they look at your house. Once it is damaged or badly aged, it can no longer do either job well, and the value of the property drops along with it."
   },
   {
    "p": "That is why we put siding near the top of the list of exterior features to check and maintain regularly. Golden City Remodeling has replaced siding for many homeowners, and we keep houses good-looking and sealed against the elements."
   }
  ],
  "sections": SIDING_SECTIONS, // this page has its own layout: components/SidingPage.jsx, words in data/siding.js
  "gallery": []
 },
 "/commercial-exterior-services/": {
  "path": "/commercial-exterior-services/",
  "group": "commercial",
  "label": "Commercial Exterior Painting",
  "title": "Commercial exterior painting for offices, shops and apartments",
  "description": "Repaint offices, retail, industrial and apartment buildings with careful prep, a full primer coat and a clear price with no hidden fees.",
  "image": "https://gcr-socal.com/wp-content/uploads/2020/08/Commercial-Exterior-painters-1024x683-1.jpg",
  "imageAlt": "A painter in a high-visibility vest brushing pale yellow paint onto the trim around a window",
  "h1": "We give your commercial building a fresh coat.",
  "intro": [
   {
    "p": "Golden City Remodeling handles commercial exterior painting for offices, storefronts, industrial sites and apartment buildings, and our crews also take on projects for government properties. We know a customer, client or tenant judges your building by its outside first."
   },
   {
    "p": "Whatever property you manage, we plan the paint job so it looks cared for and keeps its value up. Here’s how we approach commercial work and what our painters bring to it."
   }
  ],
  "sections": COMMERCIAL_PAINT_SECTIONS, // this page has its own layout: components/CommercialPaintPage.jsx, words in data/commercialPaint.js
  "gallery": []
 },
 "/commercial-roofing-services/": {
  "path": "/commercial-roofing-services/",
  "group": "commercial",
  "label": "Commercial Roofing Services",
  "title": "Commercial roofing — inspections, repairs and replacement",
  "description": "Get commercial roof repair, replacement, inspections and maintenance for apartment, retail, office, hotel and industrial buildings.",
  "h1": "We plan commercial roof work around your business.",
  "intro": [
   {
    "p": "We look after the commercial roof that stands between your business and the weather all year. When it’s sound, it protects your staff, customers, tenants and the long-term value of the property. Ignored, it puts all of them at risk and turns small problems into costly ones."
   },
   {
    "p": "Golden City Remodeling handles commercial roofs of every size, from a single leak to a new roof on a large commercial or government building. We specialize in low-slope and flat roofing systems for apartment and multifamily buildings, hotels, offices, retail centers and industrial sites."
   }
  ],
  "sections": [
   {
    "heading": "What our commercial roofers take on",
    "blocks": [
     {
      "p": "We know not every building needs a new roof. We find out what yours actually needs and recommend the right service, whether that’s a repair, a full replacement, a new installation or a regular maintenance plan."
     },
     {
      "list": [
       "Repairs: we fix leaks, damaged areas and worn sections before the damage spreads.",
       "Replacement and installation: we put on a complete new roofing system when the old one has reached its limit.",
       "Inspections: we take a close look at the entire roof, then give you a full report on its condition.",
       "Maintenance programs: we provide scheduled care that helps your roof last longer and protects your investment."
      ]
     },
     {
      "p": "Before recommending anything, our roofers look at how your building is used and what you need from its roof. We always aim for a roof that is durable and efficient for your property instead of a one-size-fits-all package."
     },
     {
      "h3": "Why we recommend regular inspections"
     },
     {
      "p": "We recommend having a commercial roof inspected twice a year. After each visit, we give you a full report that explains the condition of the roof, any problems we found and the work you’re likely to need in the future. Our blog covers the reasons for routine commercial roof inspections in more detail."
     }
    ]
   },
   {
    "heading": "We help you choose the right roofing system",
    "blocks": [
     {
      "p": "We start every project with an inspection, then give you a plain explanation of what we found and a detailed estimate. Next, we weigh what you want to spend, how your roof is built and what you need it to do, and help you settle on a system."
     },
     {
      "p": "We source our commercial roofing materials from CertainTeed. Their products meet our standards and give our clients a wide range of options, including:"
     },
     {
      "list": [
       "TPO/PVC single-ply roofing",
       "Roll shingle roofing",
       "Polyurethane foam roofing systems",
       "Elastomeric coating systems",
       "Acrylic coating systems",
       "Silicone coating systems",
       "Other systems suited to your building"
      ]
     },
     {
      "p": "We don’t leave you to sort through these choices alone. Our inspection and estimate point you to the system that fits your property best, and once you decide, our crews get to work."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/3.-Foam-anf-1st-Elastomeric-commercial-roof.jpeg",
      "alt": "Aerial view of an apartment building roof as workers apply the final coating"
     }
    ]
   },
   {
    "heading": "What we bring to your commercial roof",
    "blocks": [
     {
      "p": "Our crews bring years of commercial roofing experience. We assess the existing structure, choose the right solution and follow current industry practices, working with care and precision from start to finish."
     },
     {
      "p": "We hold a General B license and a C-39 roofing license, and our trained crews are ready for whatever comes up on the job site. We keep our pricing competitive and offer easy financing, and about 70% of our work comes from returning or referred clients."
     },
     {
      "p": "We also want the experience to be easy. From the first call to the final walk-through, we tell you who is running your project, what comes next and how the work is going."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Webp.net-resizeimage-1-min-1024x767-1.jpg",
      "alt": "GCR roofers replacing an apartment building roof on a sunny day"
     }
    ]
   },
   {
    "heading": "Our guarantee and the manufacturer’s warranty",
    "blocks": [
     {
      "p": "We see ourselves as your neighbors, and we want the roofs we build to last. Every material we install carries the manufacturer’s warranty."
     },
     {
      "p": "We stand behind our own work too. If a problem with our service ever comes up, we pay for the labor, materials and anything else it takes to correct it. That gives building owners one more reason to hire us with confidence."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Webp.net-resizeimage-2-min-1024x767-1.jpg",
      "alt": "A commercial building with a newly replaced roof that combines several roofing types"
     }
    ]
   },
   {
    "heading": "Book a free consultation with us",
    "blocks": [
     {
      "p": "We start every job, from a quick fix to a complete replacement, with a conversation. Call Golden City Remodeling at (650) 610-2484 to book a free consultation, estimate included. We’ll learn about your building, answer your questions and recommend a plan to protect your commercial property."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/commercial-remodeling/": {
  "path": "/commercial-remodeling/",
  "group": "commercial",
  "label": "Commercial Remodeling",
  "title": "Commercial remodeling for offices, restaurants and hotels",
  "description": "Expand or update your office, restaurant, bar, hotel or apartment building with commercial remodeling. Get a free estimate.",
  "image": "https://gcr-socal.com/wp-content/uploads/2021/05/Commercial-office-building.png",
  "imageAlt": "A modern glass and metal office building",
  "h1": "We remodel commercial spaces around your staff.",
  "intro": [
   {
    "p": "We handle commercial remodeling for businesses that have outgrown their building. Staff run out of room, daily operations slow down, or the space looks so dated that customers keep walking. Our commercial remodels and expansions deal with those problems at the source."
   },
   {
    "p": "Golden City Remodeling is a general contractor. We work directly with business owners and property owners to plan and build improvements that make a space work better, because a thoughtfully designed building supports your reputation instead of holding it back."
   }
  ],
  "sections": COMMERCIAL_REMODEL_SECTIONS, // this page has its own layout: components/CommercialRemodelPage.jsx, words in data/commercialRemodel.js
  "gallery": []
 },
 "/about-us/": {
  "path": "/about-us/",
  "group": "company",
  "label": "About Us",
  "title": "About Golden City Remodeling — our family and licenses",
  "description": "Meet Golden City Remodeling, a family-owned home remodeling contractor founded in 2014 and licensed General B, C-39 and C-33, with in-person estimates.",
  "h1": "Meet the family behind your remodel.",
  "intro": [],
  "sections": [
   {
    "heading": "A family business built on the trade",
    "blocks": [
     {
      "p": "Golden City Remodeling is a contractor owned and run by one family, serving homes and commercial buildings. Our family has worked in construction for more than 30 years, and in 2014 we put that experience to work by founding GCR."
     },
     {
      "p": "We live and work in the region we serve, so we think of our clients as neighbors. Our residential and commercial crews are known for careful preparation, guarantees that hold up and skill on everything from single remodels to full renovations."
     },
     {
      "p": "That approach keeps people coming back. About 70% of our work comes from returning clients or from people they sent our way."
     }
    ]
   },
   {
    "heading": "Licensed for the work we do",
    "blocks": [
     {
      "p": "GCR is a licensed General B contractor, and we also hold a C-39 roofing license and a C-33 painting license (CSLB #1011228). Those licenses, along with crews who specialize in different trades, let us take on small repairs and large projects alike and solve problems right on the job site."
     },
     {
      "img": "/images/staircase-oak-black-railing.webp",
      "alt": "An open oak staircase with a black metal railing beside tall black-framed windows"
     }
    ]
   },
   {
    "heading": "Many services, one team",
    "blocks": [
     {
      "p": "Plenty of clients hire us for one project and call again for the next. Our main services include:"
     },
     {
      "list": [
       "Roofing",
       "Exterior painting",
       "Foundation retrofitting",
       "Window installation",
       "Patio covers",
       "Solar panels",
       "Pavers and cement"
      ]
     },
     {
      "p": "We also take on:"
     },
     {
      "list": [
       "Kitchen remodels",
       "Bathroom remodels",
       "Driveway pavers",
       "Electrical panels and rewiring",
       "Stucco"
      ]
     },
     {
      "p": "Fair prices and simple financing make it easy to keep using the same trusted team for every project on your home or building. Think of us as one place to make your property feel new again."
     }
    ]
   },
   {
    "heading": "How we work with you",
    "blocks": [
     {
      "p": "We see ourselves as your partner rather than just your contractor, so we take the time to learn about you and your property before we start."
     },
     {
      "list": [
       "In-person estimates: we visit every property before we price a job, which gives you a more accurate number. When we can, we hand you a complete estimate on the spot.",
       "Transparent quotes: your quote lays out the cost of materials, installation and cleanup up front.",
       "Financing: payment options make it easier to move ahead with the project you want.",
       "Permits and inspections: we handle the planning, permits and installation and arrange the inspections, so you can simply wait for the finished result."
      ]
     }
    ]
   },
   {
    "heading": "Our warranty and service guarantee",
    "blocks": [
     {
      "p": "Letting a contractor onto your property takes trust. You need to know the crew will treat you, your family and your home with respect, and that the finished work will last."
     },
     {
      "p": "Every product we install comes with its manufacturer’s warranty. We add our own service guarantee on top: if a problem ever comes up with our work, we pay for whatever labor, materials or other expenses it takes to fix it. Our reputation depends on clients who are still happy years later."
     }
    ]
   },
   {
    "heading": "Crews trained to our standards",
    "blocks": [
     {
      "p": "Good work depends on good people. We hire experienced specialists in each trade so most issues can be handled right away, and we personally train every new hire in our company standards and values."
     },
     {
      "p": "On every job, our crews treat your home or building with care and show respect for your property and your family."
     }
    ]
   },
   {
    "heading": "Why quality comes first",
    "blocks": [
     {
      "p": "As a local company, we rely on repeat clients and word of mouth, so every residential and commercial project has to be done right. Our crews pair long experience in their fields with current industry methods and close attention to detail."
     },
     {
      "p": "We enjoy what we do, and each new project is a chance to make a real difference for the families and businesses around us."
     },
     {
      "p": "Ready to talk about your project? Call (650) 610-2484 to schedule a free in-person estimate."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/careers/": {
  "path": "/careers/",
  "group": "company",
  "label": "Careers",
  "title": "Roofing jobs at Golden City Remodeling",
  "description": "Explore roofer and crew manager roles at Golden City Remodeling. Learn about training, benefits and how to apply.",
  "h1": "Build your roofing career with our team.",
  "intro": [],
  "sections": [
   {
    "heading": "Build your career with our roofing team",
    "blocks": [
     {
      "p": "Golden City Remodeling is always looking for skilled, experienced people who know their trade. We offer many services, but we’re best known for our roofing work."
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
  "description": "Learn what Golden City Remodeling collects through the contact form, how we use it and how to request a copy or deletion of your information.",
  "h1": "Privacy policy",
  "intro": [
   {
    "p": "Last updated: November 30, 2026"
   },
   {
    "p": "This policy explains what personal information Golden City Remodeling, Inc. collects through this website and what we do with it. In short, we only collect what you type into our contact form, and we use it only to answer you."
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
      "p": "When you fill out the contact form, we receive the details you enter: your name, email address, phone number, the service you’re interested in and your message. That is the only personal information this website collects."
     },
     {
      "h3": "How we use it"
     },
     {
      "p": "Your form submission is emailed to our office through Resend, an email delivery provider. Our team uses it to reply to you, answer your questions and set up an estimate if you ask for one."
     },
     {
      "h3": "What we don’t do"
     },
     {
      "p": "We don’t sell your information, and we don’t use it for advertising."
     },
     {
      "h3": "Cookies"
     },
     {
      "p": "This website does not set tracking or advertising cookies."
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
