/**
 * Industrial belts, peripheral satellite towns and central Bangalore gap-fill
 * pages, batch 7 (24 pages). Same ground rules: no prices, timelines, project
 * counts, warranties or reviews; every related link points to a live route.
 */

import type { LocalInput } from "./build"

const NORTH = "A short drive from our Yelahanka office"
const CITY = "Design-and-build across Bangalore"

export const localInputs9: LocalInput[] = [
  // -------------------------------------------------------------------------
  // Hoskote & Bagalur (East/North industrial + residential growth hubs)
  // -------------------------------------------------------------------------
  {
    service: "office",
    place: "Hoskote",
    key: "hoskote",
    badge: CITY,
    image: "officeOpen",
    pitch: "office fit-outs in Hoskote industrial belt — admin blocks & cabins.",
    subtitle: "Corporate and factory admin-office interiors across Hoskote and Old Madras Road.",
    intro:
      "Hoskote sits at the gateway to Bangalore's eastern manufacturing and logistics belt along NH-75. ACIPL fits out factory admin offices, corporate floors, receptions and meeting rooms — covering partitions, workstations, ceilings, electrical and data cabling under one itemised BOQ.",
    context: {
      heading: "Coordinating cleanly inside industrial campuses",
      body: [
        "We work neatly inside active plant compounds, keeping dust isolated from production zones and handing over ready for staff move-in.",
      ],
    },
    faqs: [
      {
        question: "Do you supply workstations and conference furniture?",
        answer: "Yes — supplied directly inside the same contract and BOQ.",
      },
      {
        question: "Can you build the admin office inside an existing shed?",
        answer: "Yes — drywall/glass cabins, ceilings, AC and power layouts are planned together.",
      },
    ],
    related: [
      { label: "House Construction in Hoskote", href: "/house-construction-in-hoskote" },
      { label: "Industrial Building Construction in Bangalore", href: "/industrial-building-construction-in-bangalore" },
      { label: "Modular Kitchen in Hoskote", href: "/modular-kitchen-in-hoskote" },
    ],
  },
  {
    service: "kitchen",
    place: "Hoskote",
    key: "hoskote",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Hoskote — BWP ply, soft-close, itemised pricing.",
    subtitle: "Factory-made modular kitchens for Hoskote homes, villas and apartments.",
    intro:
      "Growing residential layouts and villas around Hoskote rely on durable, moisture-resistant kitchens built off site. ACIPL measures on site, produces cabinetry cleanly and delivers cabinet-by-cabinet itemised quotes.",
    context: {
      heading: "Built for generous independent-home kitchens",
      body: [
        "From U-shaped villa kitchens with tall pantries to compact L-shaped flat layouts, every hardware item and finish is specified upfront.",
      ],
    },
    faqs: [
      {
        question: "Do you handle dado tiling and countertops?",
        answer: "Yes — civil, plumbing, countertop and installation run under one team.",
      },
      {
        question: "Is BWP plywood used under sinks?",
        answer: "Yes — clearly listed in your quote.",
      },
    ],
    related: [
      { label: "Interior Designers in Hoskote", href: "/interior-designers-in-hoskote" },
      { label: "House Construction in Hoskote", href: "/house-construction-in-hoskote" },
      { label: "Modular Kitchen in Kadugodi", href: "/modular-kitchen-in-kadugodi" },
    ],
  },
  {
    service: "office",
    place: "Bagalur",
    key: "bagalur",
    badge: NORTH,
    image: "officeCabin",
    pitch: "office fit-outs in Bagalur & Aerospace Park — nearby Yelahanka team.",
    subtitle: "Corporate and tech-park office interiors across Bagalur and KIADB Aerospace Park.",
    intro:
      "Bagalur sits beside KIADB Aerospace Park and Hardware Park — right next to Devanahalli where ACIPL completed office interiors for Emudhra Limited. Our Yelahanka New Town base keeps site supervision, approvals and snag closure rapid.",
    context: {
      heading: "Turnkey commercial interiors under one contract",
      body: [
        "Workstations, glass cabins, acoustic meeting rooms, reception walls, electrical, data cabling and fire doors are detailed in one clear BOQ.",
      ],
    },
    faqs: [
      {
        question: "Do you have completed office work in the Aerospace Park belt?",
        answer: "Yes — ACIPL delivered office interiors for Emudhra Limited at Aerospace Park, Devanahalli.",
      },
      {
        question: "Can you execute both residential and commercial projects in Bagalur?",
        answer: "Yes — see our Bagalur house, interior and kitchen pages as well.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Devanahalli", href: "/office-interior-designers-in-devanahalli" },
      { label: "Office Interior Designers in Yelahanka", href: "/office-interior-designers-in-yelahanka" },
      { label: "House Construction in Bagalur", href: "/house-construction-in-bagalur" },
    ],
  },
  {
    service: "kitchen",
    place: "Bagalur",
    key: "bagalur",
    badge: NORTH,
    image: "kitchenParallel",
    pitch: "modular kitchens in Bagalur — factory-made, BWP ply, near Yelahanka.",
    subtitle: "Custom modular kitchens for Bagalur apartments, villas and independent homes.",
    intro:
      "New residential towers and villa communities across Bagalur and KIADB road benefit from our nearby Yelahanka New Town team — free site measurement, factory-built cabinetry and transparent per-cabinet pricing.",
    context: {
      heading: "Tailored storage around builder platforms",
      body: [
        "We coordinate appliance cut-outs, chimney ducts, tall units and matching utility counters cleanly before production.",
      ],
    },
    faqs: [
      {
        question: "Are laminate, acrylic and PU finishes available?",
        answer: "Yes — swatches are brought to your site visit.",
      },
      {
        question: "How far is Bagalur from your office?",
        answer: "Just a short drive east of Yelahanka New Town.",
      },
    ],
    related: [
      { label: "Interior Designers in Bagalur", href: "/interior-designers-in-bagalur" },
      { label: "Modular Kitchen in Jakkur", href: "/modular-kitchen-in-jakkur" },
      { label: "Modular Kitchen in Devanahalli", href: "/modular-kitchen-in-devanahalli" },
    ],
  },

  // -------------------------------------------------------------------------
  // Bidadi, Jigani & Anekal (industrial & satellite belts)
  // -------------------------------------------------------------------------
  {
    service: "construction",
    place: "Bidadi",
    key: "bidadi",
    badge: CITY,
    image: "industrialRender",
    pitch: "industrial, warehouse & house construction in Bidadi along Mysore Road.",
    subtitle: "PEB/RCC industrial buildings, warehouses and homes across the Bidadi belt.",
    intro:
      "Bidadi anchors one of South-West Bangalore's busiest industrial hubs along the Bengaluru–Mysuru Expressway. ACIPL executes industrial sheds, warehouses, admin blocks and residential houses/villas with engineering drawings, contract-named materials and stage-wise billing.",
    context: {
      heading: "Built for heavy floor loads and highway logistics",
      body: [
        "We verify soil bearing capacity, truck-turning aprons, drainage, stormwater pits and local industrial-area approvals before locking drawings.",
      ],
    },
    faqs: [
      {
        question: "Do you handle both industrial sheds and house construction in Bidadi?",
        answer: "Yes — both RCC/PEB industrial units and independent residential/farmhouse builds.",
      },
      {
        question: "Can you finish the admin office interiors too?",
        answer: "Yes — shell and office fit-out under one team.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Bidadi", href: "/office-interior-designers-in-bidadi" },
      { label: "House Construction in Ramanagara", href: "/house-construction-in-ramanagara" },
      { label: "Industrial Building Construction in Bangalore", href: "/industrial-building-construction-in-bangalore" },
    ],
  },
  {
    service: "office",
    place: "Bidadi",
    key: "bidadi",
    badge: CITY,
    image: "officeOpen",
    pitch: "factory admin office & corporate fit-outs in Bidadi Industrial Area.",
    subtitle: "Durable, modern office interiors for Bidadi manufacturing and corporate units.",
    intro:
      "Manufacturing plants and logistics centres in Bidadi need functional, sharp offices for leadership, engineering and client visits. ACIPL delivers turnkey admin fit-outs — cabins, conference rooms, workstations, receptions, ceilings and MEP — under one BOQ.",
    context: {
      heading: "Clean execution inside running plants",
      body: [
        "Materials are fabricated off site and installed cleanly within plant safety and shift rules.",
      ],
    },
    faqs: [
      {
        question: "Do you supply workstations and boardroom tables?",
        answer: "Yes — included transparently in the BOQ.",
      },
      {
        question: "Do you handle glass and gypsum partitions?",
        answer: "Yes — acoustic partitions keep offices quiet beside factory floors.",
      },
    ],
    related: [
      { label: "House Construction in Bidadi", href: "/house-construction-in-bidadi" },
      { label: "Factory Construction in Bangalore", href: "/factory-construction-in-bangalore" },
      { label: "Glass Partition Contractors in Bangalore", href: "/glass-partition-contractors-in-bangalore" },
    ],
  },
  {
    service: "construction",
    place: "Jigani",
    key: "jigani",
    badge: CITY,
    image: "industrialShed",
    pitch: "factory, warehouse & house construction in Jigani Industrial Area.",
    subtitle: "Industrial sheds, RCC units and residential builds across Jigani and South Bangalore.",
    intro:
      "Jigani Industrial Area hosts manufacturing, precision engineering, stone and logistics units alongside expanding residential layouts. ACIPL constructs PEB/RCC industrial buildings, warehouses, admin blocks and independent houses with clear contract specs.",
    context: {
      heading: "Engineering discipline from foundation to cladding",
      body: [
        "Heavy-duty floor slabs, proper drainage, transformer/utility yards and integrated office blocks keep long-term operations smooth.",
      ],
    },
    faqs: [
      {
        question: "Do you handle PEB warehouse sheds in Jigani?",
        answer: "Yes — foundations, steel framing, cladding, flooring and office fit-out under one contract.",
      },
      {
        question: "Do you cover Bommasandra and Attibele nearby?",
        answer: "Yes — all sit within our South industrial coverage.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Jigani", href: "/office-interior-designers-in-jigani" },
      { label: "House Construction in Bommasandra", href: "/house-construction-in-bommasandra" },
      { label: "Warehouse Construction in Bangalore", href: "/warehouse-construction-in-bangalore" },
    ],
  },
  {
    service: "office",
    place: "Jigani",
    key: "jigani",
    badge: CITY,
    image: "officeWorkspace",
    pitch: "office fit-outs in Jigani Industrial Area — admin blocks & showrooms.",
    subtitle: "Corporate and plant admin-office interiors across Jigani.",
    intro:
      "ACIPL designs and executes clean, acoustic admin offices, client lounges, conference rooms and workstations for factories and showrooms across Jigani Industrial Area.",
    context: {
      heading: "Single-point execution with itemised BOQs",
      body: [
        "Partitions, ceilings, electrical, data cabling, flooring and office furniture sit cleanly under one contract.",
      ],
    },
    faqs: [
      {
        question: "Can you insulate office rooms from factory noise?",
        answer: "Yes — acoustic drywall and double-glazed partitions help keep meetings quiet.",
      },
      {
        question: "Do you handle granite/tile showrooms in Jigani?",
        answer: "Yes — retail/showroom fit-outs are part of our commercial scope.",
      },
    ],
    related: [
      { label: "House Construction in Jigani", href: "/house-construction-in-jigani" },
      { label: "Retail Showroom Interior Design in Bangalore", href: "/retail-showroom-interior-design-in-bangalore" },
      { label: "Office Interior Designers in Bommasandra", href: "/office-interior-designers-in-bommasandra" },
    ],
  },
  {
    service: "construction",
    place: "Anekal",
    key: "anekal",
    badge: CITY,
    image: "villaRoof",
    pitch: "house & villa construction in Anekal — plots, duplexes & farmhouses.",
    subtitle: "Independent homes, gated villas and commercial builds across Anekal.",
    intro:
      "Anekal attracts plot owners seeking larger residential sites and calmer surroundings south of Electronic City. ACIPL manages architectural/structural drawings, local authority verification, stage-wise construction and optional interiors under one contract.",
    context: {
      heading: "Checking authority rules and site utilities early",
      body: [
        "Plots outside core city wards require checking local planning approvals, soil depth, borewell/sump sizing and road access upfront.",
      ],
    },
    faqs: [
      {
        question: "Do you build villas and farmhouses around Anekal?",
        answer: "Yes — full turnkey construction plus optional interior execution.",
      },
      {
        question: "Are materials specified by brand?",
        answer: "Yes — documented clearly in the contract.",
      },
    ],
    related: [
      { label: "Interior Designers in Anekal", href: "/interior-designers-in-anekal" },
      { label: "House Construction in Chandapura", href: "/house-construction-in-chandapura" },
      { label: "House Construction in Attibele", href: "/house-construction-in-attibele" },
    ],
  },
  {
    service: "interior",
    place: "Anekal",
    key: "anekal",
    badge: CITY,
    image: "livingTv",
    pitch: "home & villa interiors in Anekal — modular kitchens, wardrobes & 3D.",
    subtitle: "Turnkey interiors for Anekal homes, villas and new residential layouts.",
    intro:
      "ACIPL delivers factory-made kitchens, wardrobes, pooja rooms, ceilings and lighting across Anekal — transparent itemised quotes and one accountable supervisor.",
    context: {
      heading: "Consistent factory finish outside dense city centres",
      body: [
        "Off-site modular manufacturing keeps cabinetry crisp without depending on ad-hoc local carpentry.",
      ],
    },
    faqs: [
      {
        question: "Do you provide 3D views before production?",
        answer: "Yes — revised until approved.",
      },
      {
        question: "Do you handle full-home painting and electrical too?",
        answer: "Yes — part of our turnkey interior scope.",
      },
    ],
    related: [
      { label: "House Construction in Anekal", href: "/house-construction-in-anekal" },
      { label: "Interior Designers in Electronic City", href: "/interior-designers-in-electronic-city" },
      { label: "Interior Designers in Chandapura", href: "/interior-designers-in-chandapura" },
    ],
  },

  // -------------------------------------------------------------------------
  // Tumkur Road & Mysore Road corridors
  // -------------------------------------------------------------------------
  {
    service: "office",
    place: "Tumkur Road",
    key: "tumkur-road",
    badge: CITY,
    image: "officeLounge",
    pitch: "office fit-outs along Tumkur Road, Peenya & Yeshwanthpur corridor.",
    subtitle: "Corporate, showroom and industrial-office interiors along Tumkur Road (NH-48).",
    intro:
      "Tumkur Road connects Yeshwanthpur, Peenya, Nagasandra and Nelamangala — home to engineering firms, logistics hubs, showrooms and corporate offices. ACIPL delivers turnkey office and showroom fit-outs under one itemised BOQ.",
    context: {
      heading: "Built for both corporate floors and factory admin blocks",
      body: [
        "Workstations, glass cabins, reception walls, acoustic boardrooms, ceilings and electrical/data cabling stay tightly coordinated.",
      ],
    },
    faqs: [
      {
        question: "Do you cover showroom interiors on Tumkur Road?",
        answer: "Yes — retail/showroom displays, lighting, glazing and signage coordination.",
      },
      {
        question: "Do you handle industrial construction along NH-48 too?",
        answer: "Yes — see our Tumkur Road construction page.",
      },
    ],
    related: [
      { label: "House Construction in Tumkur Road", href: "/house-construction-in-tumkur-road" },
      { label: "Office Interior Designers in Peenya", href: "/office-interior-designers-in-peenya" },
      { label: "Office Interior Designers in Yeshwanthpur", href: "/office-interior-designers-in-yeshwanthpur" },
    ],
  },
  {
    service: "construction",
    place: "Tumkur Road",
    key: "tumkur-road",
    badge: CITY,
    image: "steelFrame",
    pitch: "industrial, commercial & house construction on Tumkur Road (NH-48).",
    subtitle: "PEB/RCC buildings, warehouses, showrooms and homes along Tumkur Road.",
    intro:
      "From warehouses and industrial sheds near Peenya and Nelamangala to commercial showrooms and houses near Nagasandra, ACIPL executes turnkey construction along Tumkur Road with engineering drawings and stage-wise billing.",
    context: {
      heading: "Highway-corridor construction done cleanly",
      body: [
        "Soil checks, clear spans, loading docks, drainage and attached office interiors sit inside one accountable contract.",
      ],
    },
    faqs: [
      {
        question: "Do you build warehouses and godowns along Tumkur Road?",
        answer: "Yes — PEB and RCC structures with heavy-duty flooring and office blocks.",
      },
      {
        question: "Are materials specified by brand?",
        answer: "Yes — written upfront inside the contract.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Tumkur Road", href: "/office-interior-designers-in-tumkur-road" },
      { label: "House Construction in Nelamangala", href: "/house-construction-in-nelamangala" },
      { label: "House Construction in Tumakuru", href: "/house-construction-in-tumakuru" },
    ],
  },
  {
    service: "construction",
    place: "Mysore Road",
    key: "mysore-road",
    badge: CITY,
    image: "houseTimber",
    pitch: "house, villa & commercial construction along Mysore Road & Kengeri.",
    subtitle: "Turnkey homes, commercial buildings and villas along the Mysore Road corridor.",
    intro:
      "From Rajarajeshwari Nagar and Kengeri out toward Bidadi, Mysore Road offers active residential layouts, main-road commercial plots and villa communities. ACIPL handles drawings, approvals support, stage-wise construction and optional interiors.",
    context: {
      heading: "One design-and-build contract from plot to keys",
      body: [
        "Clear material specs, structural checks and stage-based payments keep residential and commercial builds predictable.",
      ],
    },
    faqs: [
      {
        question: "Do you cover Kengeri, RR Nagar and Bidadi along Mysore Road?",
        answer: "Yes — all sit within our active construction belt.",
      },
      {
        question: "Can you execute interiors after handover?",
        answer: "Yes — seamlessly under one team.",
      },
    ],
    related: [
      { label: "House Construction in Kengeri", href: "/house-construction-in-kengeri" },
      { label: "House Construction in Bidadi", href: "/house-construction-in-bidadi" },
      { label: "Interior Designers in Mysore Road", href: "/interior-designers-in-mysore-road" },
    ],
  },
  {
    service: "interior",
    place: "Mysore Road",
    key: "mysore-road",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors along Mysore Road & Kengeri — 3D & modular kitchens.",
    subtitle: "Complete apartment and house interiors along Mysore Road and Kengeri.",
    intro:
      "New metro-corridor apartments and independent houses along Mysore Road rely on durable, clutter-free interiors. ACIPL handles 3D design, factory-built kitchens and wardrobes, ceilings, electrical and painting under one itemised quote.",
    context: {
      heading: "Consistent finishes across flats and independent homes",
      body: [
        "We tailor storage around real family habits and specify BWP plywood around wet zones.",
      ],
    },
    faqs: [
      {
        question: "Do you handle new apartment handovers near Kengeri metro?",
        answer: "Yes — share your floor plan to start early.",
      },
      {
        question: "Are quotes itemised?",
        answer: "Yes — room by room and cabinet by cabinet.",
      },
    ],
    related: [
      { label: "House Construction in Mysore Road", href: "/house-construction-in-mysore-road" },
      { label: "Interior Designers in Kengeri", href: "/interior-designers-in-kengeri" },
      { label: "Interior Designers in Rajarajeshwari Nagar", href: "/interior-designers-in-rajarajeshwari-nagar" },
    ],
  },

  // -------------------------------------------------------------------------
  // Doddaballapur & Nelamangala interior/office gaps
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Doddaballapur",
    key: "doddaballapur",
    badge: NORTH,
    image: "bedroom",
    pitch: "home & villa interiors in Doddaballapur — straight north of Yelahanka.",
    subtitle: "Complete home, villa and modular kitchen interiors in Doddaballapur.",
    intro:
      "Directly north of our Yelahanka New Town office via Doddaballapur Road, Doddaballapur is home to growing family houses, gated plots and industrial estates. ACIPL delivers 3D designs, factory-made modular units and itemised quotes with easy supervision.",
    context: {
      heading: "Factory precision delivered straight up from Yelahanka",
      body: [
        "Off-site fabrication keeps finishes crisp and avoids chasing fragmented trades on site.",
      ],
    },
    faqs: [
      {
        question: "How far is Doddaballapur from your office?",
        answer: "Straight north from our Yelahanka New Town office along Doddaballapur Road.",
      },
      {
        question: "Do you handle office interiors for Doddaballapur factories too?",
        answer: "Yes — see our Doddaballapur office fit-out page.",
      },
    ],
    related: [
      { label: "House Construction in Doddaballapur", href: "/house-construction-in-doddaballapur" },
      { label: "Office Interior Designers in Doddaballapur", href: "/office-interior-designers-in-doddaballapur" },
      { label: "Interior Designers in Yelahanka", href: "/interior-designers-in-yelahanka" },
    ],
  },
  {
    service: "office",
    place: "Doddaballapur",
    key: "doddaballapur",
    badge: NORTH,
    image: "officeOpen",
    pitch: "factory admin office & corporate fit-outs in Doddaballapur KIADB.",
    subtitle: "Commercial and industrial office interiors across Doddaballapur.",
    intro:
      "KIADB industrial units and commercial buildings around Doddaballapur need crisp, durable offices for management, engineering and visitors. From nearby Yelahanka, ACIPL handles turnkey office fit-outs under one itemised BOQ.",
    context: {
      heading: "Workstations, cabins, ceilings and services together",
      body: [
        "We coordinate cleanly inside active factory campuses without disturbing production.",
      ],
    },
    faqs: [
      {
        question: "Do you supply office workstations and meeting tables?",
        answer: "Yes — supplied within the same contract.",
      },
      {
        question: "Do you handle industrial construction in Doddaballapur too?",
        answer: "Yes — RCC and PEB structures are part of our scope.",
      },
    ],
    related: [
      { label: "House Construction in Doddaballapur", href: "/house-construction-in-doddaballapur" },
      { label: "Office Interior Designers in Yelahanka", href: "/office-interior-designers-in-yelahanka" },
      { label: "Industrial Building Construction in Bangalore", href: "/industrial-building-construction-in-bangalore" },
    ],
  },
  {
    service: "interior",
    place: "Nelamangala",
    key: "nelamangala",
    badge: CITY,
    image: "livingTv",
    pitch: "home & villa interiors in Nelamangala — kitchens, wardrobes & 3D.",
    subtitle: "Complete residential interiors across Nelamangala and the NH-48 corridor.",
    intro:
      "Families building independent houses and villas in Nelamangala rely on ACIPL for organised 3D design, factory-built modular kitchens and wardrobes, lighting, ceilings and painting under one itemised quote.",
    context: {
      heading: "Predictable quality on peripheral Bangalore sites",
      body: [
        "Pre-fabricated cabinets delivered in planned batches keep installation neat and consistent.",
      ],
    },
    faqs: [
      {
        question: "Do you handle full homes and standalone modular kitchens?",
        answer: "Yes — both scopes are welcome.",
      },
      {
        question: "Do you serve Tumakuru along NH-48 too?",
        answer: "Yes — see our Tumakuru interiors and construction pages.",
      },
    ],
    related: [
      { label: "House Construction in Nelamangala", href: "/house-construction-in-nelamangala" },
      { label: "Office Interior Designers in Nelamangala", href: "/office-interior-designers-in-nelamangala" },
      { label: "Interior Designers in Tumakuru", href: "/interior-designers-in-tumakuru" },
    ],
  },
  {
    service: "office",
    place: "Nelamangala",
    key: "nelamangala",
    badge: CITY,
    image: "officeCabin",
    pitch: "warehouse & factory admin office fit-outs in Nelamangala NH-48.",
    subtitle: "Turnkey logistics, warehouse and corporate office interiors in Nelamangala.",
    intro:
      "As a major logistics and warehousing hub on NH-48, Nelamangala hosts depots and plants needing sharp, practical admin offices, boardrooms and staff pantries. ACIPL executes complete fit-outs under one BOQ.",
    context: {
      heading: "Clean build inside operational warehouse parks",
      body: [
        "Acoustic drywall, glass cabins, durable flooring, electrical and data cabling keep offices quiet and organised.",
      ],
    },
    faqs: [
      {
        question: "Can you build mezzanine offices inside a warehouse?",
        answer: "Subject to structural load verification, yes — we coordinate steel framing, glazing and interiors together.",
      },
      {
        question: "Do you supply workstations?",
        answer: "Yes — included transparently in the BOQ.",
      },
    ],
    related: [
      { label: "House Construction in Nelamangala", href: "/house-construction-in-nelamangala" },
      { label: "Warehouse Construction in Bangalore", href: "/warehouse-construction-in-bangalore" },
      { label: "Office Interior Designers in Tumkur Road", href: "/office-interior-designers-in-tumkur-road" },
    ],
  },

  // -------------------------------------------------------------------------
  // Central Bangalore pockets: Cox Town, Shanti Nagar, Wilson Garden
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Cox Town",
    key: "cox-town",
    badge: CITY,
    image: "villaRoom",
    pitch: "home & apartment interiors in Cox Town near Frazer Town & Indiranagar.",
    subtitle: "Warm, thoughtful interiors for classic and modern homes in Cox Town.",
    intro:
      "Cox Town combines quiet heritage lanes with boutique modern apartments close to Frazer Town and Ulsoor. ACIPL delivers full-home interiors — modular kitchens, wardrobes, pooja rooms, ceilings and lighting — managed cleanly under one team.",
    context: {
      heading: "Refined finishes suited for bright older rooms",
      body: [
        "We balance timeless timber/matte tones with practical hidden storage and modern electrical layouts.",
      ],
    },
    faqs: [
      {
        question: "Do you handle renovations for older Cox Town homes too?",
        answer: "Yes — see our Cox Town renovation page.",
      },
      {
        question: "Is the site visit free?",
        answer: "Yes — no obligation.",
      },
    ],
    related: [
      { label: "Home Renovation in Cox Town", href: "/home-renovation-in-cox-town" },
      { label: "Interior Designers in Frazer Town", href: "/interior-designers-in-frazer-town" },
      { label: "Interior Designers in Ulsoor", href: "/interior-designers-in-ulsoor" },
    ],
  },
  {
    service: "renovation",
    place: "Cox Town",
    key: "cox-town",
    badge: CITY,
    image: "clubhouse",
    pitch: "home & bungalow renovation in Cox Town — baths, kitchens & seepage.",
    subtitle: "Careful upgrades for established houses and flats across Cox Town.",
    intro:
      "From waterproofing terraces and redoing aged bathrooms to modernising kitchens and electrical boards, ACIPL runs Cox Town renovations under one supervisor and itemised quote.",
    context: {
      heading: "Fixing hidden plumbing and dampness first",
      body: [
        "Root-cause repairs ensure fresh tiles and paint last cleanly.",
      ],
    },
    faqs: [
      {
        question: "Can we upgrade windows and doors during renovation?",
        answer: "Yes — uPVC and aluminium glazing comes directly from ACIPL's products division.",
      },
      {
        question: "Do you handle debris removal?",
        answer: "Yes — managed inside the schedule.",
      },
    ],
    related: [
      { label: "Interior Designers in Cox Town", href: "/interior-designers-in-cox-town" },
      { label: "Home Renovation in Frazer Town", href: "/home-renovation-in-frazer-town" },
      { label: "Home Renovation in Ulsoor", href: "/home-renovation-in-ulsoor" },
    ],
  },
  {
    service: "office",
    place: "Shanti Nagar",
    key: "shanti-nagar",
    badge: CITY,
    image: "officeCabin",
    pitch: "office fit-outs in Shanti Nagar near Langford & Richmond Road.",
    subtitle: "Commercial and corporate office interiors across Shanti Nagar and central Bangalore.",
    intro:
      "Shanti Nagar sits beside Richmond Road, Langford Town and MG Road, housing consultancies, corporate branches, showrooms and agencies. ACIPL executes complete office fit-outs — cabins, workstations, receptions, electrical and data cabling — under one BOQ.",
    context: {
      heading: "Efficient layouts for high-value central floor plates",
      body: [
        "Smart storage walls, acoustic glass cabins and clean ceilings make compact central suites feel generous.",
      ],
    },
    faqs: [
      {
        question: "Do you handle older commercial building upgrades?",
        answer: "Yes — we inspect electrical capacity, AC and fire provisions first.",
      },
      {
        question: "Do you supply office furniture too?",
        answer: "Yes — workstations, desks and storage sit in one itemised BOQ.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Richmond Town", href: "/office-interior-designers-in-richmond-town" },
      { label: "Office Interior Designers in MG Road", href: "/office-interior-designers-in-mg-road" },
      { label: "Interior Designers in Shanti Nagar", href: "/interior-designers-in-shanti-nagar" },
    ],
  },
  {
    service: "interior",
    place: "Shanti Nagar",
    key: "shanti-nagar",
    badge: CITY,
    image: "livingMarble",
    pitch: "home & apartment interiors in Shanti Nagar — turnkey 3D & kitchens.",
    subtitle: "Full-home interiors and remodels across Shanti Nagar and Langford Town.",
    intro:
      "ACIPL delivers complete residential interiors across Shanti Nagar — kitchens, wardrobes, TV walls, lighting, ceilings and painting — with transparent itemised quotes.",
    context: {
      heading: "Clean off-site joinery for central apartments",
      body: [
        "Factory-made units minimise site dust and keep work tidy inside tight central lanes.",
      ],
    },
    faqs: [
      {
        question: "Can you renovate and design interiors together?",
        answer: "Yes — one supervisor manages civil, plumbing, electrical and carpentry.",
      },
      {
        question: "Are 3D visuals provided?",
        answer: "Yes — before production begins.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Shanti Nagar", href: "/office-interior-designers-in-shanti-nagar" },
      { label: "Interior Designers in Wilson Garden", href: "/interior-designers-in-wilson-garden" },
      { label: "Interior Designers in Richmond Town", href: "/interior-designers-in-richmond-town" },
    ],
  },
  {
    service: "interior",
    place: "Wilson Garden",
    key: "wilson-garden",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Wilson Garden near Jayanagar & Lalbagh — turnkey.",
    subtitle: "Complete residential interiors across Wilson Garden and South-Central Bangalore.",
    intro:
      "Set right beside Lalbagh, Jayanagar and Shanti Nagar, Wilson Garden mixes classic independent houses with mid-rise apartments. ACIPL executes practical, lasting interiors — kitchens, wardrobes, pooja rooms, ceilings and lighting — under one itemised quote.",
    context: {
      heading: "Durable finishes for established family homes",
      body: [
        "We tailor storage and low-maintenance surfaces cleanly to everyday multi-generational living.",
      ],
    },
    faqs: [
      {
        question: "Do you handle renovations in Wilson Garden too?",
        answer: "Yes — see our Wilson Garden renovation page.",
      },
      {
        question: "Is the initial site visit free?",
        answer: "Yes — no obligation.",
      },
    ],
    related: [
      { label: "Home Renovation in Wilson Garden", href: "/home-renovation-in-wilson-garden" },
      { label: "Interior Designers in Jayanagar", href: "/interior-designers-in-jayanagar-bangalore" },
      { label: "Interior Designers in Shanti Nagar", href: "/interior-designers-in-shanti-nagar" },
    ],
  },
  {
    service: "renovation",
    place: "Wilson Garden",
    key: "wilson-garden",
    badge: CITY,
    image: "bathroom",
    pitch: "home renovation in Wilson Garden — baths, kitchens, wiring & seepage.",
    subtitle: "Thoughtful renovations for older Wilson Garden houses and apartments.",
    intro:
      "ACIPL handles complete home renovations in Wilson Garden — waterproofing, concealed plumbing, bathroom retiling, modular kitchens, rewiring and painting — coordinated under one supervisor.",
    context: {
      heading: "Respecting older structures and narrow lanes",
      body: [
        "Honest inspection upfront catches seepage and wiring issues before new finishes go in.",
      ],
    },
    faqs: [
      {
        question: "Can you remodel bathrooms and kitchen without redoing the whole house?",
        answer: "Yes — focused scopes are welcome.",
      },
      {
        question: "Do you handle debris carting?",
        answer: "Yes — planned cleanly inside the schedule.",
      },
    ],
    related: [
      { label: "Interior Designers in Wilson Garden", href: "/interior-designers-in-wilson-garden" },
      { label: "Home Renovation in Jayanagar", href: "/home-renovation-in-jayanagar" },
      { label: "Home Waterproofing Services in Bangalore", href: "/home-waterproofing-services-in-bangalore" },
    ],
  },
]
