export type RewritePage = { title: string; description: string; h1: string; intro: string; sections: { title: string; body: string; table?: string[][]; items?: [string, string][] }[]; faq?: [string, string][]; links?: [string, string][]; service?: string; article?: boolean; noIndex?: boolean };

export const serviceCards: [string, string, string][] = [
  [
    "Modular kitchen",
    "U-shaped, L-shaped and straight kitchens in BWP plywood or WPC board, with Hettich or Häfele hardware.",
    "/services/modular-kitchen"
  ],
  [
    "Full home interior",
    "Kitchen, wardrobes, TV unit, beds, false ceiling and lighting for 2BHK and 3BHK apartments and houses.",
    "/services/home-interior"
  ],
  [
    "Wardrobes",
    "Sliding and hinged wardrobes, walk-in closets and lofts, made to the size of your room.",
    "/services/wardrobes"
  ],
  [
    "False ceiling",
    "Gypsum and PVC ceilings with cove and spot lighting, planned with your electrical layout.",
    "/services/false-ceiling"
  ],
  [
    "Office, shop and restaurant",
    "Workstations, cabins, reception areas, retail display and café interiors.",
    "/services/office-fit-out"
  ],
  [
    "Custom furniture",
    "Beds, TV units, dining sets, crockery units and storage, built to your measurements.",
    "/shop"
  ]
];

