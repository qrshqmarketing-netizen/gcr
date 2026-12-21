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
  "h1": "One roof contractor from estimate to final check.",
  "intro": [
   {
    "p": "A good roof is the part of your house you think about least, until it lets you down. As a roof contractor, Golden City Remodeling repairs, replaces and installs residential roofs, and we take on commercial roofing work as well."
   },
   {
    "p": "This page walks you through how we approach a roofing job: the materials we install, the two roof types we offer for homes, what happens on the day your old roof comes off, and how to tell whether a repair will do."
   }
  ],
  "sections": [
   {
    "heading": "Meet your project manager",
    "blocks": [
     {
      "p": "Every roofing job we take on is assigned a project manager. That person is your single point of contact for the whole project. They meet you for the estimate, explain the plan, and keep you posted while our roofers work."
     },
     {
      "p": "If a question comes up halfway through, you know exactly who to call. Your project manager answers it, keeps the schedule moving, and follows up with you after the new roof is finished. Clear, steady communication is a big part of why homeowners are happy with the result."
     },
     {
      "p": "Our past projects cover both homes and commercial buildings, so whatever kind of roof you have, there’s a good chance we’ve worked on one like it."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/roofing.jpg",
      "alt": "Roofer working on the roof of a house"
     }
    ]
   },
   {
    "heading": "Built with CertainTeed and Owens Corning",
    "blocks": [
     {
      "p": "A new roof is a long-term investment, and the materials decide much of how long it holds up. That is why we build our roofs with products from two established manufacturers, CertainTeed and Owens Corning."
     },
     {
      "p": "CertainTeed: We rely on CertainTeed for flat roofs, both on homes and on commercial properties. Since most commercial buildings have a flat roof, its commercial roofing systems are a natural fit for business owners who need a roof that keeps doing its job year after year."
     },
     {
      "p": "Owens Corning: For homes, Owens Corning brings more than 60 years in roofing manufacturing. Its shingles are engineered to handle tough conditions, and the company has worked to stretch the service life of asphalt shingles, which traditionally wear out sooner than other roofing materials, while improving how well they resist the weather."
     }
    ]
   },
   {
    "heading": "Find the right roof for your home",
    "blocks": [
     {
      "p": "For residential roofs, we install two materials: asphalt shingles and tile. Both are everywhere here, and both are sound choices. The right one depends on your budget, the style of your house and how long you want the roof to last."
     },
     {
      "h3": "Asphalt shingles"
     },
     {
      "p": "No roof covering is used more widely across the U.S. than asphalt shingles, and they have been a standard choice for homes across the country for well over a century. They are also among the most budget-friendly roofs you can buy."
     },
     {
      "p": "Shingles come in many colors and quality levels. The three main styles are 3-tab, dimensional and luxury shingles, and each has its own strengths and trade-offs. Your project manager can lay those out for your home. Kept up with regular care, an asphalt shingle roof can generally be expected to last up to about 20 years."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Roofing-1.png",
      "alt": "Asphalt shingles being installed on a roof"
     },
     {
      "h3": "Tile"
     },
     {
      "p": "Tile gives you even more to choose from: the material, the profile, the color and more. Clay tile leads the way, with concrete, slate, composite and terracotta as other options. The Spanish look of a tile roof is a big reason it is so popular."
     },
     {
      "p": "Concrete and clay are the most affordable tiles. They cost more than asphalt shingles, but they offer more variety and a far longer life. A clay tile roof commonly lasts somewhere between 50 and 100 years, much longer than even a high-end shingle roof."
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
      "p": "It’s your home, so the choice is yours. We’re happy to compare the two options with you in detail during a free estimate."
     }
    ]
   },
   {
    "heading": "See what happens during a roof replacement",
    "blocks": [
     {
      "p": "Every replacement starts with a full inspection of your current roof. After that, your project manager walks you through what we found and hands you a detailed estimate for the new roof. Once you approve it, the work follows the same basic order whether you choose shingles or tile."
     },
     {
      "p": "Tear-off: Our crew strips off the old shingles or tiles and hauls them away properly. In many cases the old material can be recycled into new roofing products."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/removing-shingles.png",
      "alt": "Old shingles being removed from a roof"
     },
     {
      "p": "Decking check: With the old roof gone, we can see the decking, the layer that ties your roof to the rest of the house. Water is the main reason decking rots, and badly rotted boards have to be replaced. Your project manager tells you about any decking problems as soon as we find them, and replacing decking does add time to the job."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/replacing-roof-decking.png",
      "alt": "New decking boards being installed on a roof"
     },
     {
      "p": "Underlayment: Next comes the underlayment, a second line of defense that sits on top of the decking and under the roofing. We usually install asphalt-saturated felt, often called tar paper. Rubberized asphalt and synthetic underlayments are other common options."
     },
     {
      "p": "New roof: Last, our roofers put on the new shingles or tile, sourced from CertainTeed or Owens Corning. How this step is done depends on the material you picked."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/installing-asphalt-shingles.png",
      "alt": "Roofer installing new asphalt shingles"
     },
     {
      "p": "Your project manager goes over each of these steps with you before work begins, stays in touch while the roof goes on, and checks back in once the job is complete."
     }
    ]
   },
   {
    "heading": "Questions about a new roof, answered",
    "blocks": [
     {
      "h3": "What will a new roof cost?"
     },
     {
      "p": "We can’t give you a price until we know the size of your roof and the material you want. The condition of your existing roof, and of the layers underneath it, also affects the total. Call Golden City Remodeling for a free estimate. It lists every cost up front, with no hidden fees."
     },
     {
      "h3": "How often does a roof need replacing?"
     },
     {
      "p": "That depends mostly on the material and on how well the roof has been looked after. An asphalt shingle roof that gets regular inspections and maintenance can last up to about 20 years. Tile lasts far longer, often somewhere in the 50- to 100-year range. When you can’t pin down your roof’s age, watch for warning signs like frequent leaks, missing pieces or moisture in the attic."
     },
     {
      "h3": "How long does the installation take?"
     },
     {
      "p": "A typical home roof measures roughly 1,500 square feet, and our crews can often finish one that size in about a day. Weather, decking repairs or other work happening at the same time can stretch the schedule. Talk to a project manager for a timeline that fits your house."
     }
    ]
   },
   {
    "heading": "Sometimes a repair is all you need",
    "blocks": [
     {
      "p": "Not every problem calls for a new roof. Many common issues can be fixed with a targeted repair, including leaks, missing shingles, damaged flashing and damaged gutters. How big the fix is depends on how far the damage has spread."
     },
     {
      "p": "Wind is one of the weak spots of an asphalt shingle roof. When gusts hit at the right angle, wind uplift can pull shingles loose. The bare spot they leave behind can lead to a leak or to rotting wood underneath. You can’t stop the wind, but you can catch the damage early."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2021/01/roof-repair.png",
      "alt": "Nail gun fastening shingles during a roof repair"
     },
     {
      "p": "When you notice something wrong, call us. Our roofers can replace missing shingles and take care of most other roof problems. Regular repairs protect your house and keep the roof going longer, which saves you from paying for a replacement before its time."
     }
    ]
   },
   {
    "heading": "Repair or replace with confidence",
    "blocks": [
     {
      "p": "Our work pairs current roofing products with careful, old-fashioned attention to detail. We make sure you are completely satisfied with your roof before we call the project finished."
     },
     {
      "p": "Ready to protect your home? Contact Golden City Remodeling to schedule your free estimate, and a project manager will help you decide between a repair, a replacement or a brand-new roof."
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
  "h1": "See what’s happening beneath your shingles.",
  "intro": [
   {
    "p": "Sun, wind and rain work on your roof every day, and the wear builds up quietly. A professional roof inspection from Golden City Remodeling is designed to find that wear while it is still small. We inspect roofs for homeowners and commercial property owners."
   },
   {
    "p": "Skipping inspections rarely saves money. A small problem left alone tends to become a repair bill far larger than the cost of having someone look at the roof in the first place."
   },
   {
    "p": "The National Roofing Contractors Association (NRCA) suggests checking your own roof twice a year and having a professional inspect it as well. If the roof only gets looked at once a year, a problem has nearly twelve months to grow. In that stretch, water can seep into the attic and decking, tiles may crack or break, and shingles can slip out of position."
   }
  ],
  "sections": [
   {
    "heading": "See what we check on your roof",
    "blocks": [
     {
      "p": "Our inspectors don’t stop at the shingles. We go over the entire roof system, inside and out, so nothing gets skipped. Here is what every inspection includes:"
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
    "heading": "Get a report you can act on",
    "blocks": [
     {
      "p": "When the inspection is done, you get a detailed report on the condition of your roof. It spells out any repairs or replacements we recommend, so you know where you stand."
     },
     {
      "p": "The report also flags parts of the roof to keep an eye on. Some items don’t need attention today but are likely to need it down the road, and knowing about them early lets you plan and budget instead of reacting to a surprise."
     }
    ]
   },
   {
    "heading": "Why regular inspections matter",
    "blocks": [
     {
      "p": "Your roof shields the rest of your property from the weather, so its condition affects everything under it. Problems that go unnoticed, like a slipped shingle or a cracked tile, can let moisture reach the decking and attic and eventually damage the structure of the home."
     },
     {
      "p": "An inspection is one of the simplest ways to make sure your roof is still safe and still doing its job. If we find something, our roofers can handle the repair, and if the roof is near the end of its life, we can talk with you about a replacement."
     }
    ]
   },
   {
    "heading": "Schedule your roof inspection",
    "blocks": [
     {
      "p": "Reach out to Golden City Remodeling and we’ll give you a free estimate, whether you want an inspection, a replacement or both. One of our project managers will contact you to find an inspection time that suits your schedule."
     },
     {
      "p": "While you have us on the phone, ask about our other roofing services, from repairs to complete new roofs. We aim for every client to be fully satisfied with the work."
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
  "h1": "Roof repairs start with finding the cause.",
  "intro": [
   {
    "p": "A roof that gets looked after lasts longer and keeps the weather out. One that doesn’t will eventually start to leak, and the water damage that follows almost always costs more to fix than the original repair, sometimes more than a whole new roof."
   },
   {
    "p": "That’s why we encourage homeowners to repair problems as soon as they appear. At Golden City Remodeling, our experienced roofers start by figuring out what is actually wrong, then recommend a repair that solves it."
   }
  ],
  "sections": [
   {
    "heading": "The roof problems we fix",
    "blocks": [
     {
      "p": "Whether you spotted the problem yourself or we found it during an inspection, our crews can repair:"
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
      "p": "Our goal with every repair is the same: keep your roof healthy so it reaches the full lifespan it was built for."
     }
    ]
   },
   {
    "heading": "What a timely repair does for you",
    "blocks": [
     {
      "p": "Fixing your roof when it first needs it pays off in several ways."
     },
     {
      "p": "Lower costs: A small repair keeps a small problem from turning into a big one, so your roof can keep protecting the house. If you find yourself calling for repairs again and again, though, the roof may be ready to be replaced. In that case we’ll tell you honestly which option makes more sense."
     },
     {
      "p": "A longer roof life: Ongoing care and repairs add years to a roof. Asphalt shingles have a fairly short lifespan to begin with, and tile lasts much longer, but either one wears out early when it’s neglected."
     },
     {
      "p": "Less risk of water damage: Roofs are among the leading sources of water damage inside homes. Every month a problem goes unrepaired raises the odds that water gets in, and cleaning up after water damage costs more than the roof repair that would have prevented it."
     }
    ]
   },
   {
    "heading": "Repair or replace? We’ll help you decide",
    "blocks": [
     {
      "p": "Not every roof problem needs a new roof, and not every old roof is worth patching. When we look at your roof, we weigh the age of the material, the extent of the damage and how often it has needed work before. Then we explain what we recommend and why."
     },
     {
      "p": "If a repair is the right answer, our roofers fix it with care. If a replacement is the better investment, your project manager walks you through that process instead."
     }
    ]
   },
   {
    "heading": "Book a roof repair",
    "blocks": [
     {
      "p": "Our repair service is built to save you money and keep your roof in good shape. Call us to set up an appointment, or fill out our free estimate form and we’ll reach out to you. You can also browse our roofing page to see everything else we do."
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
  "h1": "Choose your next roof with confidence.",
  "intro": [
   {
    "p": "No roof lasts forever. Sooner or later every house needs a full re-roof, and the material on top decides when. An asphalt shingle roof typically lasts somewhere around 15 to 30 years, and good care can push it toward the longer end. Clay or terracotta tile can go 50 years or more."
   },
   {
    "p": "Once a roof reaches the end of its useful life, patching it is no longer the smart move. Golden City Remodeling’s roofers and project managers bring years of hands-on experience and proven methods to replacing roofs on homes."
   }
  ],
  "sections": [
   {
    "heading": "How to tell your roof needs replacing",
    "blocks": [
     {
      "p": "Spotting the moment a roof has worn out isn’t easy if you don’t know the warning signs. These warning signs mean you should at least have the roof inspected. If you notice any of them, give us a call."
     },
     {
      "p": "It’s past 20 years old: A roof older than two decades deserves a close look for aging and deterioration. For asphalt shingles, 20 years is close to the whole expected lifespan, so an inspection will tell you whether it’s time."
     },
     {
      "p": "It keeps needing repairs: An occasional fix is normal for any roof. Needing work every year, or every few months, is not. It means the roof as a whole is failing, and replacing it will usually cost you less over time than paying for repair after repair."
     },
     {
      "p": "There’s mold in the attic: Mold on the decking or in the attic tells us moisture is getting through the roof. Aging shingles and tiles let the weather in more easily, and damp wood is where mold and mildew start to grow."
     },
     {
      "p": "You’ve found rot: Moisture is the biggest threat a roof faces. Once it reaches the decking and the framing that holds the roof up, the damage can be serious and expensive. The earlier rot is caught, the more you save."
     }
    ]
   },
   {
    "heading": "Choose the material for your new roof",
    "blocks": [
     {
      "p": "A replacement is your chance to choose the roof you really want. On houses, our crews put on either asphalt shingles or tile, made by CertainTeed or Owens Corning. Shingles keep the budget in check and come in many colors and styles, while tile costs more up front and lasts much longer."
     },
     {
      "p": "Your project manager will compare the options with you, explain how the old roof comes off and the new one goes on, and stay your single contact until the job is done."
     }
    ]
   },
   {
    "heading": "Start with a free replacement estimate",
    "blocks": [
     {
      "p": "Do any of these signs sound familiar? Your roof replacement estimate from Golden City Remodeling costs nothing. A project manager inspects your roof, then tells you how much of it needs replacing, or whether a repair would serve you better."
     },
     {
      "p": "Request your estimate online to get on the schedule. Our main roofing page has more on the materials and steps involved."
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
  "h1": "A new roof starts with the deck.",
  "intro": [
   {
    "p": "Whether you need a new roof comes down to two things: how old your current one is and what shape it’s in. Asphalt shingle roofs usually last about 15 to 30 years, and some shingles can reach 50 with good maintenance. Tile can hold up for anywhere from half a century to a hundred years, depending on the material."
   },
   {
    "p": "Those numbers are averages, not promises. Harsh conditions or poor upkeep can wear a roof out well before its time, and at that point installing a new one is the right fix. Golden City Remodeling installs new roofs on homes and businesses, and we make sure you are fully satisfied with the result."
   }
  ],
  "sections": [
   {
    "heading": "Our installation process, in five steps",
    "blocks": [
     {
      "p": "Knowing what to expect makes the project easier. Here is how our crews install a new roof on a home. Many installations wrap up in a single day, though weather can stretch some to two or three."
     },
     {
      "h3": "1. Taking off the old roof"
     },
     {
      "p": "The existing shingles or tiles have to come off before anything new goes on. Our crew removes them, hauls them away and disposes of them properly. We work to keep the debris contained, so your yard isn’t buried in old roofing."
     },
     {
      "h3": "2. Repairing or replacing the decking"
     },
     {
      "p": "Not every job needs decking work. Your project manager checks for it while inspecting the roof for your estimate and lets you know up front. Sometimes damage only shows up once the old roof is off, and if it does, our team removes and replaces the damaged decking."
     },
     {
      "h3": "3. Laying the underlayment"
     },
     {
      "p": "Once the decking is sound, we put down the underlayment. Think of it as a backup layer: if water ever gets past the roofing on top, the underlayment helps keep it away from the decking."
     },
     {
      "h3": "4. Installing the shingles or tile"
     },
     {
      "p": "Now the new roofing goes on. Asphalt shingles and tile are installed in different ways, and this step looks different depending on which one you choose. Our crews handle both."
     },
     {
      "h3": "5. Finishing with flashing"
     },
     {
      "p": "The final step is flashing, which covers the seams of the roof. Wherever the roof changes height or meets a pipe, chimney or similar feature, flashing goes around the base. These spots are where a roof is most vulnerable, and flashing keeps moisture from getting in there."
     }
    ]
   },
   {
    "heading": "Decide what goes on top",
    "blocks": [
     {
      "p": "Our residential roofs come in two families, asphalt shingle and tile. Shingles are the budget-friendly choice with plenty of colors and styles, while tile has a longer lifespan and a classic look. Your project manager will go over the trade-offs with you so you can choose the roof that fits your house and your plans."
     }
    ]
   },
   {
    "heading": "Request your new roof estimate",
    "blocks": [
     {
      "p": "Ready for a new roof on your home? Phone Golden City Remodeling to book your free estimate and get answers to any questions about the installation. Our roofing overview page covers the rest of our services."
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
  "h1": "Find the roof damage a storm left behind.",
  "intro": [
   {
    "p": "Thunderstorms don’t come often here, but when they do, your roof takes the brunt of it. Its most important job is keeping you and your family safe from the weather, and a severe storm can compromise that in a single afternoon."
   },
   {
    "p": "The Insurance Information Institute lists thunderstorms as the most destructive and costly natural disasters in the United States, with damage adding up to billions of dollars a year. We may only see a handful of storms each year, but once one has passed, your roof should be checked for damage that needs repair."
   }
  ],
  "sections": [
   {
    "heading": "Check your roof safely once the storm passes",
    "blocks": [
     {
      "p": "After the weather clears, take a look around your house, starting with the roof. Do as much as you can from the ground. Climbing onto a roof is a job for people with the right training and experience. If you do have that experience, wait until the roof has dried out completely before going up."
     }
    ]
   },
   {
    "heading": "Three signs of storm damage on your roof",
    "blocks": [
     {
      "p": "Here’s what to look for:"
     },
     {
      "p": "Water or light in the attic: Begin indoors. The attic and roof work as a team to keep weather out, so check the attic for damp spots or daylight showing through gaps. Moisture there means rain got past the roofing. You may need a roof leak repair, or the damage may go further."
     },
     {
      "p": "Lots of granules in the gutters: Asphalt shingles shed some granules as they age. A hard storm with driving rain and gusts can make them shed far faster than normal. Use a ladder to look inside your gutters. A sprinkling of granules is expected, but a heavy buildup suggests the storm damaged your shingles."
     },
     {
      "p": "Shingles that are gone: Missing shingles are usually easy to spot from the ground. Many newer shingle systems are rated for gusts as high as 100 mph, but older roofs and some shingle types won’t hold up that well. If you can see bare spots on the roof, arrange a repair right away."
     }
    ]
   },
   {
    "heading": "What happens when you call us",
    "blocks": [
     {
      "p": "One of our project managers comes out and examines your roof carefully, looking for the kinds of damage storms leave behind, including the spots you can’t see from your yard. You then receive a detailed estimate that explains what needs to be fixed."
     },
     {
      "p": "Depending on what we find, that may be a repair to the damaged area or, if the storm did widespread damage to an older roof, a full replacement. Either way, you’ll understand your options before any work begins."
     }
    ]
   },
   {
    "heading": "Get a free storm damage estimate",
    "blocks": [
     {
      "p": "Whether the storm calls for a repair or a whole new roof, the estimate from Golden City Remodeling is free. If you spot any of the signs above, or just have a feeling the last storm did some harm, give our team a call or send in the estimate request form on our site."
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
  "h1": "Wind lifted your shingles. What comes next?",
  "intro": [
   {
    "p": "Here, strong wind is a bigger threat to your roof than thunderstorms, because windstorms happen far more often. Fire officials describe red flag conditions as times when humidity falls below 15% and winds top 25 miles per hour. During those events, power lines can be damaged, brush fires move faster and homes can take minor damage."
   },
   {
    "p": "When a windstorm leaves your roof worse for wear, Golden City Remodeling can repair the damage before it lets water in."
   }
  ],
  "sections": [
   {
    "heading": "How wind speed turns into roof damage",
    "blocks": [
     {
      "p": "The National Weather Service groups wind speeds by the kind of damage they tend to cause:"
     },
     {
      "list": [
       "45 to 57 mph: Classed as non-severe. Shingles that are already loose can blow off, and tree branches can snap.",
       "58 to 74 mph: Classed as severe. Landscaping and buildings can be damaged, large limbs can come down, trees can be uprooted and shingles can be torn away.",
       "75 mph and up: Strong enough to overturn mobile homes and damage the roofs of houses and commercial buildings."
      ]
     },
     {
      "p": "Even winds at the lower end of that scale can find a weak spot on an older roof, so it’s worth checking after any strong wind event."
     }
    ]
   },
   {
    "heading": "Look for damage without taking risks",
    "blocks": [
     {
      "p": "Once the wind has died down, inspect your roof, beginning from the ground. Stay off the roof unless you have the training and experience to be up there, and never climb up while it’s still windy or the surface is wet."
     }
    ]
   },
   {
    "heading": "Signs your roof took wind damage",
    "blocks": [
     {
      "p": "Moisture or daylight in the attic: Take a flashlight into the attic and look for damp areas. Also watch for sunlight coming through openings. Cracks and holes give water an easy way in, so they should be sealed and repaired quickly."
     },
     {
      "p": "Missing shingles: This is the clearest sign of wind damage, and you can usually see it from the ground, since a strong gust rarely takes just one shingle. Bare areas need prompt repair so the damage doesn’t spread."
     },
     {
      "p": "Curled shingles: Wind hitting at the right angle can make shingles curl. Curling along the roof’s edge lets moisture slip underneath and cause water damage, and curled shingles are weaker than they were before."
     },
     {
      "p": "A damaged or leaning chimney: A chimney that looks crooked needs to be inspected right away. Sometimes the cause is missing flashing, and when that seal around the chimney fails, water gets into the house."
     }
    ]
   },
   {
    "heading": "Get a free wind damage estimate",
    "blocks": [
     {
      "p": "Wind damage repair is one of the many roofing services Golden City Remodeling provides. Phone us to set up a no-cost estimate or request one online. For everything else our roofers handle, head to the main roofing section of our site."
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
  "h1": "We follow the leak beyond the ceiling stain.",
  "intro": [
   {
    "p": "Almost every homeowner deals with a leaking roof at some point. Leaks are the most common roof problem there is, because water is good at finding its way through roofing and into the house. The trouble can start in nearly any part of the roof."
   },
   {
    "p": "Not every leak announces itself with a drip from the ceiling. Others quietly soak the structure for years before anyone notices the damage. That’s why it helps to know the quieter signs, and to call a roofer who will track the leak to where it actually starts."
   }
  ],
  "sections": [
   {
    "heading": "Clues that your roof is leaking",
    "blocks": [
     {
      "p": "Some leak symptoms are easy to miss. Keep an eye out for these, both inside the house and on the roof. By one estimate, around 14,000 people in the United States face a water damage emergency every day, and catching a leak early keeps you from becoming one of them."
     },
     {
      "p": "Stains on walls and ceilings: Discolored patches inside your home point to water damage. The source isn’t always the roof. Broken or leaking pipes are the leading cause of indoor flooding in the U.S. But if the stains show up after a heavy rain, the roof is a likely suspect. Either way, have it checked promptly, and if the roof is to blame, we’ll repair it."
     },
     {
      "p": "Gaps where shingles or tiles used to be: When roofing is missing, moisture can reach the underlayment and then the decking. Given enough time, it works its way into your living space. Any time you notice missing pieces, schedule an inspection and repair."
     },
     {
      "p": "Flashing that is damaged or gone: Flashing, usually made of metal, guards the weakest parts of a roof, such as the bases of pipes and chimneys and the places where the roof changes height. If it fails, water has a direct path inside."
     },
     {
      "p": "Damp spots in the attic: The decking is the final barrier between rain and your house. Shine a flashlight around the attic, and if you find wet areas, water is already getting through."
     }
    ]
   },
   {
    "heading": "Where roof leaks usually start",
    "blocks": [
     {
      "p": "These are the most frequent culprits behind a leaking roof:"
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
    "heading": "Let us track down your leak",
    "blocks": [
     {
      "p": "A leak is only fixed for good when the real cause is fixed. Our roofers pinpoint where the water is getting in and recommend a repair that stops it."
     },
     {
      "p": "To get started, call Golden City Remodeling or send us a request through the estimate page. Repairs, replacements and new roofs are all covered on our roofing page."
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
  "h1": "A sudden roof leak needs quick attention.",
  "intro": [
   {
    "p": "Roof damage should never sit and wait. Every rain or gust of wind after the damage happens gives water another chance to get inside, which is why Golden City Remodeling offers emergency roof repair. Call us the moment you notice a problem, and we’ll get to work on the repairs needed to stop the damage from spreading."
   },
   {
    "p": "Our roofers can repair every part of a roof, from shingles and tiles to the flashing, gutters, underlayment and decking."
   }
  ],
  "sections": [
   {
    "heading": "Damage that calls for a fast repair",
    "blocks": [
     {
      "p": "Wind damage tops the list of home insurance claims each year, so it pays to look over your roof after any serious windstorm. These are the problems we see most often:"
     },
     {
      "h3": "Shingles torn off by wind uplift"
     },
     {
      "p": "Asphalt shingles are vulnerable to a force called wind uplift. As wind rushes across a building, the air pressure above the roof drops. At the same time, air pushes in through cracks and openings and raises the pressure underneath. The result is a force pushing the roof upward, and that force can peel shingles right off during a storm."
     },
     {
      "h3": "Cracked shingles and broken tiles"
     },
     {
      "p": "Shingles don’t have to blow away to be damaged. Being forced upward by strong wind can crack or snap them, even if they still look fine from the street, so a professional inspection is the safe call. Clay and terracotta tiles can crack from a hard impact, such as a tree branch landing on the roof. Once tiles are broken badly enough to let moisture through, the repair can’t wait."
     },
     {
      "h3": "A sudden leak"
     },
     {
      "p": "A leak is the roof problem homeowners run into most. Behind it, there’s usually a damaged shingle or tile, a bare patch of roof, or roofing that has simply grown too old to keep the weather out. Damaged or exposed flashing is another frequent cause, because once the flashing protecting a seam fails, water gets in quickly."
     }
    ]
   },
   {
    "heading": "Why calling right away matters",
    "blocks": [
     {
      "p": "Roof damage rarely stays the same size. A missing shingle exposes the layer beneath it, a cracked tile lets water reach the underlayment, and a failed seal lets moisture creep into the decking and attic. The sooner the opening is closed, the less damage you have to deal with inside the house."
     },
     {
      "p": "That’s why we ask you to reach out as soon as you see a problem instead of waiting to see whether it gets worse."
     }
    ]
   },
   {
    "heading": "Call us for emergency roof repairs",
    "blocks": [
     {
      "p": "When unexpected damage hits your roof, call Golden City Remodeling. Our team moves quickly to get the roof repaired so the damage stops where it is. Reach out for an emergency repair or a free estimate. The roofing section of our website describes the full range of repairs our crews take on."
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
  "h1": "Document the damage behind your roof claim.",
  "intro": [
   {
    "p": "If storm or wind damage has hit your home, a roof insurance claim can help cover the cost of the repairs that keep the damage from spreading to the rest of the roof and the house. The catch is that the claim process can take a while and involves a fair amount of detail."
   },
   {
    "p": "Golden City Remodeling can help you through it. Having a roofing contractor assess and document the damage gives you a clear, professional record to work from when you file. Call us to learn how we can help, or read on for what we provide."
   }
  ],
  "sections": [
   {
    "heading": "What a roofing contractor adds to your claim",
    "blocks": [
     {
      "p": "When you bring us in on a roof insurance claim, here is what we take care of:"
     },
     {
      "p": "Thorough documentation: A clear record of the damage is central to any roof claim. Our team inspects your roof and documents what we find, giving your insurance company solid evidence of the condition of your roof."
     },
     {
      "p": "Help with the paperwork: Insurance claims come with a lot of forms, and working through them alone can be stressful. We’re familiar with this paperwork and can help you fill it out with complete, accurate information. We can review what you’ve prepared or walk you through it step by step."
     },
     {
      "p": "An itemized estimate: Our estimate for the repair breaks down every cost line by line. That gives your insurer a detailed picture of the work, and it gives you a clear view of what you’d be paying for. There are never hidden fees."
     }
    ]
   },
   {
    "heading": "What to do right after the damage",
    "blocks": [
     {
      "p": "Take photos of the damage you can see from the ground and inside the house, such as stains on a ceiling or water in the attic, and write down the date of the storm. Stay off the roof. Then call your insurance company to open the claim and ask what they need from you, and call us to set up a damage assessment."
     }
    ]
   },
   {
    "heading": "What we can and can’t do",
    "blocks": [
     {
      "p": "We can help you present an accurate, well-documented claim. The decision on what is covered, and how much, belongs to your insurance company and depends on your policy. We won’t promise a particular outcome, but we will give you honest information about the damage and what it takes to fix it."
     },
     {
      "p": "Whatever your insurer decides, our project manager can walk you through your options for the repair itself, from a targeted fix to a full replacement."
     }
    ]
   },
   {
    "heading": "Start with a damage assessment",
    "blocks": [
     {
      "p": "Getting ready to submit a roof insurance claim? Call Golden City Remodeling and we’ll set up a time to assess the damage. We’ll help keep your claim accurate and moving forward, and when it’s time for the repair, our roofers are ready."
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
  "h1": "See what goes into your roof quote.",
  "intro": [
   {
    "p": "A roof quote is only useful if it matches the job you actually need done. At Golden City Remodeling, your quote comes from a project manager who has looked at your roof, not from a guess, and it lists every cost so you know exactly what you’re paying for."
   }
  ],
  "sections": [
   {
    "heading": "What goes into your quote",
    "blocks": [
     {
      "p": "No two roofs cost the same, because the price depends on a few specific things:"
     },
     {
      "list": [
       "Roof size: The total area to be covered drives the amount of material and labor.",
       "Material: Asphalt shingles and tile are priced differently, and so are the styles within each.",
       "Current condition: The state of your existing roof, and of the decking and layers beneath it, affects how much work is involved.",
       "Repair or replacement: Sometimes a repair solves the problem and a full replacement isn’t needed. Your quote reflects the option that fits your roof."
      ]
     },
     {
      "p": "Our project manager checks each of these in person before putting numbers on paper."
     }
    ]
   },
   {
    "heading": "An itemized quote with no hidden fees",
    "blocks": [
     {
      "p": "Your quote breaks the job down item by item and includes all prices up front. You won’t find surprise charges added later. If something changes once the old roof is off, such as damaged decking that couldn’t be seen beforehand, your project manager lets you know as the work progresses."
     }
    ]
   },
   {
    "heading": "When it’s time to ask for a quote",
    "blocks": [
     {
      "p": "Not sure whether your roof needs attention yet? Any of these is a good reason to request a quote:"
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
      "p": "Each of these suggests moisture is getting past the roofing, and the longer that goes on, the more the eventual fix costs."
     }
    ]
   },
   {
    "heading": "Request your free roof quote",
    "blocks": [
     {
      "p": "Estimates from Golden City Remodeling are free. Call us or submit the estimate form, and a project manager will arrange a visit to inspect your roof and put your quote together. Questions about which service you need? Our roofing page explains repairs, replacements and new roof installations."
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
    "p": "As your home remodeling contractor, we walk through the house with you before we plan a full remodel. Show us where everyone crowds into the kitchen, which rooms sit empty and where you need more storage. Those details shape the floor plan."
   },
   {
    "p": "A whole-home remodel treats the kitchen, bathrooms and living spaces as one project instead of a string of separate jobs. Planning them together means the layout, the plumbing and the wiring are decided once, and each room is built to fit the others."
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
      "p": "Moving a kitchen doorway can give you a longer counter and change how you reach the dining room. We look at both sides of each wall before we settle on a layout."
     }
    ]
   },
   {
    "heading": "We coordinate the work",
    "blocks": [
     {
      "p": "As a licensed general contractor, we handle the design, permits and construction, so the whole remodel runs through one contractor. We review the scope with you before work begins and walk through the finished rooms together."
     }
    ]
   },
   {
    "heading": "From the first visit to the final walkthrough",
    "blocks": [
     {
      "p": "Every remodel follows the same path, and your project manager keeps you posted at each step."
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
    "heading": "Start with kitchen and bathroom remodeling",
    "blocks": [
     {
      "p": "Most full home remodels begin with kitchen remodeling. Kitchens and bathrooms hold most of a home’s plumbing, wiring and ventilation, so they shape the rest of the plan. Keeping a sink or a toilet close to where the pipes already run can leave more of the budget for the finishes you’ll see every day."
     },
     {
      "p": "Living rooms and bedrooms come next. Opening a wall, adding a window or moving a closet changes how light and people move through the house, and we check what each wall carries before we suggest taking it out."
     }
    ]
   },
   {
    "heading": "What can we keep to control costs?",
    "blocks": [
     {
      "p": "We ask which features you’d miss if they were gone. Keeping a good hardwood floor or a kitchen layout you like can leave more of your budget for changes that matter to you. We check how each choice affects the rest of the work."
     }
    ]
   },
   {
    "heading": "Can we stay home during the remodel?",
    "blocks": [
     {
      "p": "We look at when you’ll lose access to your kitchen, bathrooms and entrances. If the only bathroom needs work or the whole house will be open at once, we’ll talk through a temporary move before you settle on a schedule."
     }
    ]
   },
   {
    "heading": "How to choose a home remodeling contractor",
    "blocks": [
     {
      "p": "When you compare contractors for a home remodel, these questions sort them quickly. We answer each of them at every estimate."
     },
     {
      "list": [
       "Is the contractor licensed? Look the number up with the Contractors State License Board (ours is #1011228)",
       "Who runs the job day to day? With us, it’s your project manager",
       "Who prepares the plans and applies for the permits? We do",
       "Is the estimate written after a visit to your home?",
       "Who walks through the finished rooms with you at the end?"
      ]
     }
    ]
   },
   {
    "heading": "Bring these to your estimate",
    "blocks": [
     {
      "p": "A few notes make the first visit more useful, and they help us price the work you actually want."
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
  "h1": "A home addition that feels like it belongs.",
  "intro": [
   {
    "p": "As a home addition contractor, Golden City Remodeling designs and builds room additions, from bedrooms to family rooms. We start where the new room meets the house. A bedroom needs a quiet approach, while a family room might open directly off the kitchen."
   }
  ],
  "sections": [
   {
    "heading": "Where the addition fits",
    "blocks": [
     {
      "p": "We walk the property with you and consider how much yard you want to keep, which windows bring daylight into existing rooms and where a new doorway makes sense."
     }
    ]
   },
   {
    "heading": "How we connect the new room",
    "blocks": [
     {
      "p": "We plan the foundation, roof connection and exterior finishes together. Inside, we look at floor levels, trim and door placement so the transition feels natural."
     }
    ]
   },
   {
    "heading": "A bump-out or a full room addition?",
    "blocks": [
     {
      "p": "A bump-out pushes one wall of an existing room outward to give a kitchen, a bathroom or a living room more space. A full room addition adds a new room, with its own foundation and roof, that connects to the house through a new doorway. We look at both on your lot and show you what each would change inside and out."
     },
     {
      "list": [
       "Bedroom or primary suite: a quiet corner of the house, often with its own bathroom",
       "Family room: usually off the kitchen, where the household already gathers",
       "Kitchen extension: a bump-out that makes room for an island or a dining area",
       "Home office: a room with its own door, away from the busiest part of the house"
      ]
     }
    ]
   },
   {
    "heading": "Plans and permits come first",
    "blocks": [
     {
      "p": "Before anything is built, we prepare plans for the new room and apply for the permits your city requires. Local rules set how close an addition can sit to the property lines and how much of the lot it can cover, so we check them early, while the layout is still easy to change."
     }
    ]
   },
   {
    "heading": "How a room addition is built",
    "blocks": [
     {
      "p": "The work follows the same order the house itself was built in."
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
      "p": "The wall into the house usually opens near the end, so most of the work happens outside your living space."
     }
    ]
   },
   {
    "heading": "Make it look like it was always there",
    "blocks": [
     {
      "p": "Outside, we match the roofline, the siding or stucco, the windows and the trim. Inside, we match the floor height, the door style and the paint, so the new room reads as part of the home rather than an add-on."
     }
    ]
   },
   {
    "heading": "What affects the price of a room addition?",
    "blocks": [
     {
      "p": "A bedroom and a bathroom of the same size involve different work. We look at how far new plumbing would travel, where the foundation meets the house and whether we need to move existing windows or doors."
     }
    ]
   },
   {
    "heading": "What should we check before choosing a location?",
    "blocks": [
     {
      "p": "Show us the part of the yard you want to keep. We’ll look at access for construction, the distance to property lines and the path from the new room to the nearest bathroom. We also review local planning requirements before finalizing the layout."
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
  "h1": "An ADU or garage conversion with its own door.",
  "intro": [
   {
    "p": "As an ADU contractor, we plan ADUs and garage conversions around the person who will live there. For a parent moving closer to family, a short path to the main house and a private entrance can both matter."
   }
  ],
  "sections": [
   {
    "heading": "Can you convert your garage into living space?",
    "blocks": [
     {
      "p": "We look at the garage floor, ceiling, windows and utility connections. Then we work through where the kitchen, bathroom and sleeping area could fit and what storage you would lose."
     },
     {
      "img": "/images/adu-backyard-wood-stucco.webp",
      "alt": "A detached backyard ADU with wood siding, white stucco and wide glass doors onto a patio"
     }
    ]
   },
   {
    "heading": "When a separate ADU makes sense",
    "blocks": [
     {
      "img": "/images/adu-kitchenette.webp",
      "alt": "Compact ADU with a skylight, oak kitchenette and garden doors"
     },
     {
      "p": "If you want to keep the garage, we can explore a detached accessory dwelling unit. We look at access from the street, privacy between windows and how much outdoor space each household would have."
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
      "p": "A garage conversion starts with walls, a roof and a floor that are already there, which can make it the simpler path. A detached ADU is built new from the foundation up, which gives you more freedom over its size, its layout and where it sits on the lot, and it lets you keep the garage."
     },
     {
      "p": "We walk through both options with you on site, so you can see what each one would mean for your yard, your parking and the person moving in."
     }
    ]
   },
   {
    "heading": "Which kind of ADU fits your lot?",
    "blocks": [
     {
      "p": "Accessory dwelling units come in a few forms. Your city’s rules decide which of them your lot allows and how large each can be, so we check them on the first visit."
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
    "heading": "Plans and permits for an ADU",
    "blocks": [
     {
      "p": "An ADU is a home of its own, so it goes through your city’s plan review before construction starts. We prepare the drawings and handle the permit application, and your project manager keeps you updated while the city reviews them."
     }
    ]
   },
   {
    "heading": "Utilities for a second home",
    "blocks": [
     {
      "p": "Water, sewer and electrical service decide much of the layout. We check where the lines run today, whether the main electrical panel can carry a second kitchen and bathroom, and how far new lines would need to travel, before the floor plan is final."
     }
    ]
   },
   {
    "heading": "What affects the cost of a garage conversion?",
    "blocks": [
     {
      "p": "An existing garage gives us walls to start with. We check the floor level, condition of the structure and distance to water, sewer and electrical connections. A bathroom close to existing plumbing can change how much of the floor we need to open."
     }
    ]
   },
   {
    "heading": "How do we plan for privacy?",
    "blocks": [
     {
      "p": "We walk the route from the street to the new front door. Then we look at where the main house faces the ADU. Shifting a window or turning the entrance toward a side path can give both households more privacy."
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
  "h1": "Kitchen remodeling planned around how you cook.",
  "intro": [
   {
    "p": "As a kitchen remodeling contractor, we start with how your household uses the room: who cooks, where the groceries land and where everyone gathers while dinner is made. Those habits tell us where the sink, the range and the refrigerator belong."
   },
   {
    "p": "A kitchen holds more plumbing, wiring and ventilation than almost any other room, so a remodel reaches into the walls and the floor as much as the cabinets. We plan all of it as one project, and your project manager runs it from the first visit to the final walkthrough."
   }
  ],
  "sections": [
   {
    "heading": "Choose a layout that fits the room",
    "blocks": [
     {
      "p": "The shape of the room narrows the choice. We draw the options to scale so you can compare the walking paths and the counter space before a single wall changes."
     },
     {
      "list": [
       "Galley: two facing runs of counter, efficient in a narrow room",
       "L-shape: counters along two walls, which leaves the room open to a table",
       "U-shape: counters on three sides, with the most storage and work surface",
       "Island: a work surface or seating in the middle, where the room is wide enough to walk around it"
      ]
     }
    ]
   },
   {
    "heading": "Keep the plumbing or move it?",
    "blocks": [
     {
      "p": "Moving the sink to an island means new supply and drain lines under the floor, and moving the range can mean a new gas line or circuit and a new route for the hood to vent outside. Keeping them close to where the lines already run can leave more of the budget for the cabinets and counters you will see every day. We show you what each move involves before you decide."
     }
    ]
   },
   {
    "heading": "Pick the appliances before the cabinets",
    "blocks": [
     {
      "p": "Cabinet sizes, outlets and circuits all depend on the appliances, so we ask you to choose them early. A wider refrigerator or a range with a larger hood changes the cabinet plan, and an induction cooktop or a second oven may need its own circuit."
     }
    ]
   },
   {
    "heading": "Which permits does a kitchen remodel need?",
    "blocks": [
     {
      "p": "Work that changes plumbing, wiring, gas lines, ventilation or walls generally needs a permit, and the city inspects it before the walls are closed. We check what your city requires, prepare the plans, apply for the permits and arrange the inspections, so you are not left to deal with the building department yourself."
     }
    ]
   },
   {
    "heading": "From the first visit to the final walkthrough",
    "blocks": [
     {
      "p": "Every kitchen remodel follows the same path, and your project manager keeps you posted at each step."
     },
     {
      "list": [
       "We visit, listen and measure the kitchen",
       "We draw the layout and review it with you",
       "You choose the cabinets, counters and appliances",
       "We prepare the plans and apply for the permits",
       "We open the walls and run the plumbing and wiring, inspected before they close",
       "We install the cabinets, counters, fixtures and finishes",
       "We walk through the finished kitchen with you"
      ]
     }
    ]
   },
   {
    "heading": "Living without a kitchen for a while",
    "blocks": [
     {
      "p": "For part of the remodel the kitchen is out of use. We tell you ahead of time which stretch of the work that is and which days the water or power will be off, so you can set up a small temporary kitchen elsewhere in the house."
     }
    ]
   },
   {
    "heading": "Bring these to your estimate",
    "blocks": [
     {
      "p": "A few notes make the first visit more useful and help us price the kitchen you actually want."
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
  "group": "residential",
  "label": "Bathroom Remodeling",
  "title": "Bathroom remodeling — showers, tubs, vanities and permits",
  "metaTopic": "Bathroom remodeling contractor",
  "description": "Remodel your bathroom with one contractor for the shower or tub, vanity, tile, plumbing and permits.",
  "h1": "Bathroom remodeling that starts behind the walls.",
  "intro": [
   {
    "p": "Most of a bathroom remodel is about water, from where it comes in and drains to where it must never reach. As a bathroom remodeling contractor, we open the walls and the floor where we need to, so the new tile goes over sound framing, updated plumbing and a proper waterproof layer."
   },
   {
    "p": "We start by asking who uses the room and when. A bathroom shared by children before school is planned differently from a primary bath or a guest bath that sees use a few nights a month."
   }
  ],
  "sections": [
   {
    "heading": "Shower, tub or both?",
    "blocks": [
     {
      "p": "A walk-in shower is easier to step into and to clean, while a tub suits small children and long soaks. If this is the only tub in the house, we talk through who still needs one before we take it out."
     }
    ]
   },
   {
    "heading": "Waterproofing and ventilation come first",
    "blocks": [
     {
      "p": "Tile and grout are not waterproof on their own. Behind a new shower we install a waterproof membrane and slope the floor to the drain, and we make sure the exhaust fan vents outside rather than into the attic, so moisture leaves the room instead of feeding mold."
     }
    ]
   },
   {
    "heading": "Vanity, storage and lighting",
    "blocks": [
     {
      "p": "We size the vanity to the room and the people using it: one sink or two, drawers or doors, a medicine cabinet or open shelves. Light at the mirror matters as much as the ceiling light, so we plan the wiring for both before the walls close."
     }
    ]
   },
   {
    "heading": "Planning for easier access",
    "blocks": [
     {
      "p": "If anyone in the house moves less easily, or you plan to stay for years, a few choices make the room safer now and later."
     },
     {
      "list": [
       "Curbless shower: no ledge to step over",
       "Blocking in the walls: solid backing where grab bars can go, now or later",
       "Wider doorway: room for a walker or a wheelchair",
       "Comfort-height toilet and a handheld shower head"
      ]
     }
    ]
   },
   {
    "heading": "Which permits does a bathroom remodel need?",
    "blocks": [
     {
      "p": "Moving a toilet, shower or sink, adding a circuit or a fan, or changing a wall generally needs a permit, and the city inspects the plumbing and wiring before the walls are closed. We check what your city requires, prepare the plans, apply for the permits and arrange the inspections."
     }
    ]
   },
   {
    "heading": "From the first visit to the final walkthrough",
    "blocks": [
     {
      "p": "Every bathroom remodel follows the same path, and your project manager keeps you posted at each step."
     },
     {
      "list": [
       "We visit, listen and measure the bathroom",
       "We plan the layout and review it with you",
       "You choose the tile, fixtures and vanity",
       "We prepare the plans and apply for the permits",
       "We remove the old finishes and check the framing and pipes",
       "We run the plumbing and wiring, inspected before the walls close",
       "We waterproof, tile and install the fixtures",
       "We walk through the finished bathroom with you"
      ]
     }
    ]
   },
   {
    "heading": "If it is your only bathroom",
    "blocks": [
     {
      "p": "When the house has one bathroom, the schedule matters most. We tell you ahead of time which days the toilet and shower will be out of use, and we talk through the options before you settle on a start date."
     }
    ]
   },
   {
    "heading": "Bring these to your estimate",
    "blocks": [
     {
      "p": "A few notes make the first visit more useful and help us price the work you want."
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
  "h1": "Help your exterior walls reflect the sun’s heat.",
  "intro": [
   {
    "p": "Your house is probably the largest purchase you will ever make, and its exterior takes the full force of the weather year after year. Lifetime paint lets you protect that surface for the long run instead of planning on another repaint every few years."
   },
   {
    "p": "The coating we recommend at Golden City Remodeling is Cool Life™. It is made locally and formulated for the hot summers, dry and windy autumns and wet winters we see here."
   }
  ],
  "sections": [
   {
    "heading": "How Cool Life differs from ordinary paint",
    "blocks": [
     {
      "p": "Cool Life goes on far thicker than a standard exterior paint, and that body is the source of its staying power. Here is what homeowners get from it:"
     },
     {
      "list": [
       "Sun protection: The coating bounces the sun’s ultraviolet rays away from your walls. Think of it as sunscreen for the outside of your house, so the color fades much more slowly.",
       "A cooler house: Because UV rays are reflected instead of absorbed, your walls take in less heat, and the rooms behind them can stay cooler for longer.",
       "Less upkeep: The coating is elastic, and the manufacturer backs it against defects that would cause early chipping, flaking, peeling or cracking. That adds up to fewer touch-ups over the years.",
       "A lifetime warranty: Cool Life comes with a lifetime warranty covering the look and integrity of your exterior. Ask us for the detailed warranty terms."
      ]
     }
    ]
   },
   {
    "heading": "Why application matters as much as the product",
    "blocks": [
     {
      "p": "A coating like this only performs the way it should when it goes on correctly. Cool Life is meant to be installed only by technicians who have been trained on it, and our installers have that factory training."
     },
     {
      "p": "That training covers both how to prepare your walls and how to apply the coating, so the finish bonds well and holds up the way the manufacturer intends."
     }
    ]
   },
   {
    "heading": "Straightforward pricing and financing",
    "blocks": [
     {
      "p": "Your quote lists the cost of materials, application and cleanup up front, so you know the full price before any work starts. If you would rather spread the cost out, financing lets you protect your exterior now."
     },
     {
      "p": "Most important, our warranties stand behind the finished product, so you can count on being satisfied with the result."
     }
    ]
   },
   {
    "heading": "See whether lifetime paint suits your home",
    "blocks": [
     {
      "p": "Thousands of homeowners have already chosen Cool Life to protect and improve their homes. A project manager can look at your exterior during a free in-person estimate and explain what the coating would involve."
     },
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595 to get started."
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
  "h1": "Exterior painting starts before the first coat.",
  "intro": [
   {
    "p": "New exterior paint changes how your house looks from the street, but its value goes beyond curb appeal. It adds a protective layer against sun and weather and helps your property value. For many homeowners, it is the update that makes them love the house all over again."
   },
   {
    "p": "Golden City Remodeling paints homes, and our painters concentrate on the steps that decide how long a paint job lasts, and we treat every client as a neighbor from the first estimate to the final inspection."
   }
  ],
  "sections": [
   {
    "heading": "The exterior paints we recommend",
    "blocks": [
     {
      "p": "A finish is only as good as the paint under it, so we choose exterior products made to stand up to the weather. Our two recommendations are Cool Life™ coating and Dunn-Edwards Paints."
     },
     {
      "h3": "Cool Life™"
     },
     {
      "p": "This lifetime coating reflects UV light. By reflecting ultraviolet heat, it can lower the outside temperature of your walls by as much as 37°F. That helps the inside of your home stay cooler and can trim your energy bills, and the coating keeps its color and integrity for many years."
     },
     {
      "h3": "Dunn-Edwards paints"
     },
     {
      "p": "Dunn-Edwards has been making paint in the Southwest since 1925, built around a simple aim: fine paint, good service and fair prices. We rely on it for our residential and commercial painting jobs alike."
     }
    ]
   },
   {
    "heading": "Our painting process, step by step",
    "blocks": [
     {
      "p": "You will know what is happening at each stage, and you will know the price before we begin."
     },
     {
      "list": [
       "Site visit and quote: An experienced project manager visits your home, looks over the exterior and gives you the cost of the project. No hidden fees are added later.",
       "Pressure wash: We wash the entire exterior to strip away dirt and debris, so the new paint can grip the surface and protect it.",
       "Surface check: With the house clean, our crews look for cracked or damaged areas that would show through and spoil the new finish.",
       "Wood repair and sanding: Damaged wood is repaired or replaced, and wood surfaces are sanded so they are sound and ready for primer.",
       "Full primer coat: Instead of priming only the bare spots, we prime the whole house so the topcoat bonds evenly everywhere.",
       "Finish coats: Our painters apply one or two coats of premium paint, taking care around trim and the other details of your home.",
       "Final inspection: A GCR manager inspects the completed job to make sure you are fully satisfied with how your house looks."
      ]
     }
    ]
   },
   {
    "heading": "One contractor for whatever the prep uncovers",
    "blocks": [
     {
      "p": "As a licensed General B contractor, we can deal with problems a painting-only company would have to hand off. If prep turns up something that needs attention, our crews can fix it on the spot and keep the project moving."
     },
     {
      "p": "We also agree on budget and schedule with you at the start, so cost and timing stay clear throughout. Our crews follow current best practices, from assessing the exterior to choosing the right products for it."
     }
    ]
   },
   {
    "heading": "Painters our clients call back",
    "blocks": [
     {
      "p": "Preparing and painting a house is part science and part craft. About 70% of our projects come from returning clients or people they referred to us, and we take that as the best measure of our work."
     },
     {
      "p": "We offer competitive pricing and easy financing, and we aim to finish on time and within the budget we set together. Call us at (310) 361-3271 or (818) 647-9595 to schedule your free estimate."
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
  "h1": "Window replacement that keeps the light, not the drafts.",
  "intro": [
   {
    "p": "Windows let in light, warmth and fresh air, and they shape how your house looks inside and out. When yours fall short on more than one of those jobs, it is worth thinking about new ones, and the payoff often goes further than homeowners expect."
   },
   {
    "p": "Golden City Remodeling can replace your windows as a project on its own or as part of a larger home improvement job."
   }
  ],
  "sections": [
   {
    "heading": "It starts with a window specialist",
    "blocks": [
     {
      "p": "First, one of our window specialists comes to your home. The goal is to explain your options, answer your questions and pin down exactly what your home needs, then give you a complete quote."
     },
     {
      "p": "Most of the calls we get are about trading old single-pane windows for insulated double-pane windows filled with argon gas. We install brands known for quality and durability, including:"
     },
     {
      "list": [
       "Milgard Windows",
       "Crystal®",
       "Value Windows"
      ]
     },
     {
      "p": "If you have a different style in mind, tell us. Every client wants something a little different, and our specialists are glad to talk through any window you are considering, along with the rest of your renovation."
     }
    ]
   },
   {
    "heading": "Schedule your installation",
    "blocks": [
     {
      "p": "What happens after the quote depends on your project. Many clients replace their windows during another renovation, and in that case we fit the window work into the larger schedule. If windows are the only job, we can begin right away."
     },
     {
      "p": "The length of the job depends on how many windows you are replacing and what type they are. Once we have that information, a project manager can give you an estimated timeline."
     }
    ]
   },
   {
    "heading": "What new windows do for your home",
    "blocks": [
     {
      "p": "Upgrading to better windows changes how your home feels and what it is worth. Here is what to expect:"
     },
     {
      "list": [
       "Higher home value: Windows are easy to overlook during a renovation, yet buyers notice them. New windows add to the value of your home, and our projects page shows how much they can change a room.",
       "Safety and security: Old or damaged windows with broken seals, weak locks or cracked glass give an intruder an easy way in, and weather damage can turn them into a health concern.",
       "Cleaner indoor air: Well-sealed windows keep pollen, dust and dirt outside, so the air in your home stays cleaner.",
       "Lower energy use: Sunlight brings heat with it. Energy-efficient windows limit how much UV light gets in, which keeps rooms cooler and trims your energy bill.",
       "A quieter house: Depending on the glass you pick, new windows can block a lot of outside noise. Triple-pane and laminated glass are good at shutting out car horns, barking dogs and airplanes.",
       "A more finished remodel: Swapping out the windows during a kitchen or bathroom remodel is often the touch the room was missing."
      ]
     }
    ]
   },
   {
    "heading": "Get a clear, honest quote",
    "blocks": [
     {
      "p": "We explain each step so you can make informed choices, and our quote has no hidden fees. We look after your windows and your budget alike."
     },
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595 to set up a free in-person estimate."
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
  "h1": "Connect your home to its foundation.",
  "intro": [
   {
    "p": "Our area sits in one of the world’s most active earthquake zones. The next big California earthquake is a question of when, not if, and the U.S. Geological Survey expects it within the next 100 years."
   },
   {
    "p": "Large quakes are not the only threat. The small tremors that happen far more often can wear on a house a little at a time. Foundation earthquake retrofitting gives you the peace of mind of knowing your home and family are better protected from both."
   }
  ],
  "sections": [
   {
    "heading": "Why so many older homes need it",
    "blocks": [
     {
      "p": "Many homes, especially those built before 1985, were built without a secure connection to their foundations."
     },
     {
      "p": "Since nobody can predict when an earthquake will hit, more insurance companies are encouraging, and in some cases requiring, homeowners to reinforce their houses. Our seismic retrofitting and foundation bolting work strengthens the connection between your house and its foundation, so you can rest easier."
     }
    ]
   },
   {
    "heading": "Find the weak points first",
    "blocks": [
     {
      "p": "Our team uses modern equipment to check whether your foundation is sound or needs reinforcing. The inspection is designed to locate the vulnerable areas, so the retrofit goes exactly where it does the most good."
     },
     {
      "p": "A properly retrofitted house is better prepared for the gradual wear of frequent small tremors as well as the sudden damage a major earthquake can cause."
     }
    ]
   },
   {
    "heading": "How the retrofit is done",
    "blocks": [
     {
      "list": [
       "Assessment: A member of our crew visits your property and evaluates the condition of your foundation.",
       "Bolting: Our crews pinpoint damaged or weak areas and fasten the house to its foundation with specialized tools.",
       "Finishing: With the bolts in place, we fill any cracks and add posts where they are needed so the house is properly secured."
      ]
     },
     {
      "p": "Many retrofits take only a few days. After that, your home is better protected against everyday tremors and a major quake alike."
     }
    ]
   },
   {
    "heading": "Why homeowners trust GCR with structural work",
    "blocks": [
     {
      "p": "Homeowners know Golden City Remodeling for quality roofing and structural work. We bring the same care, precision and service to earthquake retrofitting and foundation work, so your home is ready when the next major quake hits."
     },
     {
      "p": "Your quote spells out materials, labor and cleanup before we start, and financing is available if you would like to spread out the cost. Call us at (310) 361-3271 or (818) 647-9595 to schedule a free estimate."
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
  "h1": "Patio covers that bring shade to your yard.",
  "intro": [
   {
    "p": "A patio cover turns your backyard into a room you can use whatever the weather, rain included. Whether you want a first patio cover or a replacement for a worn one, you get a space for cooking, reading, hosting friends or simply spending time with family."
   },
   {
    "p": "If the patio itself is too small or worn, we can fix that first. Our pavers and cement crews can lay a new patio with quality paving stones from a dealer we trust, and then we build the cover over it. As a General B contractor, we handle both parts of the job."
   }
  ],
  "sections": [
   {
    "heading": "Three kinds of patio covers",
    "blocks": [
     {
      "p": "Our patio specialists help you choose a cover that fits your house and the way you plan to use the space. We offer three types:"
     },
     {
      "list": [
       "Solid Alumawood: Full shade and added appeal, with no wiring and no extra energy use.",
       "Insulated: Built to take electrical fittings, so you can add lights, a ceiling fan and decorative touches.",
       "Lattice: Dappled shade during the day and an open look at the night sky after dark."
      ]
     }
    ]
   },
   {
    "heading": "From design to your first afternoon in the shade",
    "blocks": [
     {
      "p": "Once we know which type suits you, we take care of everything else: the design, the permits, the construction and the cleanup. Many patio covers are finished within a few days, and then the shade is yours."
     },
     {
      "p": "Our specialists design each cover with your home in mind, so the finished structure looks like it belongs there and adds to the feel of your backyard."
     }
    ]
   },
   {
    "heading": "A carport built the same way",
    "blocks": [
     {
      "p": "Our patio cover construction also works for a carport. A covered space keeps the sun’s harmful rays off your cars, your boat and anything else you would rather not leave exposed."
     }
    ]
   },
   {
    "heading": "Built to our standards, backed by our guarantee",
    "blocks": [
     {
      "p": "Our crews build every cover to strict quality guidelines so it holds up for years, and we take pride in finishing on schedule and on budget. Like all of our residential and commercial work, patio covers come with our straightforward guarantee."
     },
     {
      "p": "Flexible financing can help you enjoy the backyard you want now. Call us at (310) 361-3271 or (818) 647-9595 for a free estimate."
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
  "h1": "Plan a path from driveway to doorstep.",
  "intro": [
   {
    "p": "If your concrete driveway or walkway looks tired, interlocking paving stones are one of the most noticeable upgrades you can make. They dress up the front of your house, stand up to years of use and add to what your property is worth."
   },
   {
    "p": "Golden City Remodeling installs pavers and cement for homeowners, and our crews pay close attention to the details that make an installation last."
   }
  ],
  "sections": [
   {
    "heading": "Why we install Angelus Paving Stones",
    "blocks": [
     {
      "p": "Our pavers come from Angelus Paving Stones, a supplier of premium paving materials for homes and businesses. Their line comes in many colors and styles, so we can match the stones to your house and to the look you are after."
     },
     {
      "p": "Our team has its favorites from the Angelus collection, and if you already have a particular style in mind, Angelus can very likely supply it."
     }
    ]
   },
   {
    "heading": "Where pavers make the biggest difference",
    "blocks": [
     {
      "p": "Most of our paver and cement projects fall into three groups:"
     },
     {
      "list": [
       "Driveways: Concrete and interlocking pavers handle daily traffic for years while making the front of your home more attractive.",
       "Walkways: A paved path guides guests where you want them, keeps feet off the lawn and adds curb appeal.",
       "Patios: A paver patio gives you more room to relax and entertain and adds value to your home."
      ]
     },
     {
      "p": "Paving stones resist cracking and chipping, and they need very little care. Homeowners use them to make paths safer underfoot and to show off the best features of their home and garden."
     }
    ]
   },
   {
    "heading": "Choosing GCR as your paving contractor",
    "blocks": [
     {
      "p": "A paver surface is only as good as the ground beneath it. We take the time to prepare the area properly and set each stone with care, so you get the full benefit of a durable product."
     },
     {
      "p": "Your quote shows the cost of materials, installation and cleanup up front. Our financing options let you start now instead of saving up, and our warranties back the finished work so you can be sure you are happy with it."
     }
    ]
   },
   {
    "heading": "Ready to plan your new driveway or patio?",
    "blocks": [
     {
      "p": "A project manager can look at your property, talk through colors and layouts and give you a price during a free in-person estimate. Call us at (310) 361-3271 or (818) 647-9595, or ask us about flexible financing."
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
  "h1": "Plan solar around the roof you have.",
  "intro": [
   {
    "p": "More homeowners are turning to solar panels to make their own power from sunlight. The appeal is simple: lower energy costs, a lighter footprint on the environment and a home that is worth more."
   },
   {
    "p": "Nothing about your daily routine has to change. You keep running the air conditioning, the television, the Wi-Fi and your appliances, only now on energy that starts with the sun."
   }
  ],
  "sections": [
   {
    "heading": "A system planned around your roof",
    "blocks": [
     {
      "p": "Our team works out which solar panel system and layout suit the style of your roof, whether it is on a home or a business. Then we give you an estimate with no hidden fees. The price we quote at the start is the price you pay when the work is done."
     },
     {
      "p": "Rebates and incentives can take a real bite out of the cost of a new system, and we offer several financing options as well. During your consultation, one of our experts will go over your questions and explain how a system would work for you."
     }
    ]
   },
   {
    "heading": "What solar power does for you",
    "blocks": [
     {
      "p": "With sunshine nearly all year, solar makes sense for homes and commercial buildings. Over time, the panels can pay for themselves by cutting what you spend on gas and electricity."
     },
     {
      "list": [
       "Clean, renewable power: Sunlight is an endless energy source. Unlike oil, coal and natural gas, it doesn’t release harmful gases into the air.",
       "A smaller energy bill: Solar can bring your bill down a lot. You can’t fully cut ties with the power grid, but storing solar energy in batteries can lower your bill or even eliminate it.",
       "Little upkeep: Panels need little or no maintenance. A cleaning two or three times each year is usually all it takes.",
       "Higher property value: Interest in solar keeps growing across the country, which makes a home or business with panels more attractive to buyers."
      ]
     }
    ]
   },
   {
    "heading": "A clean, low-profile look",
    "blocks": [
     {
      "p": "Panels should look good on your roof, not just work well. The panels we install sit low against the roof, with built-in front skirts and no mounting hardware in view, so the array looks clean and streamlined."
     },
     {
      "p": "You get the energy savings and a roofline you are still proud of."
     }
    ]
   },
   {
    "heading": "Store your power with Tesla Powerwall",
    "blocks": [
     {
      "p": "Tesla has led the way in clean vehicles and solar power, and its Powerwall pairs with your panels to store the energy they produce. That stored power is ready when you need it, at any hour and in any weather."
     },
     {
      "p": "With a Powerwall, your solar system can even keep your home running during a grid outage."
     }
    ]
   },
   {
    "heading": "Talk to us about going solar",
    "blocks": [
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595 to schedule a consultation and a free estimate."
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
  "h1": "Foundation repair before small cracks spread.",
  "intro": [
   {
    "p": "Your foundation carries the load of the whole house and passes it down into the ground. When the foundation is damaged, that weight can shift, and the rest of your home can be seriously harmed as a result. That is the point where a foundation repair becomes necessary."
   },
   {
    "p": "In California, earthquakes are a frequent cause of foundation damage. After a significant quake, have a professional inspect your foundation or check it yourself. Catching damage early keeps it from getting worse, and once you find it, it should be repaired as soon as possible."
   }
  ],
  "sections": [
   {
    "heading": "Warning signs outside and inside the house",
    "blocks": [
     {
      "p": "Many homeowners don’t know what foundation trouble looks like. These are the signs to watch for:"
     },
     {
      "list": [
       "Cracks in the foundation: Walk around the outside of your house and look closely at the foundation itself. Hairline cracks are usually not a concern, but large cracks that run in a zig-zag pattern deserve a closer look. On a brick foundation, watch for the same pattern, as well as bricks that stick out or gaps in the brickwork.",
       "Cracks in interior walls: Cracked drywall may be the first thing you notice. As with the foundation, zig-zag cracks are the ones to worry about, especially where a wall meets another wall or the ceiling.",
       "Uneven floors and doors out of square: No house is built perfectly, so a door that is slightly off is not always a problem. A door that is out of square with cracks above it is a real cause for concern. Floors that drop over one or two inches across 15 feet are another warning sign.",
       "Separated expansion joints: Expansion joints let a house adjust as the ground moves and as humidity and temperature change. A failed joint can lead to a damaged foundation, and a failing foundation can also pull a joint apart."
      ]
     }
    ]
   },
   {
    "heading": "Get the problem looked at",
    "blocks": [
     {
      "p": "If you notice any of these signs, don’t wait for them to spread. Golden City Remodeling can inspect your foundation, explain what we find and carry out the repairs it needs."
     },
     {
      "p": "Because earthquakes are such a common cause of damage here, ask us about foundation retrofitting too. Bolting a house to its foundation helps it ride out future tremors."
     }
    ]
   },
   {
    "heading": "Schedule your free estimate",
    "blocks": [
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595 for more details or to book a free in-person estimate."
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
  "h1": "Replace cracked stucco or worn vinyl siding.",
  "intro": [
   {
    "p": "Siding is your home’s outer shell. It keeps the weather out, and it makes up much of what people see when they look at your house. Once it is damaged or badly aged, it can no longer do either job well, and the value of the property drops along with it."
   },
   {
    "p": "That is why siding belongs near the top of the list of exterior features to check and maintain regularly. Golden City Remodeling has replaced siding for many homeowners, and we can help you keep your house good-looking and sealed against the elements."
   }
  ],
  "sections": [
   {
    "heading": "The two siding materials we replace",
    "blocks": [
     {
      "p": "Most homes are clad in vinyl or stucco. We replace both, and each one brings its own advantages."
     },
     {
      "h3": "Vinyl siding"
     },
     {
      "p": "Vinyl is the most widely used option because it is affordable and comes in an enormous range of colors and textures. Texture is one of the best ways to give an exterior more character, and vinyl makes it easy to layer different looks."
     },
     {
      "p": "Vinyl also asks very little of you. A pressure wash once a year keeps dirt and grime from building up and keeps it looking clean."
     },
     {
      "p": "The drawback shows up when vinyl is damaged. A damaged panel can’t be patched, so the whole panel has to be replaced."
     },
     {
      "h3": "Stucco siding"
     },
     {
      "p": "Stucco is another popular, affordable choice. It is a cement-based material applied over wire or wood mesh, and once it cures it leaves a distinctive texture you can tailor to your home and your taste."
     },
     {
      "p": "Vinyl comes painted in a set color, while stucco has its pigment mixed right in, so both color and texture are yours to choose. Stucco resists fire and water, and because it forms one continuous surface, it keeps water out far better."
     },
     {
      "p": "Its weak point is earthquakes, since strong shaking can crack stucco or make it crumble. The upside is that stucco can be patched, which makes repairs simpler than with vinyl."
     }
    ]
   },
   {
    "heading": "Book a free siding estimate",
    "blocks": [
     {
      "p": "Not sure which material suits your house, or whether your current siding can be repaired? A project manager can look at it during a free in-person estimate and help you protect both the value and the look of your home."
     },
     {
      "p": "Call us at (310) 361-3271 or (818) 647-9595, or request your estimate online."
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
  "h1": "Give your storefront a fresh coat.",
  "intro": [
   {
    "p": "The outside of your building is the first thing a customer, client or tenant judges. Golden City Remodeling paints offices, storefronts, industrial sites and apartment buildings, and our crews also take on projects for government properties."
   },
   {
    "p": "Whatever kind of property you manage, a well-planned paint job helps it look cared for and keeps its value up. Here’s how we approach commercial work and what you can expect from our painters."
   }
  ],
  "sections": [
   {
    "heading": "Why a fresh exterior matters to your business",
    "blocks": [
     {
      "p": "Faded, chalky or peeling walls tell visitors the owner has stopped paying attention. A clean coat in a current color sends the opposite message: someone looks after this building, and probably looks after the people who walk into it too."
     },
     {
      "p": "Color also shapes how people feel. Red, for instance, appears in the logos of many fast-food chains because it tends to energize people. The effect is subtle, but a well-chosen palette can put visitors in a good mood before they reach the front door."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Commercial-Exterior-painters-1024x683-1.jpg",
      "alt": "A painter in a high-visibility vest brushing pale yellow paint onto the trim around a window"
     }
    ]
   },
   {
    "heading": "A complete service, not just a new color",
    "blocks": [
     {
      "p": "Your building is an asset that earns money for your business, and the exterior protects it. That’s why a GCR painting job covers far more than the brushwork:"
     },
     {
      "list": [
       "Color guidance: we help you choose a scheme that suits your business and your building.",
       "Repairs first: problems we find during the inspection are fixed before any paint goes on.",
       "Proven paint: most of our commercial projects use Dunn-Edwards, and we also recommend Cool Life for durable results.",
       "Cleanup: the site is cleaned when the painting wraps up."
      ]
     },
     {
      "p": "While we work, our crews protect everything around the building, including landscaping, parked vehicles, signs and nearby structures. Your commercial property gets the same care our painters give a family’s home."
     },
     {
      "p": "Pricing is open from the first meeting. You’ll know what the project costs before it starts, and no surprise fees show up later."
     }
    ]
   },
   {
    "heading": "How our commercial painting process works",
    "blocks": [
     {
      "p": "Commercial projects follow the same careful sequence we use on homes:"
     },
     {
      "list": [
       "Site visit: a project manager walks the building, works out the labor and materials needed and sends you a detailed proposal.",
       "Pressure washing: once you approve, we wash off dust, dirt and debris so the paint bonds to a clean surface.",
       "Close inspection: the crew checks the walls for cracks, gaps and other trouble so those spots get fixed instead of painted over.",
       "Surface repairs: damaged wood is replaced and rough or uneven areas are sanded smooth.",
       "Primer: the whole building receives a full coat of primer. Some painters skip it to save time; we don’t, because it helps the finish last.",
       "Paint: we apply one or two finish coats, usually Dunn-Edwards or Cool Life.",
       "Final walk-through: a GCR manager inspects the finished work and makes sure you’re happy with it."
      ]
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Eastown-exterior-1024x686-1.jpg",
      "alt": "The Eastown apartment building after its exterior was repainted gray"
     }
    ]
   },
   {
    "heading": "Painting occupied buildings without the disruption",
    "blocks": [
     {
      "p": "Apartment buildings and other occupied properties need a contractor who communicates. We’ve painted many of them, and we work closely with both the management team and the people who live there."
     },
     {
      "p": "Our crews let tenants know the schedule and what we plan to do each day. Nobody is startled by a ladder outside the window, and residents can see that their landlord is looking out for them."
     },
     {
      "p": "We keep you, the owner or manager, informed at every stage as well, from the first walk-through to the final inspection, so the finished building matches what you expected."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Apartment-building-exterior-painting-1024x683-1.jpg",
      "alt": "Painters applying green paint to the outside of an apartment building"
     }
    ]
   },
   {
    "heading": "Schedule your free estimate",
    "blocks": [
     {
      "p": "Ready to refresh your building? Call Golden City Remodeling at (650) 610-2484 to set up a free in-person estimate for your commercial exterior painting project."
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
  "h1": "Plan roof work around your business.",
  "intro": [
   {
    "p": "Your building’s roof stands between your business and the weather all year. When it’s sound, it protects your staff, customers, tenants and the long-term value of the property. When it’s ignored, it puts all of them at risk and turns small problems into costly ones."
   },
   {
    "p": "Golden City Remodeling takes care of commercial roofs of every size, from a single leak to a new roof on a large commercial or government building. We specialize in low-slope and flat roofing systems and work on apartment and multifamily buildings, hotels, offices, retail centers and industrial sites."
   }
  ],
  "sections": [
   {
    "heading": "What our commercial roofers handle",
    "blocks": [
     {
      "p": "Not every building needs a new roof. Our job is to find out what yours actually needs and recommend the right service, whether that’s a repair, a full replacement, a new installation or a regular maintenance plan."
     },
     {
      "list": [
       "Repairs: leaks, damaged areas and worn sections fixed before the damage spreads.",
       "Replacement and installation: a complete new roofing system when the old one has reached its limit.",
       "Inspections: a close look at the entire roof, followed by a full report on its condition.",
       "Maintenance programs: scheduled care that helps your roof last longer and protects your investment."
      ]
     },
     {
      "p": "Before recommending anything, our roofers look at how your building is used and what you need from its roof. The aim is always a roof that is durable and efficient for your property, not a one-size-fits-all package."
     },
     {
      "h3": "Why regular inspections pay off"
     },
     {
      "p": "We recommend having a commercial roof inspected twice a year. After each visit, you get a full report that explains the condition of the roof, any problems we found and the work you’re likely to need in the future. Our blog covers the reasons for routine commercial roof inspections in more detail."
     }
    ]
   },
   {
    "heading": "Choose the right roofing system",
    "blocks": [
     {
      "p": "Every project starts with an inspection, then a plain explanation of what we found and a detailed estimate. Next, we weigh what you want to spend, how your roof is built and what you need it to do, and help you settle on a system."
     },
     {
      "p": "Our commercial roofing materials come from CertainTeed. Their products meet our standards and give our clients a wide range of options, including:"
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
      "p": "You don’t have to sort through these choices alone. Our inspection and estimate point you to the system that fits your property best, and once you decide, our crews get to work."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/3.-Foam-anf-1st-Elastomeric-commercial-roof.jpeg",
      "alt": "Aerial view of an apartment building roof as workers apply the final coating"
     }
    ]
   },
   {
    "heading": "Why property owners choose GCR",
    "blocks": [
     {
      "p": "Our crews bring years of commercial roofing experience. They assess the existing structure, choose the right solution and follow current industry practices, working with care and precision from start to finish."
     },
     {
      "p": "With a General B license and a C-39 roofing license behind us, our trained crews are ready for whatever comes up on the job site. We keep our pricing competitive and offer easy financing, and about 70% of our work comes from returning or referred clients."
     },
     {
      "p": "We also want the experience to be easy. From the first call to the final walk-through, you’ll know who is running your project, what comes next and how the work is going."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Webp.net-resizeimage-1-min-1024x767-1.jpg",
      "alt": "GCR roofers replacing an apartment building roof on a sunny day"
     }
    ]
   },
   {
    "heading": "Backed by a manufacturer warranty and our guarantee",
    "blocks": [
     {
      "p": "We think of ourselves as your neighbors, and we want the roofs we build to last. Every material we install comes with the manufacturer’s warranty."
     },
     {
      "p": "We also stand behind our own work. If a problem with our service ever comes up, we pay for the labor, materials and anything else it takes to correct it. It’s one more reason building owners can hire us with confidence."
     },
     {
      "img": "https://gcr-socal.com/wp-content/uploads/2020/08/Webp.net-resizeimage-2-min-1024x767-1.jpg",
      "alt": "A commercial building with a newly replaced roof that combines several roofing types"
     }
    ]
   },
   {
    "heading": "Book a free consultation",
    "blocks": [
     {
      "p": "Whether your roof needs a quick fix or a complete replacement, the first step is a conversation. Call Golden City Remodeling at (650) 610-2484 to book a free consultation, estimate included. We’ll learn about your building, answer your questions and recommend a plan to protect your commercial property."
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
  "h1": "Make your space work for your staff.",
  "intro": [
   {
    "p": "A business can outgrow its building. Staff run out of room, daily operations slow down, or the space looks so dated that customers keep walking. A commercial remodel or expansion deals with those problems at the source."
   },
   {
    "p": "Golden City Remodeling is a general contractor, and we work directly with business owners and property owners to plan and build improvements that make a space work better. A thoughtfully designed building supports your reputation instead of holding it back."
   }
  ],
  "sections": [
   {
    "heading": "How a remodel helps your business",
    "blocks": [
     {
      "p": "Offices, restaurants, bars and hotels all depend on how a space feels to the people inside it. When customers don’t enjoy being there, they’re less likely to return, and revenue follows."
     },
     {
      "p": "A space that customers and employees like spending time in improves the experience for everyone. That goal guides every commercial remodeling project we take on."
     },
     {
      "p": "It may be time to remodel or expand if:"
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
    "heading": "Commercial projects we build",
    "blocks": [
     {
      "h3": "Restaurants and bars"
     },
     {
      "p": "Atmosphere brings guests back as much as the menu does. We can give your dining room or bar a consistent style that feels inviting to a wide range of people."
     },
     {
      "p": "Behind the scenes, a kitchen remodel with new appliances and a better layout can speed up cooking and make day-to-day operations smoother."
     },
     {
      "h3": "Offices"
     },
     {
      "p": "Office remodels and expansions are usually about the people who work there. A cramped or outdated office can drag down how efficiently employees work. The right colors, materials and layout help support focus, creativity and productivity."
     },
     {
      "h3": "Apartment complexes"
     },
     {
      "p": "Adding onto an existing building lets you create more units and house more tenants, and the added rent helps recover what you spend on the work. GCR has renovated and improved apartment buildings before, and we can help you plan an expansion of yours."
     },
     {
      "h3": "Hotels"
     },
     {
      "p": "Guests remember how a stay felt. A hotel remodel can bring in premium materials, upscale features and better designs that make each visit more comfortable than the one before."
     }
    ]
   },
   {
    "heading": "Request your free commercial remodeling estimate",
    "blocks": [
     {
      "p": "Thinking about remodeling or expanding your commercial property? Call Golden City Remodeling at (650) 610-2484 or request your estimate online."
     },
     {
      "p": "We’ll talk through your goals, look at the space and give you a free estimate for the project, so you can plan your next step with confidence."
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
