// Service, city and company pages, one entry per address (the current site's addresses, so nothing has to redirect). The facts and
// photos come from the company's current site (gcr-socal.com, read November 30 2026); every word was rewritten for this site at the owner's
// request (no copied text). Blocks: { p }, { h3 }, { h4 }, { list }, { img, alt }. A paragraph or list item may open with "Label: ", shown
// in bold. "image" is the page photo for pages with no photo in their text, "gallery" holds the page's project photos (still served from the current site, see next.config.mjs).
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
  "image": "/images/whole-home-remodel-living-room-kitchen.webp",
  "imageAlt": "An open living room and kitchen under wood ceiling beams, with glass doors onto a garden patio",
  "h1": "One home remodeling contractor for every room.",
  "intro": [
   {
    "p": "As your home remodeling contractor, we walk through the house with you before we plan a full remodel. We want to see where everyone crowds into the kitchen, which rooms sit empty and where you need more storage, because those details shape the floor plan."
   },
   {
    "p": "We treat a whole-home remodel as one project, from the kitchen and bathrooms to the living spaces, instead of a string of separate jobs. Because we plan them together, we decide the layout, the plumbing and the wiring once and build each room to fit the others."
   }
  ],
  "sections": [
   {
    "heading": "We plan the rooms together",
    "blocks": [
     {
      "img": "/images/oak-kitchen.webp",
      "alt": "Open kitchen with oak cabinets and a waterfall island"
     },
     {
      "p": "We know moving a kitchen doorway can give you a longer counter and change how you reach the dining room, so we look at both sides of each wall before we settle on a layout."
     }
    ]
   },
   {
    "heading": "We coordinate the work",
    "blocks": [
     {
      "p": "Golden City Remodeling is a licensed general contractor, so we handle the design, permits and construction and the whole remodel runs through one contractor. We review the scope with you before work begins and walk through the finished rooms together."
     }
    ]
   },
   {
    "heading": "From the first visit to the final walkthrough",
    "blocks": [
     {
      "p": "We run every remodel along the same path, and our project manager keeps you posted at each step."
     },
     {
      "list": [
       "We visit, listen and measure the rooms",
       "We draw the new layout and review it with you",
       "We prepare the plans and apply for the permits",
       "We build, with the city’s inspections along the way",
       "We walk through the finished rooms with you"
      ]
     }
    ]
   },
   {
    "heading": "We start with kitchen and bathroom remodeling",
    "blocks": [
     {
      "p": "We begin most full home remodels with kitchen remodeling. Kitchens and bathrooms hold most of a home’s plumbing, wiring and ventilation, so they shape the rest of the plan. When we keep a sink or a toilet close to where the pipes already run, more of the budget is left for the finishes you’ll see every day."
     },
     {
      "p": "We move on to living rooms and bedrooms next. Opening a wall, adding a window or moving a closet changes how light and people move through the house, so we check what each wall carries before we suggest taking it out."
     }
    ]
   },
   {
    "heading": "What can we keep to control costs?",
    "blocks": [
     {
      "p": "We start by asking which features you’d miss if they were gone. Keeping a good hardwood floor or a kitchen layout you like can leave more of your budget for the changes that matter to you, and we check how each choice affects the rest of the work."
     }
    ]
   },
   {
    "heading": "Can we stay home during the remodel?",
    "blocks": [
     {
      "p": "We map out when you’ll lose access to your kitchen, bathrooms and entrances. If the only bathroom needs work or the whole house will be open at once, we talk through a temporary move with you before you settle on a schedule."
     }
    ]
   },
   {
    "heading": "How to choose a home remodeling contractor",
    "blocks": [
     {
      "p": "We answer each of these questions at every estimate, and they sort contractors quickly when you compare them for a home remodel."
     },
     {
      "list": [
       "Is the contractor licensed? Look the number up with the Contractors State License Board (ours is #1011228)",
       "Who runs the job day to day? With us, it’s our project manager",
       "Who prepares the plans and applies for the permits? We do",
       "Is the estimate written after a visit to your home?",
       "Who walks through the finished rooms with you at the end?"
      ]
     }
    ]
   },
   {
    "heading": "What we ask you to bring to the estimate",
    "blocks": [
     {
      "p": "We find a few notes make the first visit more useful, and they help us price the work you actually want."
     },
     {
      "list": [
       "The rooms that feel crowded, and when",
       "What you want to keep, from flooring to built-ins",
       "How long you could manage without a kitchen or a bathroom",
       "Anything you know about the house, such as past repairs or additions"
      ]
     }
    ]
   }
  ],
  "gallery": []
 },
 "/room-additions/": {
  "path": "/room-additions/",
  "group": "residential",
  "label": "Room Additions",
  "title": "Room additions — bedrooms, family rooms and more",
    "metaTopic": "Home addition contractor",
  "description": "Plan a home addition with one contractor for design, permits and construction. See where a new bedroom or family room could fit on your lot.",
  "image": "/images/room-addition-two-story-home.webp",
  "imageAlt": "A two-story home with a wood-clad entry, a second-floor balcony and a drought-tolerant front yard",
  "h1": "We build a home addition that belongs.",
  "intro": [
   {
    "p": "Golden City Remodeling is a home addition contractor that designs and builds room additions, from bedrooms to family rooms. We start where the new room meets the house. A bedroom needs a quiet approach, while a family room might open directly off the kitchen."
   }
  ],
  "sections": [
   {
    "heading": "Where we fit the addition",
    "blocks": [
     {
      "p": "We walk the property with you and weigh how much yard you want to keep, which windows bring daylight into existing rooms and where a new doorway makes sense."
     }
    ]
   },
   {
    "heading": "How we connect the new room",
    "blocks": [
     {
      "p": "Our team plans the foundation, roof connection and exterior finishes together. Inside, we look at floor levels, trim and door placement so the transition feels natural."
     }
    ]
   },
   {
    "heading": "A bump-out or a full room addition?",
    "blocks": [
     {
      "p": "We plan two kinds of additions. A bump-out pushes one wall of an existing room outward to give a kitchen, a bathroom or a living room more space. A full room addition adds a new room, with its own foundation and roof, that connects to the house through a new doorway. We look at both on your lot and show you what each would change inside and out."
     },
     {
      "list": [
       "Bedroom or primary suite: we place it in a quiet corner of the house, often with its own bathroom",
       "Family room: we usually put it off the kitchen, where the household already gathers",
       "Kitchen extension: we bump out a wall to make room for an island or a dining area",
       "Home office: we give it its own door, away from the busiest part of the house"
      ]
     }
    ]
   },
   {
    "heading": "We start with plans and permits",
    "blocks": [
     {
      "p": "We prepare plans for the new room and apply for the permits your city requires before anything is built. Local rules set how close an addition can sit to the property lines and how much of the lot it can cover, so we check them early, while the layout is still easy to change."
     }
    ]
   },
   {
    "heading": "How we build a room addition",
    "blocks": [
     {
      "p": "We follow the same order the house itself was built in."
     },
     {
      "list": [
       "A foundation for the new room",
       "Framing for the walls and the roof",
       "A roof tied into the existing roofline",
       "Plumbing and electrical, inspected before the walls close",
       "Insulation, drywall and finishes",
       "Opening the wall into the house"
      ]
     },
     {
      "p": "We usually open the wall into the house near the end, so most of the work happens outside your living space."
     }
    ]
   },
   {
    "heading": "We make it look like it was always there",
    "blocks": [
     {
      "p": "Our crew matches the roofline, the siding or stucco, the windows and the trim outside. Inside, we match the floor height, the door style and the paint, so the new room reads as part of the home rather than an add-on."
     }
    ]
   },
   {
    "heading": "What affects the price of a room addition?",
    "blocks": [
     {
      "p": "We price a bedroom and a bathroom of the same size differently, because they involve different work. We look at how far new plumbing would travel, where the foundation meets the house and whether we need to move existing windows or doors."
     }
    ]
   },
   {
    "heading": "What should we check before choosing a location?",
    "blocks": [
     {
      "p": "We ask you to show us the part of the yard you want to keep. Then we look at access for construction, the distance to property lines and the path from the new room to the nearest bathroom, and we review local planning requirements before finalizing the layout."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/adu-garage-conversions/": {
  "path": "/adu-garage-conversions/",
  "group": "residential",
  "label": "ADU & Garage Conversions",
  "title": "ADUs and garage conversions — compare your options",
    "metaTopic": "ADU contractor & garage conversions",
  "description": "Convert your garage into living space or build a backyard ADU. Compare both with an ADU contractor who plans the entrance, kitchen and bath.",
  "image": "/images/adu-backyard-wood-stucco.webp",
  "imageAlt": "A detached backyard ADU with wood siding, white stucco and wide glass doors onto a patio",
  "h1": "We build ADUs and garage conversions with private entrances.",
  "intro": [
   {
    "p": "Golden City Remodeling is an ADU contractor that plans ADUs and garage conversions around the person who will live there. For a parent moving closer to family, we know a short path to the main house and a private entrance can both matter."
   }
  ],
  "sections": [
   {
    "heading": "Can you convert your garage into living space?",
    "blocks": [
     {
      "p": "We start with the garage floor, ceiling, windows and utility connections, then work through where the kitchen, bathroom and sleeping area could fit and what storage you would lose."
     },
     {
      "img": "/images/adu-backyard-wood-stucco.webp",
      "alt": "A detached backyard ADU with wood siding, white stucco and wide glass doors onto a patio"
     }
    ]
   },
   {
    "heading": "When we suggest a separate ADU",
    "blocks": [
     {
      "img": "/images/adu-kitchenette.webp",
      "alt": "Compact ADU with a skylight, oak kitchenette and garden doors"
     },
     {
      "p": "We explore a detached accessory dwelling unit when you want to keep the garage. We look at access from the street, privacy between windows and how much outdoor space each household would have."
     },
     {
      "img": "/images/adu-backyard-patio-olive-tree.webp",
      "alt": "A detached ADU in a back yard, its sliding doors open to a stone patio with two chairs and an olive tree"
     }
    ]
   },
   {
    "heading": "Garage conversion or detached ADU?",
    "blocks": [
     {
      "p": "A garage conversion starts with walls, a roof and a floor that are already there, which can make it the simpler path. We build a detached ADU new from the foundation up, which gives you more freedom over its size, its layout and where it sits on the lot, and lets you keep the garage."
     },
     {
      "p": "Our team walks through both options with you on site, so you can see what each would mean for your yard, your parking and the person moving in."
     }
    ]
   },
   {
    "heading": "Which kind of ADU fits your lot?",
    "blocks": [
     {
      "p": "We check your city’s rules on the first visit, because accessory dwelling units come in a few forms and those rules decide which ones your lot allows and how large each can be."
     },
     {
      "list": [
       "Detached ADU: a separate small home in the back yard",
       "Attached ADU: built onto the side or back of the house, with its own entrance",
       "Garage conversion: an existing garage turned into living space",
       "Junior ADU: a smaller unit made from space inside the house, with its own entrance"
      ]
     }
    ]
   },
   {
    "heading": "How we handle ADU plans and permits",
    "blocks": [
     {
      "p": "An ADU is a home of its own, so it goes through your city’s plan review before construction starts. We prepare the drawings and handle the permit application, and our project manager keeps you updated while the city reviews them."
     }
    ]
   },
   {
    "heading": "How we plan utilities for a second home",
    "blocks": [
     {
      "p": "We know water, sewer and electrical service decide much of the layout. Before the floor plan is final, we check where the lines run today, whether the main electrical panel can carry a second kitchen and bathroom, and how far new lines would need to travel."
     }
    ]
   },
   {
    "heading": "What affects the cost of a garage conversion?",
    "blocks": [
     {
      "p": "We start a garage conversion with the walls already standing. We check the floor level, condition of the structure and distance to water, sewer and electrical connections. Placing a bathroom close to existing plumbing can change how much of the floor we need to open."
     }
    ]
   },
   {
    "heading": "How do we plan for privacy?",
    "blocks": [
     {
      "p": "We walk the route from the street to the new front door, then look at where the main house faces the ADU. We may shift a window or turn the entrance toward a side path to give both households more privacy."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/kitchen-remodeling/": {
  "path": "/kitchen-remodeling/",
  "group": "residential",
  "label": "Kitchen Remodeling",
  "title": "Kitchen remodeling — layouts, cabinets and permits",
  "metaTopic": "Kitchen remodeling contractor",
  "description": "Plan your kitchen remodel with one contractor for the layout, cabinets, plumbing, wiring and permits.",
  "image": "/images/oak-kitchen.webp",
  "imageAlt": "Open kitchen with oak cabinets and a waterfall island",
  "h1": "We plan kitchen remodeling around how you cook.",
  "intro": [
   {
    "p": "Golden City Remodeling is a kitchen remodeling contractor that starts with how your household uses the room: who cooks, where the groceries land and where everyone gathers while dinner is made. Those habits tell us where the sink, the range and the refrigerator belong."
   },
   {
    "p": "A kitchen holds more plumbing, wiring and ventilation than almost any other room, so our remodels reach into the walls and the floor as much as the cabinets. We plan all of it as one project, and our project manager runs it from the first visit to the final walkthrough."
   }
  ],
  "sections": [
   {
    "heading": "We fit the layout to the room",
    "blocks": [
     {
      "p": "We let the shape of the room narrow the choice. Then we draw the options to scale, so you can compare the walking paths and the counter space before a single wall changes."
     },
     {
      "list": [
       "Galley: two facing runs of counter that make good use of a narrow room",
       "L-shape: counters along two walls, leaving the room open to a table",
       "U-shape: counters on three sides, for the most storage and work surface",
       "Island: a work surface or seating in the middle, which we plan where the room is wide enough to walk around it"
      ]
     }
    ]
   },
   {
    "heading": "Should we keep the plumbing or move it?",
    "blocks": [
     {
      "p": "We show you what each move involves before you decide. Putting the sink in an island means we run new supply and drain lines under the floor, and moving the range can mean a new gas line or circuit and a new route for the hood to vent outside. When we keep them close to where the lines already run, more of the budget can go to the cabinets and counters you will see every day."
     }
    ]
   },
   {
    "heading": "We ask for the appliances before the cabinets",
    "blocks": [
     {
      "p": "We ask you to choose the appliances early, because the cabinet sizes, outlets and circuits all depend on them. A wider refrigerator or a range with a larger hood changes our cabinet plan, and an induction cooktop or a second oven may need its own circuit."
     }
    ]
   },
   {
    "heading": "The permits we handle for your kitchen",
    "blocks": [
     {
      "p": "Work that changes plumbing, wiring, gas lines, ventilation or walls generally needs a permit, and the city inspects it before we close the walls. We check what your city requires, prepare the plans, apply for the permits and arrange the inspections, so we deal with the building department and you don’t have to."
     }
    ]
   },
   {
    "heading": "We run every kitchen remodel the same way",
    "blocks": [
     {
      "p": "We take every kitchen remodel down the same path, and our project manager keeps you posted at each step."
     },
     {
      "list": [
       "We visit, listen and measure your kitchen",
       "We draw the layout and go over it with you",
       "You choose the cabinets, counters and appliances",
       "We prepare the plans and apply for the permits",
       "We open the walls and run the plumbing and wiring, inspected before we close them",
       "We install the cabinets, counters, fixtures and finishes",
       "We walk you through the finished kitchen"
      ]
     }
    ]
   },
   {
    "heading": "We plan for the days without a kitchen",
    "blocks": [
     {
      "p": "We take the kitchen out of use for part of the remodel, and we tell you ahead of time which stretch of the work that is and which days the water or power will be off. That gives you time to set up a small temporary kitchen elsewhere in the house."
     }
    ]
   },
   {
    "heading": "What we ask you to bring to the estimate",
    "blocks": [
     {
      "p": "A few notes from you make our first visit more useful and help us price the kitchen you actually want."
     },
     {
      "list": [
       "What frustrates you about the kitchen today",
       "Photos of kitchens you like",
       "The appliances you want to keep or buy",
       "How many people cook at once, and how often"
      ]
     }
    ]
   }
  ],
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
  "sections": [
   {
    "heading": "We help you choose a shower, a tub or both",
    "blocks": [
     {
      "p": "A walk-in shower is easier to step into and to clean, while a tub suits small children and long soaks. When it is the only tub in the house, we talk through who still needs one before our crew takes it out."
     }
    ]
   },
   {
    "heading": "We waterproof and vent before we tile",
    "blocks": [
     {
      "p": "We know tile and grout are not waterproof on their own. So behind a new shower we install a waterproof membrane and slope the floor to the drain, and we vent the exhaust fan outside rather than into the attic, so moisture leaves the room instead of feeding mold."
     }
    ]
   },
   {
    "heading": "How we plan the vanity, storage and lighting",
    "blocks": [
     {
      "p": "We size the vanity to the room and the people using it: one sink or two, drawers or doors, a medicine cabinet or open shelves. We treat light at the mirror as seriously as the ceiling light, and we plan the wiring for both before the walls close."
     }
    ]
   },
   {
    "heading": "We plan for easier access",
    "blocks": [
     {
      "p": "When anyone in the house moves less easily, or you plan to stay for years, we suggest a few choices that make the room safer now and later."
     },
     {
      "list": [
       "Curbless shower: no ledge to step over",
       "Blocking in the walls: solid backing we add where grab bars can go, now or later",
       "Wider doorway: room for a walker or a wheelchair",
       "Comfort-height toilet and a handheld shower head"
      ]
     }
    ]
   },
   {
    "heading": "The permits we handle for your bathroom",
    "blocks": [
     {
      "p": "Moving a toilet, shower or sink, adding a circuit or a fan, or changing a wall generally needs a permit, and the city inspects the plumbing and wiring before we close the walls. We check what your city requires, prepare the plans, apply for the permits and arrange the inspections for you."
     }
    ]
   },
   {
    "heading": "We run every bathroom remodel the same way",
    "blocks": [
     {
      "p": "We take every bathroom remodel down the same path, and our project manager keeps you posted at each step."
     },
     {
      "list": [
       "We visit, listen and measure your bathroom",
       "We plan the layout and go over it with you",
       "You choose the tile, fixtures and vanity",
       "We prepare the plans and apply for the permits",
       "We remove the old finishes and check the framing and pipes",
       "We run the plumbing and wiring, inspected before we close the walls",
       "We waterproof, tile and install the fixtures",
       "We walk you through the finished bathroom"
      ]
     }
    ]
   },
   {
    "heading": "We schedule around your only bathroom",
    "blocks": [
     {
      "p": "When the house has one bathroom, we put the schedule first. We tell you ahead of time which days the toilet and shower will be out of use, and we talk through the options with you before you settle on a start date."
     }
    ]
   },
   {
    "heading": "What we ask you to bring to the estimate",
    "blocks": [
     {
      "p": "A few notes from you make our first visit more useful and help us price the work you want."
     },
     {
      "list": [
       "What bothers you about the bathroom today",
       "Photos of bathrooms you like",
       "Who uses the room, and at what times of day",
       "Any leaks, soft spots or mold you have noticed"
      ]
     }
    ]
   }
  ],
  "gallery": []
 },
 "/lifetime-paint/": {
  "path": "/lifetime-paint/",
  "group": "residential",
  "label": "Lifetime Paint",
  "title": "Cool Life exterior paint — a heat-reflective coating",
  "description": "Protect your home’s exterior with Cool Life lifetime paint, a thick UV-reflective coating applied by factory-trained crews. Get a free estimate.",
  "h1": "Our Cool Life coating reflects the sun’s heat.",
  "intro": [
   {
    "p": "We apply lifetime paint so you can protect your exterior for the long run instead of planning on another repaint every few years. Your house is probably the largest purchase you will ever make, and its exterior takes the full force of the weather year after year."
   },
   {
    "p": "Golden City Remodeling recommends Cool Life™. The coating is made locally and formulated for the hot summers, dry and windy autumns and wet winters we see here."
   }
  ],
  "sections": [
   {
    "heading": "Why we choose Cool Life over ordinary paint",
    "blocks": [
     {
      "p": "We apply Cool Life far thicker than a standard exterior paint, and that body is where its staying power comes from. Here is what it gives the homeowners we paint for:"
     },
     {
      "list": [
       "Sun protection: The coating bounces the sun’s ultraviolet rays away from your walls. We call it sunscreen for the outside of your house, and it lets the color fade much more slowly.",
       "A cooler house: UV rays bounce off instead of soaking in, so your walls take in less heat and the rooms behind them can stay cooler for longer.",
       "Less upkeep: The coating is elastic, and the manufacturer stands behind it against defects that would cause early chipping, flaking, peeling or cracking. For you, that means fewer touch-ups over the years.",
       "A lifetime warranty: Cool Life carries a lifetime warranty covering the look and integrity of your exterior. We are glad to give you the detailed warranty terms."
      ]
     }
    ]
   },
   {
    "heading": "Why our factory training matters",
    "blocks": [
     {
      "p": "We know a coating like this only performs the way it should when it goes on correctly. Cool Life is meant to be installed only by technicians trained on it, and our installers have that factory training."
     },
     {
      "p": "Our crews learned both how to prepare your walls and how to apply the coating, so the finish bonds well and holds up the way the manufacturer intends."
     }
    ]
   },
   {
    "heading": "We keep pricing and financing straightforward",
    "blocks": [
     {
      "p": "We list the cost of materials, application and cleanup in your quote up front, so you know the full price before any work starts. If you would rather spread the cost out, we offer financing so you can protect your exterior now."
     },
     {
      "p": "Most important, we stand behind the finished product with our warranties, so you can count on being satisfied with the result."
     }
    ]
   },
   {
    "heading": "We’ll tell you if lifetime paint suits your home",
    "blocks": [
     {
      "p": "Thousands of homeowners have already chosen Cool Life to protect and improve their homes. Our project manager can look at your exterior during a free in-person estimate and explain what the coating would involve."
     },
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595 and we’ll get started."
     },
     {
      "img": "/images/lifetime-paint.webp",
      "alt": "Ivory stucco around an arched oak entry beneath a clay tile roof"
     },
     {
      "img": "/images/sage-ranch.webp",
      "alt": "Sage green ranch house with white trim and a garden path"
     },
     {
      "img": "/images/stucco-at-dusk.webp",
      "alt": "Two-story stucco home with a wood garage door at dusk"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/exterior-painting/": {
  "path": "/exterior-painting/",
  "group": "residential",
  "label": "Exterior Painting",
  "title": "Exterior house painting — prep, primer and finish coats",
    "metaTopic": "Exterior painting contractor",
  "description": "Refresh your home with exterior painting that starts with full prep and a complete primer coat, in Cool Life or Dunn-Edwards paint. Free estimates.",
  "h1": "Our exterior painting starts before the first coat.",
  "intro": [
   {
    "p": "Our new exterior paint changes how your house looks from the street, and its value goes beyond curb appeal. We add a protective layer against sun and weather that helps your property value. For many of the homeowners we paint for, it is the update that makes them love the house all over again."
   },
   {
    "p": "Golden City Remodeling paints homes, and our painters concentrate on the steps that decide how long a paint job lasts. We treat every client as a neighbor, from the first estimate to the final inspection."
   }
  ],
  "sections": [
   {
    "heading": "The exterior paints we recommend",
    "blocks": [
     {
      "p": "We know a finish is only as good as the paint under it, so we choose exterior products made to stand up to the weather. We recommend two of them, Cool Life™ coating and Dunn-Edwards Paints."
     },
     {
      "h3": "Cool Life™"
     },
     {
      "p": "We apply this lifetime coating because it reflects UV light. By reflecting ultraviolet heat, it can lower the outside temperature of your walls by as much as 37°F. That helps the inside of your home stay cooler and can trim your energy bills, and the coating keeps its color and integrity for many years."
     },
     {
      "h3": "Dunn-Edwards paints"
     },
     {
      "p": "We rely on Dunn-Edwards for our residential and commercial painting jobs alike. The company has been making paint since 1925, built around a simple aim of fine paint, good service and fair prices."
     }
    ]
   },
   {
    "heading": "How we paint your house, step by step",
    "blocks": [
     {
      "p": "We keep you informed at each stage, and we give you the price before we begin."
     },
     {
      "list": [
       "Site visit and quote: Our experienced project manager visits your home, looks over the exterior and gives you the cost of the project. We add no hidden fees later.",
       "Pressure wash: Our crew washes the entire exterior to strip away dirt and debris, so the new paint can grip the surface and protect it.",
       "Surface check: Once the house is clean, our crews look for cracked or damaged areas that would show through and spoil the new finish.",
       "Wood repair and sanding: We repair or replace damaged wood and sand the wood surfaces so they are sound and ready for primer.",
       "Full primer coat: We prime the whole house, not only the bare spots, so the topcoat bonds evenly everywhere.",
       "Finish coats: Our painters apply one or two coats of premium paint and take care around the trim and the other details of your home.",
       "Final inspection: Our GCR manager inspects the completed job to make sure you are fully satisfied with how your house looks."
      ]
     }
    ]
   },
   {
    "heading": "We fix whatever the prep uncovers",
    "blocks": [
     {
      "p": "We are a licensed General B contractor, so we deal with problems a painting-only company would have to hand off. When prep turns up something that needs attention, our crews fix it on the spot and keep the project moving."
     },
     {
      "p": "We agree on the budget and schedule with you at the start, so cost and timing stay clear throughout. Our crews follow current best practices, from assessing the exterior to choosing the right products for it."
     }
    ]
   },
   {
    "heading": "Our clients call us back",
    "blocks": [
     {
      "p": "We see preparing and painting a house as part science and part craft. About 70% of our projects come from returning clients or people they referred to us, and we take that as the best measure of our work."
     },
     {
      "p": "We offer competitive pricing and easy financing, and we aim to finish on time and within the budget we set with you. Call us at (310) 361-3271 or (818) 647-9595 and we’ll schedule your free estimate."
     },
     {
      "img": "/images/exterior-painting.webp",
      "alt": "Blue-green Craftsman bungalow with bright white trim and porch columns"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/rsz_fillo-painting-contractors_the-importance-of-exterior-painting_image-2-1024x683-1.jpg",
      "alt": "A painter brushing green paint onto wood siding"
     },
     {
      "img": "/images/cedar-entry.webp",
      "alt": "Two-story home with cedar cladding and a recessed entry"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/window-replacement/": {
  "path": "/window-replacement/",
  "group": "residential",
  "label": "Window Replacement",
  "title": "Window replacement — compare double-pane options",
  "description": "Swap drafty single-pane windows for argon-filled double-pane units from Milgard, Crystal and Value Windows. Get a free quote from GCR.",
  "h1": "Our window replacement keeps the light, not the drafts.",
  "intro": [
   {
    "p": "We know your windows do a lot. They let in light, warmth and fresh air, and they shape how your house looks inside and out. When yours fall short on more than one of those jobs, we suggest thinking about new ones, and the payoff often goes further than homeowners expect."
   },
   {
    "p": "Golden City Remodeling handles window replacement as a project on its own or as part of a larger home improvement job."
   }
  ],
  "sections": [
   {
    "heading": "We start with a visit from our window specialist",
    "blocks": [
     {
      "p": "First, we send one of our window specialists to your home. Our specialist explains your options, answers your questions and pins down exactly what your home needs, then gives you a complete quote."
     },
     {
      "p": "Most of our calls are about swapping old single-pane windows for insulated double-pane windows filled with argon gas. We install brands known for quality and durability, including:"
     },
     {
      "list": [
       "Milgard Windows",
       "Crystal®",
       "Value Windows"
      ]
     },
     {
      "p": "We want to hear it if you have a different style in mind. Every client wants something a little different, and our specialists are glad to talk through any window you are considering, along with the rest of your renovation."
     }
    ]
   },
   {
    "heading": "We schedule your installation around your project",
    "blocks": [
     {
      "p": "We plan the next step after the quote around your project. Many of our clients replace their windows during another renovation, and then we fit the window work into the larger schedule. When windows are the only job, we can begin right away."
     },
     {
      "p": "How long we take depends on how many windows you are replacing and what type they are. Once we have that information, our project manager can give you an estimated timeline."
     }
    ]
   },
   {
    "heading": "What our new windows do for your home",
    "blocks": [
     {
      "p": "When we upgrade your windows, we change how your home feels and what it is worth. Here is what to expect:"
     },
     {
      "list": [
       "Higher home value: Windows are easy to overlook during a renovation, yet buyers notice them. The new windows we install add to the value of your home, and our projects page shows how much they can change a room.",
       "Safety and security: We replace old or damaged windows with broken seals, weak locks or cracked glass, which give an intruder an easy way in and can turn into a health concern after weather damage.",
       "Cleaner indoor air: The well-sealed windows we install keep pollen, dust and dirt outside, so the air in your home stays cleaner.",
       "Lower energy use: Sunlight brings heat with it. The energy-efficient windows we fit limit how much UV light gets in, which keeps rooms cooler and trims your energy bill.",
       "A quieter house: Depending on the glass you pick, our new windows can block a lot of outside noise. Triple-pane and laminated glass are good at shutting out car horns, barking dogs and airplanes.",
       "A more finished remodel: We often find that new windows are the touch a kitchen or bathroom remodel was missing."
      ]
     }
    ]
   },
   {
    "heading": "We give you a clear, honest quote",
    "blocks": [
     {
      "p": "We explain each step so you can make informed choices, and we put no hidden fees in our quote. We look after your windows and your budget alike."
     },
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595 and we’ll set up a free in-person estimate."
     },
     {
      "img": "/images/window-replacement.webp",
      "alt": "Black-framed casement and picture windows overlooking a garden"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Assorted-tint-and-boating-2012-2013-56431-1024x683-1.jpg",
      "alt": "A technician installing a new window"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Ocean-Front-Home-Windows-1024x683-1.jpg",
      "alt": "New bedroom windows looking out over the ocean"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Windows-1-1024x683-1.jpg",
      "alt": "Floor-to-ceiling windows in a breakfast nook"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/earthquake-retrofitting/": {
  "path": "/earthquake-retrofitting/",
  "group": "residential",
  "label": "Foundation Retrofitting",
  "title": "Earthquake retrofitting — securing your foundation",
  "description": "Bolt your house to its foundation with seismic retrofitting before the next California earthquake. Get a free foundation retrofitting estimate from GCR.",
  "h1": "We bolt your home to its foundation.",
  "intro": [
   {
    "p": "We work in one of the world’s most active earthquake zones. The next big California earthquake is a question of when, not if, and the U.S. Geological Survey expects it within the next 100 years."
   },
   {
    "p": "We know large quakes are not the only threat. The small tremors that happen far more often can wear on a house a little at a time. Our foundation earthquake retrofitting lets you know your home and family are better protected from both."
   }
  ],
  "sections": [
   {
    "heading": "Why we retrofit so many older homes",
    "blocks": [
     {
      "p": "We see many homes, especially those built before 1985, with no secure connection to their foundations."
     },
     {
      "p": "We see more insurance companies encouraging, and in some cases requiring, homeowners to reinforce their houses, since nobody can predict when an earthquake will hit. Our seismic retrofitting and foundation bolting strengthen the connection between your house and its foundation, so you can rest easier."
     }
    ]
   },
   {
    "heading": "We find the weak points first",
    "blocks": [
     {
      "p": "Our team uses modern equipment to check whether your foundation is sound or needs reinforcing. We design the inspection to locate the vulnerable areas, so we put the retrofit exactly where it does the most good."
     },
     {
      "p": "A house we have properly retrofitted is better prepared for the gradual wear of frequent small tremors as well as the sudden damage a major earthquake can cause."
     }
    ]
   },
   {
    "heading": "How we retrofit your house",
    "blocks": [
     {
      "list": [
       "Assessment: We send a member of our crew to your property to evaluate the condition of your foundation.",
       "Bolting: Our crews pinpoint damaged or weak areas and fasten your house to its foundation with specialized tools.",
       "Finishing: Once the bolts are in place, we fill any cracks and add posts where they are needed so your house is properly secured."
      ]
     },
     {
      "p": "We finish many retrofits in only a few days. After that, your home is better protected against everyday tremors and a major quake alike."
     }
    ]
   },
   {
    "heading": "Why homeowners trust us with structural work",
    "blocks": [
     {
      "p": "Golden City Remodeling is known for quality roofing and structural work. We bring the same care, precision and service to earthquake retrofitting and foundation work, so your home is ready when the next major quake hits."
     },
     {
      "p": "We spell out materials, labor and cleanup in your quote before we start, and we offer financing if you would like to spread out the cost. Call us at (310) 361-3271 or (818) 647-9595 and we’ll schedule a free estimate."
     },
     {
      "img": "/images/retrofit-post-and-beam.webp",
      "alt": "Metal brackets securing wood posts to a beam in a crawl space"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/patio-covers/": {
  "path": "/patio-covers/",
  "group": "residential",
  "label": "Patio Covers",
  "title": "Patio covers — insulated, lattice and Alumawood options",
  "description": "Choose an Alumawood, insulated or lattice patio cover, designed, permitted and built by Golden City Remodeling. Carports too. Request a free estimate.",
  "h1": "We build patio covers that shade your yard.",
  "intro": [
   {
    "p": "We build each patio cover to turn your backyard into a room you can use whatever the weather, rain included. Whether we add your first patio cover or replace a worn one, you get a space for cooking, reading, hosting friends or simply spending time with family."
   },
   {
    "p": "When the patio itself is too small or worn, we fix that first. Our pavers and cement crews lay a new patio with quality paving stones from a dealer we trust, and then we build the cover over it. As a General B contractor, we handle both parts of the job."
   }
  ],
  "sections": [
   {
    "heading": "Three kinds of patio covers we build",
    "blocks": [
     {
      "p": "Our patio specialists help you choose a cover that suits your house and the way you plan to use the space. We build three types:"
     },
     {
      "list": [
       "Solid Alumawood: Full shade and added appeal, without wiring or extra energy use.",
       "Insulated: We build it to take electrical fittings, so you can add lights, a ceiling fan and decorative touches.",
       "Lattice: Dappled shade during the day and an open view of the night sky after dark."
      ]
     }
    ]
   },
   {
    "heading": "From our design to your first afternoon in the shade",
    "blocks": [
     {
      "p": "Once we know which type suits you, we take care of everything else: the design, the permits, the construction and the cleanup. We finish many patio covers within a few days, and then the shade is yours."
     },
     {
      "p": "Our specialists design every cover with your home in mind, so the finished structure looks like it belongs there and adds to the feel of your backyard."
     }
    ]
   },
   {
    "heading": "We build carports the same way",
    "blocks": [
     {
      "p": "We use our patio cover construction for carports too. The covered space keeps the sun’s harmful rays off your cars, your boat and anything else you would rather not leave exposed."
     }
    ]
   },
   {
    "heading": "We stand behind every cover we build",
    "blocks": [
     {
      "p": "Our crews build every cover to strict quality guidelines so it holds up for years, and we take pride in finishing on schedule and on budget. We give patio covers the same straightforward guarantee as all of our residential and commercial work."
     },
     {
      "p": "We offer flexible financing so you can enjoy the backyard you want now. Call us at (310) 361-3271 or (818) 647-9595 for a free estimate."
     },
     {
      "img": "/images/garden-lounge.webp",
      "alt": "White timber patio cover above a garden seating area"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Patio-5-1024x683-1.jpg",
      "alt": "A patio cover built to serve as a carport"
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/adult-architecture-candlesticks-238385-1024x683-1.jpg",
      "alt": "Friends and family gathered on a covered patio"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/pavers-and-cement/": {
  "path": "/pavers-and-cement/",
  "group": "residential",
  "label": "Pavers and Cement",
  "title": "Pavers and concrete for driveways, paths and patios",
  "description": "Lay interlocking Angelus Paving Stones or concrete for your driveway, walkway or patio, installed by Golden City Remodeling. Ask about financing.",
  "h1": "We lay pavers from driveway to doorstep.",
  "intro": [
   {
    "p": "We install interlocking paving stones that turn a tired concrete driveway or walkway into one of the most noticeable upgrades you can make. Our pavers dress up the front of your house, stand up to years of use and add to what your property is worth."
   },
   {
    "p": "Golden City Remodeling installs pavers and cement for homeowners, and our crews give close attention to every detail that makes an installation last."
   }
  ],
  "sections": [
   {
    "heading": "Why we install Angelus Paving Stones",
    "blocks": [
     {
      "p": "We source our pavers from Angelus Paving Stones, a supplier of premium paving materials for homes and businesses. We pick from their many colors and styles to match the stones to your house and to the look you are after."
     },
     {
      "p": "Our team has its own favorites from the Angelus collection. If you already have a particular style in mind, we can very likely get it from Angelus."
     }
    ]
   },
   {
    "heading": "Where we lay pavers most",
    "blocks": [
     {
      "p": "We do most of our paver and cement work in three places:"
     },
     {
      "list": [
       "Driveways: We lay concrete and interlocking pavers that handle daily traffic for years and make the front of your home more attractive.",
       "Walkways: We pave paths that guide guests where you want them, keep feet off the lawn and add curb appeal.",
       "Patios: We build paver patios that give you more room to relax and entertain and add value to your home."
      ]
     },
     {
      "p": "The paving stones we install resist cracking and chipping and need very little care. Our clients use them to make paths safer underfoot and to show off the best features of their home and garden."
     }
    ]
   },
   {
    "heading": "How we work as your paving contractor",
    "blocks": [
     {
      "p": "We know a paver surface is only as good as the ground beneath it, so our crews prepare the area properly and set each stone with care. You get the full benefit of a durable product."
     },
     {
      "p": "We list the cost of materials, installation and cleanup in your quote up front. Our financing lets you start now instead of saving up, and our warranties back the finished work so you can be sure you are happy with it."
     }
    ]
   },
   {
    "heading": "Let’s plan your new driveway or patio",
    "blocks": [
     {
      "p": "We send a project manager to look at your property, talk through colors and layouts and give you a price during a free in-person estimate. Call us at (310) 361-3271 or (818) 647-9595, or ask us about flexible financing."
     },
     {
      "img": "/images/paver-driveway.webp",
      "alt": "Interlocking paver driveway leading to a wood garage door"
     },
     {
      "img": "/images/paver-path.webp",
      "alt": "Rectangular concrete pavers with a dark border along a garden path"
     },
     {
      "img": "/images/paver-patio.webp",
      "alt": "Large square patio pavers beside an olive tree and outdoor seating"
     }
    ]
   }
  ],
  "gallery": []
 },
 "/solar-panel/": {
  "path": "/solar-panel/",
  "group": "residential",
  "label": "Solar Panels",
  "title": "Solar panels and Tesla Powerwall battery storage",
  "description": "Go solar with low-profile solar panels for your roof and Tesla Powerwall storage, with upfront pricing and financing options from Golden City Remodeling.",
  "h1": "We plan solar around the roof you have.",
  "intro": [
   {
    "p": "We install solar panels for the growing number of homeowners who want to make their own power from sunlight. The appeal is simple: lower energy costs, a lighter footprint on the environment and a home that is worth more."
   },
   {
    "p": "We set it up so your daily routine doesn’t change. You keep running the air conditioning, the television, the Wi-Fi and your appliances, only now on energy that starts with the sun."
   }
  ],
  "sections": [
   {
    "heading": "We plan the system around your roof",
    "blocks": [
     {
      "p": "Our team works out which solar panel system and layout suit the style of your roof, on a home or a business. We then give you an estimate with no hidden fees, and the price we quote at the start is the price you pay when the work is done."
     },
     {
      "p": "We offer several financing options, and rebates and incentives can take a real bite out of the cost of a new system. During your consultation, one of our experts goes over your questions and explains how a system would work for you."
     }
    ]
   },
   {
    "heading": "What our solar systems do for you",
    "blocks": [
     {
      "p": "With sunshine nearly all year, solar makes sense for homes and commercial buildings. Over time, the panels we install can pay for themselves by cutting your gas and electricity costs."
     },
     {
      "list": [
       "Clean, renewable power: Sunlight is an energy source that never runs out. Unlike oil, coal and natural gas, it releases no harmful gases into the air.",
       "A smaller energy bill: Solar can bring your bill down a lot. You can’t fully cut ties with the power grid, but storing solar energy in batteries can lower your bill or even eliminate it.",
       "Little upkeep: The panels we put up need little or no maintenance. A cleaning two or three times each year is usually all it takes.",
       "Higher property value: Interest in solar keeps growing across the country, so a home or business with panels is more attractive to buyers."
      ]
     }
    ]
   },
   {
    "heading": "We keep the look clean and low-profile",
    "blocks": [
     {
      "p": "We want panels to look good on your roof as well as work well. Ours sit low against the roof, with built-in front skirts and no mounting hardware in view, so the array looks clean and streamlined."
     },
     {
      "p": "We give you the energy savings and a roofline you are still proud of."
     }
    ]
   },
   {
    "heading": "We store your power with Tesla Powerwall",
    "blocks": [
     {
      "p": "Tesla has led the way in clean vehicles and solar power, and we pair its Powerwall with your panels to store the energy they produce. That stored power is ready when you need it, at any hour and in any weather."
     },
     {
      "p": "With a Powerwall, our solar systems can even keep your home running during a grid outage."
     }
    ]
   },
   {
    "heading": "Let’s talk about going solar",
    "blocks": [
     {
      "p": "We’ll set up a consultation and a free estimate. Call us at (310) 361-3271 or (818) 647-9595."
     },
     {
      "img": "/images/solar-panel-home.webp",
      "alt": "Two rows of solar panels on the shingle roof of a single-story stucco home"
     },
     {
      "img": "/images/solar-panel-aerial.webp",
      "alt": "Aerial view of rooftop solar panels above a landscaped backyard"
     },
     {
      "img": "/images/solar-panel-detail.webp",
      "alt": "Close view of black-framed solar panels on charcoal shingles"
     }
    ]
   }
  ],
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
  "sections": [
   {
    "heading": "The warning signs we look for",
    "blocks": [
     {
      "p": "Many homeowners don’t know what foundation trouble looks like, so we point out these signs:"
     },
     {
      "list": [
       "Cracks in the foundation: We suggest walking around the outside of your house and looking closely at the foundation itself. Hairline cracks are usually not a concern, but large cracks that run in a zig-zag pattern deserve a closer look from us. On a brick foundation, watch for the same pattern, as well as bricks that stick out or gaps in the brickwork.",
       "Cracks in interior walls: Cracked drywall may be the first thing our clients notice. As with the foundation, we worry most about zig-zag cracks, especially where a wall meets another wall or the ceiling.",
       "Uneven floors and doors out of square: No house is built perfectly, so we know a door that is slightly off is not always a problem. We do take a door that is out of square with cracks above it seriously. Floors that drop over one or two inches across 15 feet are another warning sign we look for.",
       "Separated expansion joints: Expansion joints let a house adjust as the ground moves and as humidity and temperature change. We pay attention to them because a failed joint can lead to a damaged foundation, and a failing foundation can also pull a joint apart."
      ]
     }
    ]
   },
   {
    "heading": "We inspect and repair your foundation",
    "blocks": [
     {
      "p": "Golden City Remodeling inspects your foundation, explains what we find and carries out the repairs it needs. If you notice any of these signs, call us before they spread."
     },
     {
      "p": "Because earthquakes cause so much of the damage here, we also offer foundation retrofitting. We bolt the house to its foundation to help it ride out future tremors."
     }
    ]
   },
   {
    "heading": "Book your free estimate with us",
    "blocks": [
     {
      "p": "We’re happy to share more details or book a free in-person estimate. Call us at (310) 361-3271 or (818) 647-9595."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/siding-replacement/": {
  "path": "/siding-replacement/",
  "group": "residential",
  "label": "Siding Replacement",
  "title": "Siding replacement — vinyl and stucco options",
  "description": "Repair or replace damaged vinyl or stucco house siding with an exterior home remodeling contractor. Free estimates.",
  "image": "https://gcr-socal.com/wp-content/uploads/2021/05/Siding-Replacement.png",
  "imageAlt": "A two-story home with cream siding and a brick and stone entry",
  "h1": "We replace cracked stucco and worn vinyl siding.",
  "intro": [
   {
    "p": "We replace siding, your home’s outer shell. It keeps the weather out and makes up much of what people see when they look at your house. Once it is damaged or badly aged, it can no longer do either job well, and the value of the property drops along with it."
   },
   {
    "p": "That is why we put siding near the top of the list of exterior features to check and maintain regularly. Golden City Remodeling has replaced siding for many homeowners, and we keep houses good-looking and sealed against the elements."
   }
  ],
  "sections": [
   {
    "heading": "The two siding materials we replace",
    "blocks": [
     {
      "p": "We replace vinyl and stucco, the two materials most homes are clad in. Each brings its own advantages."
     },
     {
      "h3": "Vinyl siding"
     },
     {
      "p": "Vinyl is the most widely used option because it is affordable and comes in an enormous range of colors and textures. Texture is one of the best ways we know to give an exterior more character, and vinyl makes it easy to layer different looks."
     },
     {
      "p": "Vinyl asks very little of you. We recommend a pressure wash once a year to keep dirt and grime from building up and keep it clean."
     },
     {
      "p": "The drawback shows up when vinyl is damaged. We can’t patch a damaged panel, so we replace the whole panel."
     },
     {
      "h3": "Stucco siding"
     },
     {
      "p": "Stucco is another popular, affordable choice. We apply this cement-based material over wire or wood mesh, and once it cures it leaves a distinctive texture we can tailor to your home and your taste."
     },
     {
      "p": "Vinyl comes painted in a set color, while stucco has its pigment mixed right in, so we let you choose both color and texture. Stucco resists fire and water, and because it forms one continuous surface, it keeps water out far better."
     },
     {
      "p": "Its weak point is earthquakes, since strong shaking can crack stucco or make it crumble. The upside is that we can patch stucco, which makes our repairs simpler than with vinyl."
     }
    ]
   },
   {
    "heading": "Book a free siding estimate with us",
    "blocks": [
     {
      "p": "Not sure which material suits your house, or whether your current siding can be repaired? We send a project manager to look at it during a free in-person estimate and help you protect both the value and the look of your home."
     },
     {
      "p": "We’re at (310) 361-3271 or (818) 647-9595, or request your estimate online."
     }
    ]
   }
  ],
  "gallery": []
 },
 "/commercial-exterior-services/": {
  "path": "/commercial-exterior-services/",
  "group": "commercial",
  "label": "Commercial Exterior Painting",
  "title": "Commercial exterior painting for offices, shops and apartments",
  "description": "Repaint offices, retail, industrial and apartment buildings with careful prep, a full primer coat and a clear price with no hidden fees.",
  "h1": "We give your commercial building a fresh coat.",
  "intro": [
   {
    "p": "Golden City Remodeling handles commercial exterior painting for offices, storefronts, industrial sites and apartment buildings, and our crews also take on projects for government properties. We know a customer, client or tenant judges your building by its outside first."
   },
   {
    "p": "Whatever property you manage, we plan the paint job so it looks cared for and keeps its value up. Here’s how we approach commercial work and what our painters bring to it."
   }
  ],
  "sections": [
   {
    "heading": "Why we care about how your building looks",
    "blocks": [
     {
      "p": "We know faded, chalky or peeling walls tell visitors the owner has stopped paying attention. We put on a clean coat in a current color that sends the opposite message: someone looks after this building, and probably looks after the people who walk into it too."
     },
     {
      "p": "We also think about how color shapes the way people feel. Red, for instance, appears in the logos of many fast-food chains because it tends to energize people. The effect is subtle, but a well-chosen palette can put visitors in a good mood before they reach the front door."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Commercial-Exterior-painters-1024x683-1.jpg",
      "alt": "A painter in a high-visibility vest brushing pale yellow paint onto the trim around a window"
     }
    ]
   },
   {
    "heading": "What every painting job we do covers",
    "blocks": [
     {
      "p": "We treat your building as an asset that earns money for your business, with an exterior that protects it. That’s why every GCR painting job covers far more than the brushwork:"
     },
     {
      "list": [
       "Color guidance: we help you pick a scheme that suits your business and your building.",
       "Repairs first: we fix the problems we find during the inspection before any paint goes on.",
       "Proven paint: we use Dunn-Edwards on most of our commercial projects and also recommend Cool Life for durable results.",
       "Cleanup: we clean the site when the painting wraps up."
      ]
     },
     {
      "p": "Our crews protect everything around the building while we work, including landscaping, parked vehicles, signs and nearby structures. We give your commercial property the same care our painters give a family’s home."
     },
     {
      "p": "We keep pricing open from the first meeting. We tell you what the project costs before it starts, and no surprise fees show up later."
     }
    ]
   },
   {
    "heading": "How we paint a commercial building",
    "blocks": [
     {
      "p": "We run commercial projects in the same careful sequence as homes:"
     },
     {
      "list": [
       "Site visit: our project manager walks the building, works out the labor and materials needed and sends you a detailed proposal.",
       "Pressure washing: once you approve, we wash away dust, dirt and debris so the paint bonds to a clean surface.",
       "Close inspection: our crew checks the walls for cracks, gaps and other trouble so we fix those spots instead of painting over them.",
       "Surface repairs: we replace damaged wood and sand rough or uneven areas smooth.",
       "Primer: we give the whole building a full coat of primer. Some painters skip it to save time; we don’t, because it helps the finish last.",
       "Paint: we put on one or two finish coats, usually Dunn-Edwards or Cool Life.",
       "Final walk-through: one of our GCR managers inspects the finished work and makes sure you’re happy with it."
      ]
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Eastown-exterior-1024x686-1.jpg",
      "alt": "The Eastown apartment building after its exterior was repainted gray"
     }
    ]
   },
   {
    "heading": "How we paint occupied buildings without disruption",
    "blocks": [
     {
      "p": "We’ve painted many apartment buildings and other occupied properties, and they need a contractor who communicates. We work closely with the management team and the people who live there."
     },
     {
      "p": "Our crews tell tenants the schedule and what we plan to do each day, so nobody is startled by a ladder outside the window. Residents can see that their landlord is looking out for them."
     },
     {
      "p": "We also keep you, the owner or manager, informed at every stage, from the first walk-through to the final inspection, so the finished building matches what you expected."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Apartment-building-exterior-painting-1024x683-1.jpg",
      "alt": "Painters applying green paint to the outside of an apartment building"
     }
    ]
   },
   {
    "heading": "Schedule your free estimate with us",
    "blocks": [
     {
      "p": "Golden City Remodeling is ready to refresh your building. Call us at (650) 610-2484 to set up a free in-person estimate for your commercial exterior painting project."
     }
    ]
   }
  ],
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
  "sections": [
   {
    "heading": "How our remodels help your business",
    "blocks": [
     {
      "p": "We know offices, restaurants, bars and hotels depend on how a space feels to the people inside it. When customers don’t enjoy being there, they’re less likely to return, and revenue follows."
     },
     {
      "p": "We build spaces that customers and employees like spending time in, because that improves the experience for everyone. That goal guides every commercial remodeling project we take on."
     },
     {
      "p": "We may recommend a remodel or expansion if:"
     },
     {
      "list": [
       "Your staff no longer has enough room to work comfortably",
       "The current layout slows down daily operations",
       "The look of the building is turning customers away",
       "You’re ready to grow and need more usable space"
      ]
     }
    ]
   },
   {
    "heading": "The commercial projects we build",
    "blocks": [
     {
      "h3": "Restaurants and bars"
     },
     {
      "p": "Atmosphere brings guests back as much as the menu does, so we give your dining room or bar a consistent style that feels inviting to a wide range of people."
     },
     {
      "p": "Behind the scenes, we remodel kitchens with new appliances and a better layout that can speed up cooking and make day-to-day operations smoother."
     },
     {
      "h3": "Offices"
     },
     {
      "p": "We plan office remodels and expansions around the people who work there. A cramped or outdated office can drag down how efficiently employees work, and we choose colors, materials and a layout that help support focus, creativity and productivity."
     },
     {
      "h3": "Apartment complexes"
     },
     {
      "p": "We add onto existing buildings to create more units and house more tenants, and the added rent helps recover what you spend on the work. GCR has renovated and improved apartment buildings before, and we can help you plan an expansion of yours."
     },
     {
      "h3": "Hotels"
     },
     {
      "p": "Guests remember how a stay felt. Our hotel remodels bring in premium materials, upscale features and better designs that make each visit more comfortable than the one before."
     }
    ]
   },
   {
    "heading": "Get a free commercial remodeling estimate from us",
    "blocks": [
     {
      "p": "Golden City Remodeling can help you remodel or expand your commercial property. Call us at (650) 610-2484 or request your estimate online."
     },
     {
      "p": "We talk through your goals, look at the space and give you a free estimate for the project, so you can plan your next step with confidence."
     }
    ]
   }
  ],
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
      "img": "/images/craftsman-garden.webp",
      "alt": "White Craftsman bungalow with a charcoal roof and landscaped entry"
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