export const pages: Record<string, RewritePage> = {
  "/": {
    "title": "Interior Designer in Kathmandu | Modular Kitchen & Home Interiors | Grow More",
    "description": "Grow More Interior designs and builds modular kitchens, wardrobes, false ceilings and full home interiors in Kathmandu, Lalitpur and Bhaktapur. Free 3D design. Call 984-0801600.",
    "h1": "Interior design company in Kathmandu",
    "intro": "We design and build modular kitchens, wardrobes, false ceilings and complete home interiors, from the first 3D drawing to handover. One team, one point of contact, free 3D design.",
    "sections": [
      {
        "title": "What we do",
        "body": "Grow More Interior is an interior design and build company based at Uttar Dhoka, Durbar Marg, in Kathmandu. We plan the layout, show you a 3D design, make the furniture in our own workshop, and install everything on site. Most of our clients are families moving into a new apartment or finishing a house in the Kathmandu Valley. We also fit out offices, shops and restaurants. Because one team handles design, production and installation, you deal with one coordinator instead of separate carpenters, painters and electricians."
      },
      {
        "title": "Areas we serve",
        "body": "We work across the Kathmandu Valley: Kathmandu, Lalitpur and Bhaktapur. We also have a studio in Rupandehi and take projects in other parts of Nepal depending on the size of the job."
      }
    ],
    "faq": [
      [
        "How much does an interior project cost?",
        "How much will it cost? Every project is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      ],
      [
        "Is the 3D design really free?",
        "Yes. We prepare the 3D design for free so you can see the result and change it before you decide."
      ],
      [
        "How long does it take?",
        "A modular kitchen usually takes 20–25 days from final design to installation. A full 2BHK or 3BHK home takes about 3–4 months from design approval to handover."
      ],
      [
        "Do you do the civil, electrical and plumbing work too?",
        "Yes. We handle all interior and construction work for the project, including false ceilings, electrical and lighting, plumbing, painting and civil changes, so you don't need separate contractors."
      ],
      [
        "Which areas do you work in?",
        "Kathmandu, Lalitpur and Bhaktapur, plus projects outside the valley on request."
      ]
    ]
  },
  "/about": {
    "title": "About Grow More Interior | Interior Design & Build Team in Kathmandu",
    "description": "Meet the team behind Grow More Interior Pvt. Ltd.: interior work since 2012, 250+ projects, our own workshop and a 100+ person team in Kathmandu.",
    "h1": "About Grow More Interior",
    "intro": "Grow More Interior is a Kathmandu interior design and build company. Our team has worked on interiors since 2012, and we registered as Grow More Interior Pvt. Ltd. in 2022. Since then we have grown to more than 100 people, including designers, site supervisors, carpenters and workshop staff, and together we have completed more than 250 projects.",
    "sections": [
      {
        "title": "Our story",
        "body": "Atharva Raj Gupta, a civil engineer, founded Grow More Interior. Today we design the space, make the furniture in our own workshop, and manage every trade on site until handover. Most of our work is modular kitchens and complete homes in the Kathmandu Valley, along with offices, shops and restaurants."
      },
      {
        "title": "How we work",
        "body": "",
        "items": [
          [
            "Design",
            "Site measurement, space planning, 2D layouts and a free 3D design."
          ],
          [
            "Production",
            "Kitchens, wardrobes and furniture made in our own workshop with named board and hardware brands."
          ],
          [
            "Site work",
            "False ceiling, electrical and lighting, plumbing, painting and civil work, managed by our site supervisors."
          ],
          [
            "Handover and after-sales",
            "Care and maintenance guidance, warranty details, and support for any workmanship issue under the agreed terms."
          ]
        ]
      },
      {
        "title": "Materials we trust",
        "body": "We build with Century and Namaste BWP (boiling water proof) plywood, A-grade and B-grade commercial plywood, and Tera Wood WPC boards made in Nepal. Finishes come from Merino, Formica and Rock Star laminates, plus acrylic. Hinges, channels and fittings are from Hettich, Häfele, Stylo and Merino. See the full list on our materials page."
      },
      {
        "title": "Company details",
        "body": "Grow More Interior Pvt. Ltd.\nCompany Reg. No. 282344/078/079 · PAN/VAT 610199783\nUttar Dhoka, Durbar Marg, Kathmandu-2\n984-0801600 · info@growmoreinterior.com"
      }
    ],
    "links": [
      [
        "Materials we use",
        "/material-standards"
      ],
      [
        "Visit us",
        "/dealers"
      ]
    ]
  },
  "/products": {
    "title": "Interior Design Services in Kathmandu | Kitchens, Wardrobes, Ceilings | Grow More",
    "description": "Modular kitchens, wardrobes, false ceilings, full home interiors and office fit-outs in the Kathmandu Valley. Design, workshop production and installation by one team.",
    "h1": "Interior design and build services",
    "intro": "Grow More Interior handles every part of an interior project in the Kathmandu Valley: design, furniture production in our own workshop, and all site work through to handover. Choose one room or the whole house.",
    "sections": [
      {
        "title": "What's included in a full project",
        "body": "A complete project can include site measurement, 2D layouts, a free 3D design, material selection, modular kitchen and wardrobe production, false ceiling, electrical and lighting, plumbing, painting, civil changes, furniture, installation and final cleaning before handover. You choose what you need; the quote lists each item."
      }
    ],
    "faq": [
      [
        "Can you design just one room?",
        "Yes. Many clients start with the kitchen or the bedroom wardrobes and add other rooms later."
      ],
      [
        "Do you make the furniture yourselves?",
        "Yes. Kitchens, wardrobes, beds, TV units, dining and storage units are made in our own workshop and installed by our team."
      ],
      [
        "How much does it cost?",
        "How much will it cost? Every project is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      ],
      [
        "Which areas do you serve?",
        "Kathmandu, Lalitpur and Bhaktapur, plus other parts of Nepal on request."
      ]
    ]
  },
  "/services/modular-kitchen": {
    "title": "Modular Kitchen in Kathmandu, Nepal | Design, Make & Install | Grow More",
    "description": "Modular kitchens in Kathmandu made to measure in BWP plywood or WPC board, with Hettich and Häfele hardware. Free 3D design. Installed in 20–25 days. Call 984-0801600.",
    "h1": "Modular kitchen design in Kathmandu",
    "intro": "A modular kitchen is a kitchen built from factory-made cabinet units (base units, wall units and tall units) that are made to your measurements and fitted on site. Grow More Interior designs, builds and installs modular kitchens across Kathmandu, Lalitpur and Bhaktapur. We make the cabinets in our own workshop from BWP plywood or WPC board, finish them in laminate or acrylic, and fit Hettich or Häfele hardware. You see the kitchen in a free 3D design first, and installation usually takes 20–25 days.",
    "sections": [
      {
        "title": "Kitchen layouts we build",
        "body": "Not sure which fits? Send us a photo and the room size on WhatsApp and a designer will suggest a layout.",
        "table": [
          [
            "Layout",
            "Best for"
          ],
          [
            "U-shaped",
            "Our most requested layout. Three walls of storage and counter; suits most Kathmandu apartment kitchens of medium size."
          ],
          [
            "L-shaped",
            "Corner kitchens and open-plan flats; leaves room for a small dining table."
          ],
          [
            "Straight (single wall)",
            "Narrow kitchens and studio apartments."
          ],
          [
            "Parallel (galley)",
            "Long, narrow kitchens with a door at one end."
          ],
          [
            "Island",
            "Large houses with open kitchens."
          ]
        ]
      },
      {
        "title": "Materials: what your kitchen is made of",
        "body": "",
        "table": [
          [
            "Cabinet body (carcass)",
            "What it is",
            "Where we use it"
          ],
          [
            "BWP plywood (Century, Namaste)",
            "Boiling-water-proof plywood, the most water-resistant plywood grade",
            "Sink and cooking areas, damp walls, and any kitchen where you want the longest life"
          ],
          [
            "WPC board (Tera Wood, made in Nepal)",
            "Wood-plastic composite; does not swell or rot with water",
            "Sink base units and kitchens with moisture problems"
          ],
          [
            "A-grade commercial plywood",
            "Good-quality plywood for dry areas",
            "Wall units and dry storage"
          ],
          [
            "B-grade commercial plywood",
            "Economical plywood",
            "Budget kitchens and dry storage"
          ]
        ],
        "items": [
          [
            "Shutter (door) finishes",
            "Laminate (Merino, Formica, Rock Star): hard-wearing, easy to clean, the widest choice of colours and textures. Acrylic: a high-gloss, mirror-like finish; costs more than laminate. Decorative (deco) finishes: textured and patterned panels for a feature look."
          ],
          [
            "Hardware",
            "Hinges, drawer channels and baskets are from Hettich, Häfele, Stylo or Merino. Ask for soft-close hinges and drawers when you plan your kitchen."
          ],
          [
            "Countertop",
            "We install granite and quartz countertops. Quartz is non-porous and stain-resistant; granite is natural stone and handles heat well."
          ],
          [
            "Appliances",
            "We can supply a chimney, hob, sink and water filter, or design around the appliances you already have."
          ]
        ]
      },
      {
        "title": "Designed for Nepali kitchens",
        "body": "We plan every kitchen around how Nepali families actually cook: space for the LPG cylinder in a ventilated base unit, water filter near the sink with a plug point, masala and daily-use drawers, a pooja shelf or puja unit, chimney and good ventilation, and BWP plywood or WPC near the sink and on damp walls."
      },
      {
        "title": "How your kitchen is made: step by step",
        "body": "Call or WhatsApp with your measurements and photos.\nSite visit: we measure and check water, gas and electrical points.\nFree 3D design and itemised quote, VAT included.\nProduction in our workshop.\nInstallation of cabinets, countertop, hardware and appliances.\nHandover with care guidance and warranty details.\nTimeline: about 20–25 days from final design to installed kitchen, depending on size and finishes."
      },
      {
        "title": "Modular kitchen price in Nepal: what decides the cost",
        "body": "We don't have a fixed price list, because every kitchen is made to measure. The price depends on:\nSize and layout: a U-shaped kitchen uses more cabinets than a straight one.\nBoard: BWP plywood and WPC cost more than commercial plywood, and last longer in wet areas.\nFinish: acrylic costs more than laminate.\nTall units and corner fittings: pull-out corner baskets, larder units and tall appliance units add to the cost.\nCountertop: quartz costs more than granite.\nLighting: LED strip and profile lights under wall units.\nAppliances: whether we supply the chimney, hob, sink and filter.\nCall 984-0801600 or send your kitchen measurements, and we'll give you a free, itemised quote with VAT included."
      },
      {
        "title": "Warranty and after-sales",
        "body": "Your kitchen comes with a structural warranty of 10–15 years depending on the board you choose. Hardware is covered by the manufacturer's warranty. The exact terms are written into your project agreement. After handover, call us for any adjustment or workmanship issue."
      },
      {
        "title": "Common kitchen mistakes (and how to avoid them)",
        "body": "Choosing materials on price alone. A cheaper board near the sink can swell within a few years. Put BWP or WPC where there is water.\nNot planning storage and plug points. List your appliances and what you store before the design, so every item has a place and a socket.\nIgnoring the work triangle. Keep the sink, hob and fridge close together without blocking each other."
      }
    ],
    "service": "Modular kitchen",
    "links": [
      [
        "What decides the cost of a modular kitchen in Nepal",
        "/design-guides/modular-kitchen-cost-nepal"
      ]
    ],
    "faq": [
      [
        "What is the best material for kitchen cabinets: WPC, A-grade plywood or B-grade plywood?",
        "For the sink and cooking zones, use BWP plywood or WPC because they handle water best. A-grade plywood works well for wall units and dry storage. B-grade plywood is the economical choice for dry areas only."
      ],
      [
        "How much does a modular kitchen cost in Nepal?",
        "How much will it cost? Every project is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      ],
      [
        "Which countertop is best: granite, quartz or marble?",
        "Quartz resists stains and needs little care. Granite is natural, heat-resistant and usually costs less. Marble looks beautiful but stains and scratches easily, so we don't recommend it for busy cooking areas."
      ],
      [
        "Can the kitchen be customised to my needs?",
        "Yes. Every unit is made to your measurements, and we plan drawer sizes, shelves and tall units around what you store."
      ],
      [
        "How long does installation take?",
        "About 20–25 days from final design approval to the finished kitchen."
      ],
      [
        "Is the 3D design free?",
        "Yes. You see the kitchen in 3D and can change it before production starts."
      ],
      [
        "Is VAT included in your quote?",
        "Yes. Our quotes include VAT."
      ]
    ]
  },
  "/services/home-interior": {
    "title": "Home Interior Design in Kathmandu | 2BHK, 3BHK & Houses | Grow More",
    "description": "Complete home interiors in Kathmandu: kitchen, wardrobes, TV unit, beds, false ceiling and lighting by one team. Free 3D design, WhatsApp updates, 3–4 months to handover.",
    "h1": "Full home interior design in Kathmandu",
    "intro": "A full home interior covers every room in one coordinated project: the kitchen, wardrobes, living room, bedrooms, ceilings and lighting. Grow More Interior designs and builds complete interiors for 2BHK and 3BHK apartments and family houses in Kathmandu, Lalitpur and Bhaktapur. One team handles the design, furniture production and all site work, with a single coordinator as your contact. A full home usually takes 3–4 months from design approval to handover.",
    "sections": [
      {
        "title": "What a full home interior includes",
        "body": "Optional: painting, wallpaper, electrical rewiring, plumbing changes, civil changes (moving walls or doors), curtains and décor. Tell us what you need and we'll quote only that.",
        "table": [
          [
            "Room",
            "Usually included"
          ],
          [
            "Living room",
            "TV unit, wall panels, shoe and storage units, furniture"
          ],
          [
            "Bedrooms",
            "Wardrobes, beds, headboards, side tables, dressing units"
          ],
          [
            "Kitchen",
            "Modular kitchen cabinets, storage, countertop"
          ],
          [
            "Dining",
            "Dining table and crockery unit"
          ],
          [
            "Ceilings and lighting",
            "False ceiling, cove lights, spot lights, light planning"
          ],
          [
            "Bathrooms",
            "Vanity units and mirrors"
          ],
          [
            "Design",
            "2D layouts and free 3D designs for every room"
          ]
        ]
      },
      {
        "title": "Apartments and houses we design",
        "body": "",
        "items": [
          [
            "2BHK apartments",
            "Space-saving storage for smaller rooms: sliding wardrobes, wall-mounted TV units and compact dining."
          ],
          [
            "3BHK apartments",
            "A full fit-out for a family moving into a new flat, usually all rooms at once before move-in."
          ],
          [
            "Houses (2.5-storey and larger)",
            "Room-by-room interiors for new houses, including staircases, puja rooms and family living areas. Involve us before the plaster and electrical work, so wiring and ceilings match the design."
          ]
        ]
      },
      {
        "title": "How a full home project works",
        "body": "Consultation. Call or WhatsApp us with your floor plan and how you want to use each room.\nSite visit and measurement. We measure every room and check walls, windows, plumbing and electrical points.\nDesign. You get 2D layouts and a free 3D design for each room, then an itemised quote with VAT included.\nProduction and site work. Furniture is made in our workshop while our supervisors run the ceiling, electrical, painting and other site work.\nInstallation. Kitchens, wardrobes and furniture are installed and finished.\nHandover. We walk through every room with you and hand over care guidance and warranty details."
      },
      {
        "title": "You always know what’s happening",
        "body": "Every client has a dedicated project coordinator as their single point of contact. You get progress photos and videos on WhatsApp at every major stage, and we arrange site visits whenever you want to see the work."
      },
      {
        "title": "Cost of a full home interior",
        "body": "The cost depends on the number of rooms, how much furniture you need, the materials and finishes you choose, and how much site work (ceilings, electrical, painting) is involved. Call 984-0801600 or send your floor plan, and we'll prepare a free 3D design and an itemised quote with VAT included."
      },
      {
        "title": "Case study: 3BHK apartment, Kathmandu Valley",
        "body": "A family wanted a modern, functional home with much more storage. The 1,200 sq ft apartment had an inefficient layout, unused corners and poor lighting. We designed and built the modular kitchen, the living room TV unit, bedroom wardrobes, beds, custom furniture and false ceilings, using WPC and plywood with laminate finishes and LED lighting. The project took about 3–4 months from design approval to handover."
      }
    ],
    "service": "Full home interior",
    "links": [
      [
        "Read the full case study",
        "/projects/3bhk-apartment-kathmandu"
      ]
    ],
    "faq": [
      [
        "How long does a full home interior take?",
        "About 3–4 months from design approval to handover for a 2BHK or 3BHK apartment. Houses can take longer depending on the number of floors."
      ],
      [
        "Can I do one room now and the rest later?",
        "Yes. We design the whole home first so everything matches, then build in phases if you prefer."
      ],
      [
        "When should I contact an interior designer for a new house?",
        "Before the electrical, plumbing and plaster work starts. That way the wiring, plug points and ceiling height match the furniture and lighting design."
      ],
      [
        "Do you do civil, electrical and plumbing work?",
        "Yes. We manage all interior and construction work needed for the project."
      ],
      [
        "Who will I talk to during the project?",
        "One project coordinator from start to finish, with WhatsApp updates at every stage."
      ],
      [
        "What do I get at handover?",
        "The finished interior, care and maintenance guidance, and warranty information for the materials and hardware. We provide after-sales support for workmanship issues under the agreed terms."
      ]
    ]
  },
  "/services/wardrobes": {
    "title": "Wardrobe Design in Kathmandu | Sliding & Hinged Wardrobes | Grow More",
    "description": "Made-to-measure wardrobes in Kathmandu: sliding, hinged, walk-in and loft wardrobes in BWP plywood or WPC with Hettich and Häfele fittings. Free 3D design. Call 984-0801600.",
    "h1": "Wardrobe design in Kathmandu",
    "intro": "Grow More Interior designs and builds made-to-measure wardrobes for homes in Kathmandu, Lalitpur and Bhaktapur. We make each wardrobe in our own workshop to the exact size of your wall, from floor to ceiling if you want, and plan the inside around what you store: hanging space, shelves, drawers, a locker and a loft for suitcases. You see it in a free 3D design before we build it.",
    "sections": [
      {
        "title": "Types of wardrobes",
        "body": "",
        "items": [
          [
            "Sliding-door wardrobes",
            "Best for smaller bedrooms, because the doors don’t need space to open."
          ],
          [
            "Hinged wardrobes",
            "The full width opens at once; the most flexible inside layout."
          ],
          [
            "Walk-in closets",
            "A dressing room with open and closed storage, for larger master bedrooms."
          ],
          [
            "Loft units",
            "Storage above the wardrobe up to the ceiling for bags, bedding and seasonal clothes."
          ],
          [
            "Kids’ wardrobes",
            "Lower hanging rails and adjustable shelves that grow with the child."
          ]
        ]
      },
      {
        "title": "Inside your wardrobe",
        "body": "Long and short hanging rails · adjustable shelves · drawers · a lockable drawer · trouser and tie pull-outs · a mirror on the inside or outside of a door · sensor lights on request"
      },
      {
        "title": "Materials and finishes",
        "body": "Carcass in BWP plywood (Century, Namaste), commercial plywood or Tera Wood WPC. Finishes in Merino, Formica or Rock Star laminate, acrylic, or decorative panels. Hinges and channels from Hettich, Häfele, Stylo or Merino. For walls that get damp in the monsoon, we recommend BWP plywood or WPC for the back and base."
      },
      {
        "title": "Wardrobe price",
        "body": "How much will it cost? Every wardrobe is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      }
    ],
    "service": "Wardrobe",
    "faq": [
      [
        "Sliding or hinged: which is better?",
        "Sliding doors save space in small rooms; hinged doors give full access and usually cost less in hardware."
      ],
      [
        "Can you build a wardrobe on a damp wall?",
        "Yes. We use BWP plywood or WPC and leave a small air gap so moisture doesn’t damage the wardrobe."
      ]
    ]
  },
  "/services/false-ceiling": {
    "title": "False Ceiling Design in Kathmandu | Gypsum & PVC Ceilings | Grow More",
    "description": "Gypsum and PVC false ceiling design and installation in Kathmandu, with cove and spot lighting planned with your electrical layout. Free 3D design. Call 984-0801600.",
    "h1": "False ceiling design in Kathmandu",
    "intro": "A false ceiling is a second ceiling hung a few inches below the concrete slab. It hides wiring and beams, holds concealed lights, and can make a room look finished and well proportioned. Grow More Interior designs and installs gypsum and PVC false ceilings for living rooms, bedrooms, kitchens, offices and shops across the Kathmandu Valley. We plan the ceiling together with the lighting and electrical layout, so every light, fan and AC point is in the right place.",
    "sections": [
      {
        "title": "Types of false ceiling",
        "body": "",
        "table": [
          [
            "Type",
            "Good for",
            "Note"
          ],
          [
            "Gypsum board (Panda boards)",
            "Living rooms, bedrooms, offices",
            "Smooth, seamless finish; can be shaped into levels and coves"
          ],
          [
            "PVC panels",
            "Bathrooms, kitchens, balconies",
            "Water-resistant and easy to clean"
          ],
          [
            "Grid / tile ceiling",
            "Offices and shops",
            "Panels lift out for access to wiring and AC ducts"
          ],
          [
            "Wooden or panel accents",
            "Feature areas, TV walls, dining",
            "Adds warmth; usually combined with gypsum"
          ]
        ]
      },
      {
        "title": "Designs we make",
        "body": "Single and multi-level (stepped) ceilings · cove ceilings with hidden LED strips · peripheral (border) ceilings · ceilings with spot lights and pendant points · feature ceilings over the dining table or bed"
      },
      {
        "title": "Plan the ceiling with the lighting",
        "body": "Decide the ceiling before the electrical work. We mark every light, fan, AC and sensor point on the 3D design, so the electrician wires the right places and nothing needs to be redone."
      },
      {
        "title": "False ceiling price in Nepal",
        "body": "The price depends on the area in square feet, the type of board, how many levels and coves the design has, and the lights you choose. Call 984-0801600 or send your room sizes, and we'll give you a free quote with VAT included."
      }
    ],
    "service": "False ceiling",
    "faq": [
      [
        "Gypsum or PVC: which should I choose?",
        "Gypsum for dry rooms where you want a smooth, premium finish; PVC for bathrooms, kitchens and balconies where there’s moisture."
      ],
      [
        "Will a false ceiling make my room feel lower?",
        "A simple peripheral design takes only a few inches and keeps the centre at full height. We check your ceiling height before suggesting a design."
      ]
    ]
  },
  "/services/office-fit-out": {
    "title": "Office Interior Design in Kathmandu | Shops & Restaurants | Grow More",
    "description": "Office fit-outs, shop and restaurant interiors in Kathmandu: workstations, cabins, reception, display and lighting, designed and built by one team. Call 984-0801600.",
    "h1": "Office, shop and restaurant interiors in Kathmandu",
    "intro": "Grow More Interior designs and builds commercial interiors in the Kathmandu Valley: offices, retail shops, showrooms, cafés and restaurants. We plan the layout around how your staff and customers move, make the furniture and display units in our own workshop, and manage the ceiling, electrical, lighting and finishing work on site. We plan the schedule around your opening date and can work in phases if you need to keep the business running.",
    "sections": [
      {
        "title": "What we build",
        "body": "",
        "items": [
          [
            "Offices",
            "Workstations, manager cabins, meeting rooms, reception desks, storage, acoustic panels and lighting."
          ],
          [
            "Shops and showrooms",
            "Display units, counters, storage and lighting that show your products well."
          ],
          [
            "Restaurants and cafés",
            "Seating layouts, counters, bar units, feature walls and lighting, built for heavy daily use."
          ]
        ]
      },
      {
        "title": "How a commercial project works",
        "body": "Site visit and brief: team size, customer flow, brand and opening date.\nLayout and free 3D design.\nItemised quote with VAT included and a schedule.\nWorkshop production and site work in parallel.\nInstallation, snag check and handover."
      },
      {
        "title": "Cost",
        "body": "How much will it cost? Every project is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      }
    ],
    "service": "Office or shop",
    "faq": [
      [
        "Do you use our brand colours and materials?",
        "Yes. We design around your brand guidelines."
      ]
    ]
  },
  "/projects": {
    "title": "Interior Design Projects in Kathmandu | Kitchens & Homes | Grow More",
    "description": "Real Grow More Interior projects in the Kathmandu Valley: modular kitchens, full home interiors, wardrobes and offices, with scope, materials and timelines.",
    "h1": "Our projects",
    "intro": "These are projects our team has designed and built in Nepal. Each one lists the location, scope, materials and how long it took.",
    "sections": [],
    "links": [
      [
        "3BHK apartment in Kathmandu — Modular kitchen, wardrobes, TV unit, false ceiling",
        "/projects/3bhk-apartment-kathmandu"
      ]
    ]
  },
  "/projects/3bhk-apartment-kathmandu": {
    "title": "3BHK Apartment Interior in Kathmandu: Case Study | Grow More Interior",
    "description": "How Grow More Interior designed and built a 1,200 sq ft 3BHK apartment in the Kathmandu Valley: modular kitchen, wardrobes, false ceiling and lighting in 3–4 months.",
    "h1": "3BHK apartment interior in the Kathmandu Valley",
    "intro": "3BHK apartment, about 1,200 sq ft · Kathmandu Valley · About 3–4 months from design approval to handover.",
    "sections": [
      {
        "title": "Project facts",
        "body": "",
        "table": [
          [
            "Project",
            "Details"
          ],
          [
            "Location",
            "Kathmandu Valley"
          ],
          [
            "Property",
            "3BHK apartment, about 1,200 sq ft"
          ],
          [
            "Scope",
            "Modular kitchen, living room TV unit, bedroom wardrobes, beds, custom furniture, false ceiling and lighting"
          ],
          [
            "Materials",
            "WPC board and plywood with laminate finishes, premium hardware, decorative wall panels, LED lighting"
          ],
          [
            "Duration",
            "About 3–4 months from design approval to handover"
          ]
        ]
      },
      {
        "title": "What the client wanted",
        "body": "The family wanted a modern, comfortable home with an elegant finish and as much storage as possible. The apartment's layout wasted space: corners were unused, storage was limited, and the rooms were poorly lit."
      },
      {
        "title": "What we designed and built",
        "body": "We redesigned the storage room by room. The modular kitchen used WPC near the sink and plywood elsewhere, with laminate finishes. In the living room we built a TV unit with decorative wall panels. Each bedroom got a full-height wardrobe and a custom bed. False ceilings with LED lighting brought more light into every room, and all the furniture was made to fit the apartment's exact measurements."
      },
      {
        "title": "Challenges and how we solved them",
        "body": "The hardest parts were fitting more storage into the same floor area, coordinating materials from different suppliers, and keeping to the timeline. We solved them with detailed planning before production, regular site supervision by our team, and frequent WhatsApp updates to the client at every stage."
      }
    ],
    "article": true
  },
  "/gallery": {
    "title": "Interior Design Photos from Kathmandu Projects | Grow More Gallery",
    "description": "Photos of modular kitchens, wardrobes, living rooms, bedrooms, false ceilings and offices designed and built by Grow More Interior in the Kathmandu Valley.",
    "h1": "Interior design gallery",
    "intro": "Photos from projects our team has designed and built in Nepal.",
    "sections": [
      {
        "title": "Living room ideas",
        "body": "TV units, wall panels, storage and lighting from real Kathmandu homes."
      },
      {
        "title": "Kitchen and wardrobe ideas",
        "body": "Layouts, shutter finishes, corner storage and wardrobe interiors we’ve built."
      },
      {
        "title": "Office and shop ideas",
        "body": "Workstations, reception areas, display units and lighting from our commercial projects."
      }
    ]
  },
  "/shop": {
    "title": "Custom Furniture in Kathmandu | Beds, TV Units, Dining | Grow More Interior",
    "description": "Made-to-measure beds, TV units, dining sets, crockery units, sofas and storage from Grow More Interior's own workshop in Nepal. Ask for a free design and quote.",
    "h1": "Custom furniture, made to measure",
    "intro": "We make furniture in our own workshop to fit your room exactly: beds, side tables, TV units, dining tables, crockery units, study tables, shoe racks and storage. Choose the size, board, finish and hardware, and we'll show you a design before we build it.",
    "sections": [
      {
        "title": "How custom furniture works",
        "body": "Send a photo or idea and your room size.\nWe suggest a design, materials and finish, with a quote.\nWe make it in our workshop and deliver and install it."
      },
      {
        "title": "Cost",
        "body": "How much will it cost? Every project is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      }
    ]
  },
  "/design-guides": {
    "title": "Interior Design Guides for Nepal Homes | Kitchens, Ceilings, Materials | Grow More",
    "description": "Practical guides from Grow More Interior's team on modular kitchens, materials, false ceilings and planning a home interior in Nepal.",
    "h1": "Interior design guides for Nepal homes",
    "intro": "Practical advice from our designers and site team, based on the projects we build in the Kathmandu Valley.",
    "sections": [],
    "links": [
      [
        "What decides the cost of a modular kitchen in Nepal",
        "/design-guides/modular-kitchen-cost-nepal"
      ],
      [
        "Materials we use, and where",
        "/material-standards"
      ],
      [
        "Planning a full home interior",
        "/services/home-interior"
      ],
      [
        "Choosing a false ceiling",
        "/services/false-ceiling"
      ],
      [
        "Choosing a wardrobe",
        "/services/wardrobes"
      ]
    ],
    "faq": [
      [
        "How early should I involve an interior designer?",
        "Before any civil, electrical, plumbing or false-ceiling work begins, so the layout, lighting, storage and finishes can be planned together."
      ],
      [
        "What is the biggest mistake in space planning?",
        "Buying furniture before checking walking space, plug points, storage needs and natural light. The room may look good but be hard to use."
      ],
      [
        "How do I choose materials for a Nepal home?",
        "Think about moisture first. Use BWP plywood or WPC near water and on damp walls, commercial plywood in dry areas, and hardware from a known brand."
      ]
    ]
  },
  "/design-guides/modular-kitchen-cost-nepal": {
    "title": "Modular Kitchen Price in Nepal: What Decides the Cost (2026 Guide) | Grow More",
    "description": "What makes a modular kitchen in Nepal cost more or less: size, layout, plywood vs WPC, laminate vs acrylic, granite vs quartz, fittings and appliances. Free quote: 984-0801600.",
    "h1": "Modular kitchen price in Nepal: what decides the cost",
    "intro": "There is no single price for a modular kitchen in Nepal, because each one is made to measure. The cost depends on seven things: the size of the kitchen, the layout, the board used for the cabinets, the shutter finish, the hardware and fittings, the countertop, and whether appliances are included. This guide explains how each choice changes the price, so you can decide where to spend and where to save. For an exact figure, send your kitchen measurements to Grow More Interior on 984-0801600 for a free, itemised quote with VAT included.",
    "sections": [
      {
        "title": "1. Size of the kitchen",
        "body": "The more cabinet length you need, the more the kitchen costs. Kitchens are usually measured by the running length of base and wall units, or by area. A small straight kitchen needs far fewer units than a large U-shaped one."
      },
      {
        "title": "2. Layout",
        "body": "A straight kitchen is the most economical. L-shaped and U-shaped kitchens need corner units, and corners need special fittings (carousel or pull-out corner baskets) to be usable. U-shaped is the layout our clients choose most, because it gives the most storage and counter space."
      },
      {
        "title": "3. Cabinet board",
        "body": "Where to spend: always use BWP plywood or WPC under the sink. Water damage there is the most common reason kitchens fail early.",
        "table": [
          [
            "Board",
            "Water resistance",
            "Cost",
            "Best use"
          ],
          [
            "B-grade commercial plywood",
            "Low",
            "Lowest",
            "Dry storage on a tight budget"
          ],
          [
            "A-grade commercial plywood",
            "Moderate",
            "Medium",
            "Wall units, dry base units"
          ],
          [
            "BWP plywood (Century, Namaste)",
            "High",
            "Higher",
            "Sink and cooking zones, damp walls"
          ],
          [
            "WPC board (Tera Wood)",
            "Very high, does not swell",
            "Higher",
            "Sink base units, kitchens with moisture problems"
          ]
        ]
      },
      {
        "title": "4. Shutter finish",
        "body": "Laminate is hard-wearing, comes in hundreds of colours and costs the least. Acrylic gives a high- gloss, mirror-like look and costs more than laminate. Decorative and textured finishes sit in between, depending on the product."
      },
      {
        "title": "5. Hardware and fittings",
        "body": "Branded hinges and channels (Hettich, Häfele) cost more than local ones but last longer and close smoothly. Each pull-out basket, tall larder unit, corner solution or built-in dustbin adds to the cost. Choose the fittings you'll use every day first."
      },
      {
        "title": "6. Countertop",
        "body": "Granite is natural stone, heat-resistant and usually the more economical choice. Quartz costs more but is non-porous, so it resists stains from turmeric, oil and tea. Marble is not recommended for busy kitchens because it stains easily."
      },
      {
        "title": "7. Appliances and lighting",
        "body": "A chimney, hob, built-in oven, sink, water filter and under-cabinet LED lights can all be added to the kitchen package. Some clients buy appliances separately; we design around them either way."
      },
      {
        "title": "How to get an accurate price",
        "body": "Measure each kitchen wall, or send your floor plan.\nTake photos of the kitchen, including water and gas points.\nDecide your priorities: storage, finish, countertop.\nCall or WhatsApp 984-0801600. We’ll visit, prepare a free 3D design and send an itemised quote."
      }
    ],
    "article": true,
    "links": [
      [
        "Modular kitchen",
        "/services/modular-kitchen"
      ],
      [
        "Materials we use",
        "/material-standards"
      ],
      [
        "Projects",
        "/projects"
      ]
    ],
    "faq": [
      [
        "Why don’t you publish a price list?",
        "How much will it cost? Every project is made to measure, so the price depends on the size of the space, the layout, the board and finish you choose, and the hardware. Call 984-0801600 or send your measurements, and we'll give you a free, itemised quote with VAT included."
      ],
      [
        "Is VAT included in your quotes?",
        "Yes."
      ],
      [
        "Is the 3D design free?",
        "Yes."
      ],
      [
        "Where can I save money without hurting quality?",
        "Use commercial plywood for dry wall units, laminate instead of acrylic, and granite instead of quartz. Don’t save on the board under the sink or on hinges."
      ]
    ]
  },
  "/material-standards": {
    "title": "Materials We Use | Plywood, WPC, Laminates & Hardware Brands | Grow More Interior",
    "description": "The board, laminate, hardware and ceiling brands Grow More Interior uses in Nepal: Century and Namaste BWP plywood, Tera Wood WPC, Merino, Formica, Hettich and Häfele.",
    "h1": "Materials we use",
    "intro": "We tell you exactly what goes into your interior. These are the materials and brands we use, and where we use each one.",
    "sections": [
      {
        "title": "Materials and brands",
        "body": "",
        "table": [
          [
            "Category",
            "Brands and grades",
            "Where we use it"
          ],
          [
            "Plywood",
            "BWP (boiling water proof) plywood: Century, Namaste. A-grade and B-grade commercial plywood",
            "BWP for kitchens, bathrooms and damp walls; commercial plywood for dry furniture"
          ],
          [
            "WPC board",
            "Tera Wood (made in Nepal)",
            "Sink units, bathroom vanities, areas exposed to water"
          ],
          [
            "Laminates",
            "Merino, Formica, Rock Star",
            "Kitchen shutters, wardrobes, TV units, furniture"
          ],
          [
            "Other finishes",
            "Acrylic, decorative panels",
            "High-gloss shutters and feature walls"
          ],
          [
            "Hardware and fittings",
            "Hettich, Häfele, Stylo, Merino",
            "Hinges, drawer channels, baskets, handles"
          ],
          [
            "Adhesives",
            "Fevicol Marine, ESSRBOND",
            "Board and laminate bonding"
          ],
          [
            "False ceiling boards",
            "Panda",
            "Gypsum false ceilings"
          ],
          [
            "Countertops",
            "Granite, quartz",
            "Kitchens"
          ]
        ]
      },
      {
        "title": "Why it matters",
        "body": "Why BWP plywood or WPC near water? Ordinary plywood absorbs water and swells. BWP plywood is bonded to survive boiling water, and WPC doesn’t absorb water at all, so both last much longer under sinks and on damp walls.\nWhy branded hardware? Hinges and channels open and close thousands of times a year. Branded fittings stay aligned and keep closing smoothly.\nAsk to see samples and supplier documents for the materials in your quote at our Uttar Dhoka studio."
      }
    ]
  },
  "/certifications": {
    "title": "Company Registration & Quality | Grow More Interior Pvt. Ltd.",
    "description": "Grow More Interior Pvt. Ltd. is registered in Nepal (Reg. No. 282344/078/079, PAN/VAT 610199783). See our registration, materials and warranty approach.",
    "h1": "Company registration and quality",
    "intro": "Grow More Interior Pvt. Ltd.",
    "sections": [
      {
        "title": "Registered company",
        "body": "Legal name: Grow More Interior Pvt. Ltd.\nCompany registration: No. 282344/078/079, Office of the Company Registrar, Nepal (registered 2022)\nPAN/VAT: 610199783 (income tax and VAT registered)\nRegistered address: Ward 2, Uttar Dhoka, Kathmandu Metropolitan City"
      },
      {
        "title": "How we keep quality consistent",
        "body": "Named board and hardware brands in every quote.\nFurniture made in our own workshop.\nSite supervisors on every project.\nA written agreement covering scope, payment schedule, timeline and warranty.\nStructural warranty of 10–15 years depending on the materials.\nAny certificate, warranty or membership for your project is shared with its supporting document on request."
      }
    ],
    "links": [
      [
        "Materials we use",
        "/material-standards"
      ]
    ]
  },
  "/dealers": {
    "title": "Visit Our Interior Design Studio in Kathmandu | Grow More Interior",
    "description": "Visit Grow More Interior at Uttar Dhoka, Durbar Marg, Kathmandu to see materials and meet a designer. Studio in Rupandehi too. Call 984-0801600 before visiting.",
    "h1": "Visit our studio",
    "intro": "Call before visiting so a designer can meet you.",
    "sections": [
      {
        "title": "Kathmandu studio and office",
        "body": "Uttar Dhoka, Durbar Marg, Kathmandu-2\n10:00 AM – 6:00 PM\n984-0801600 · info@growmoreinterior.com"
      },
      {
        "title": "Rupandehi studio",
        "body": "Rupandehi (by appointment, call 984-0801600)"
      },
      {
        "title": "What you can do at the studio",
        "body": "See board, laminate, acrylic and hardware samples.\nMeet a designer and talk through your plan and budget.\nBook a site visit and measurement."
      }
    ]
  },
  "/contact": {
    "title": "Contact Grow More Interior | Interior Designers in Kathmandu | 984-0801600",
    "description": "Call or WhatsApp 984-0801600, email info@growmoreinterior.com, or visit us at Uttar Dhoka, Durbar Marg, Kathmandu. Free site visit and 3D design.",
    "h1": "Contact Grow More Interior",
    "intro": "Call or WhatsApp 984-0801600 to talk to our team, or send the form and we'll call you back. Free site visit and 3D design.",
    "sections": [],
    "faq": [
      [
        "What should I have ready?",
        "Your floor plan or room measurements, a few photos of the space, any inspiration pictures, your budget range and when you want to move in."
      ],
      [
        "Can you visit my site?",
        "Yes. Share your location and what you need, and we’ll arrange a measurement visit."
      ],
      [
        "Do you do offices and shops?",
        "Yes. We design and build offices, shops, showrooms, cafés and restaurants."
      ]
    ]
  },
  "/enquiry": {
    "title": "Get a Free Interior Design Quote | Grow More Interior Kathmandu",
    "description": "Send your space details for a free site visit, 3D design and itemised quote from Grow More Interior, Kathmandu. Or call 984-0801600.",
    "h1": "Get a free design and quote",
    "intro": "Tell us what you need and where. We'll call you back to arrange a site visit, then share a free 3D design and an itemised quote with VAT included.",
    "sections": []
  },
  "/careers": {
    "title": "Careers at Grow More Interior | Interior Design Jobs in Kathmandu",
    "description": "Join Grow More Interior's team of designers, site supervisors, carpenters and workshop staff in Nepal. See open roles and apply.",
    "h1": "Work with us",
    "intro": "Grow More Interior is a team of more than 100 designers, site supervisors, carpenters and workshop staff. We look for people who care about detail and finishing work on time.",
    "sections": [
      {
        "title": "How to apply",
        "body": "Send your CV and portfolio (for design roles) to info@growmoreinterior.com with the job title in the subject line."
      }
    ]
  },
  "/collection/modern-minimalist": {
    "title": "Modern Minimalist Interior Design in Kathmandu | Grow More",
    "description": "Clean lines, handle-less cabinets and hidden storage keep a minimalist home calm and easy to clean. It suits Kathmandu apartments well, because it makes smaller rooms feel larger.",
    "h1": "Modern minimalist interiors",
    "intro": "Clean lines, handle-less cabinets and hidden storage keep a minimalist home calm and easy to clean. It suits Kathmandu apartments well, because it makes smaller rooms feel larger.",
    "sections": [
      {
        "title": "Key features",
        "body": "flat, handle-less shutters\nneutral colours with one accent\nconcealed storage\ncove lighting instead of many fixtures"
      },
      {
        "title": "Materials we use for this style",
        "body": "matt laminates, acrylic shutters, gypsum ceilings with LED strips"
      }
    ],
    "noIndex": true
  },
  "/collection/neo-classical": {
    "title": "Neo-Classical Interior Design in Kathmandu | Grow More",
    "description": "Wall moulding, symmetry and rich finishes give a neo-classical home a formal, timeless look. It’s a popular choice for living and dining rooms in family houses.",
    "h1": "Neo-classical interiors",
    "intro": "Wall moulding, symmetry and rich finishes give a neo-classical home a formal, timeless look. It’s a popular choice for living and dining rooms in family houses.",
    "sections": [
      {
        "title": "Key features",
        "body": "wall and ceiling mouldings\nsymmetrical layouts\ntufted headboards and upholstered furniture\nchandeliers and wall lights"
      },
      {
        "title": "Materials we use for this style",
        "body": "PU or high-gloss finishes, decorative panels, layered gypsum ceilings"
      }
    ],
    "noIndex": true
  },
  "/collection/scandinavian-cozy": {
    "title": "Scandinavian Interior Design in Kathmandu | Grow More",
    "description": "Light wood, white walls and soft fabrics make a bright, relaxed home. Scandinavian design works well in rooms that get little natural light.",
    "h1": "Scandinavian interiors",
    "intro": "Light wood, white walls and soft fabrics make a bright, relaxed home. Scandinavian design works well in rooms that get little natural light.",
    "sections": [
      {
        "title": "Key features",
        "body": "light wood tones\nwhite and pale grey walls\nsimple furniture with rounded edges\nplenty of natural light"
      },
      {
        "title": "Materials we use for this style",
        "body": "wood-grain laminates, light-coloured shutters, simple flat ceilings"
      }
    ],
    "noIndex": true
  },
  "/collection/japandi-fusion": {
    "title": "Japandi Interior Design in Kathmandu | Grow More",
    "description": "Japandi mixes Japanese simplicity with Scandinavian warmth: low furniture, natural textures and earthy colours.",
    "h1": "Japandi interiors",
    "intro": "Japandi mixes Japanese simplicity with Scandinavian warmth: low furniture, natural textures and earthy colours.",
    "sections": [
      {
        "title": "Key features",
        "body": "low beds and seating\nnatural wood and fluted panels\nearthy, muted colours\nvery little decoration"
      },
      {
        "title": "Materials we use for this style",
        "body": "wood-grain and textured laminates, fluted panels, warm LED lighting"
      }
    ],
    "noIndex": true
  },
  "/collection/art-deco": {
    "title": "Art Deco Interior Design in Kathmandu | Grow More",
    "description": "Bold geometric patterns, gloss finishes and metallic details give art deco a glamorous look, best used in living rooms, bars and feature walls.",
    "h1": "Art deco interiors",
    "intro": "Bold geometric patterns, gloss finishes and metallic details give art deco a glamorous look, best used in living rooms, bars and feature walls.",
    "sections": [
      {
        "title": "Key features",
        "body": "geometric patterns\ngloss and metallic finishes\nstatement lighting\ncurved furniture"
      },
      {
        "title": "Materials we use for this style",
        "body": "acrylic and high-gloss shutters, metallic trims, decorative panels"
      }
    ],
    "noIndex": true
  },
  "/collection/industrial-loft": {
    "title": "Industrial Interior Design for Cafés & Homes in Kathmandu | Grow More",
    "description": "Exposed brick, metal and dark wood suit cafés, restaurants and studio apartments that want a raw, relaxed character.",
    "h1": "Industrial interiors",
    "intro": "Exposed brick, metal and dark wood suit cafés, restaurants and studio apartments that want a raw, relaxed character.",
    "sections": [
      {
        "title": "Key features",
        "body": "brick or concrete-look walls\nblack metal frames and shelves\nopen ceilings or exposed lights\ndark wood tones"
      },
      {
        "title": "Materials we use for this style",
        "body": "textured laminates, metal-framed units, pendant lighting"
      }
    ],
    "noIndex": true
  },
  "/collection/corporate-excellence": {
    "title": "Corporate Office Interior Design in Kathmandu | Grow More",
    "description": "A practical office layout with good workstations, quiet meeting rooms and clear branding helps staff work better and impresses visitors.",
    "h1": "Corporate office interiors",
    "intro": "A practical office layout with good workstations, quiet meeting rooms and clear branding helps staff work better and impresses visitors.",
    "sections": [
      {
        "title": "Key features",
        "body": "workstations and cabins\nmeeting rooms with acoustic panels\nreception with brand wall\ngood task lighting"
      },
      {
        "title": "Materials we use for this style",
        "body": "commercial-grade laminates, acoustic panels, grid ceilings"
      }
    ],
    "noIndex": true,
    "links": [
      [
        "Office, shop and restaurant interiors",
        "/services/office-fit-out"
      ]
    ]
  },
  "/collection/retail-luxe": {
    "title": "Retail Shop Interior Design in Kathmandu | Grow More",
    "description": "Shop interiors that guide customers through the store, show products at eye level and make the counter easy to find.",
    "h1": "Retail shop interiors",
    "intro": "Shop interiors that guide customers through the store, show products at eye level and make the counter easy to find.",
    "sections": [
      {
        "title": "Key features",
        "body": "display units and wall shelving\ncash counter\nfocused product lighting\nstorage behind display"
      },
      {
        "title": "Materials we use for this style",
        "body": "durable laminates, glass shelving, track and spot lights"
      }
    ],
    "noIndex": true,
    "links": [
      [
        "Office, shop and restaurant interiors",
        "/services/office-fit-out"
      ]
    ]
  }
};
