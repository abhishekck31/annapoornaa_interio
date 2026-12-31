/**
 * North, East and Central Bangalore locality pages, batch 5 (48 pages).
 * Targets high-demand micro-localities and verified service gaps (including
 * Ulsoor — Asmara Apparels — and Devanahalli Aerospace Park — eMudhra).
 *
 * Ground rules: no prices, timelines, project counts, warranties or reviews.
 */

import type { LocalInput } from "./build"

const NORTH = "A short drive from our Yelahanka office"
const CITY = "Design-and-build across Bangalore"

export const localInputs7: LocalInput[] = [
  // -------------------------------------------------------------------------
  // Ulsoor (Asmara Apparels office project on record)
  // -------------------------------------------------------------------------
  {
    service: "office",
    place: "Ulsoor",
    key: "ulsoor",
    badge: "Completed office work in Ulsoor",
    image: "officeOpen",
    pitch: "office fit-outs in Ulsoor — we built the Asmara Apparels workspace here.",
    subtitle: "Office interiors in Ulsoor near MG Road and Indiranagar, backed by completed local work.",
    intro:
      "Ulsoor sits right beside MG Road, Indiranagar and Halasuru Lake, attracting boutique headquarters, studios and corporate offices that want central access. ACIPL delivered the office interior for Asmara Apparels in Ulsoor — complete workspace layout, lighting and finishes.",
    context: {
      heading: "Fit-outs built around tight central-Bangalore access",
      body: [
        "Commercial buildings around Ulsoor Lake, Cambridge Layout and Old Madras Road often carry limited loading windows and parking. We fabricate modular units off site so delivery runs cleanly and disruption stays low.",
        "We also coordinate electrical, AC, data cabling, glass cabins and reception branding under one project manager.",
      ],
    },
    faqs: [
      {
        question: "Have you completed an office project in Ulsoor?",
        answer: "Yes. ACIPL delivered the office interior for Asmara Apparels in Ulsoor, showcased in our featured projects.",
      },
      {
        question: "Do you handle glass cabins and workstations together?",
        answer: "Yes. Partitions, workstations, ceilings, electrical, data cabling and reception interiors come inside one itemised BOQ.",
      },
    ],
    related: [
      { label: "Office Interior Designers in MG Road", href: "/office-interior-designers-in-mg-road" },
      { label: "Office Interior Designers in Indiranagar", href: "/office-interior-designers-in-indiranagar" },
      { label: "Office Fit-Out Contractors in Bangalore", href: "/office-fit-out-contractors-in-bangalore" },
    ],
  },
  {
    service: "interior",
    place: "Ulsoor",
    key: "ulsoor",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors for Ulsoor apartments, bungalows and lake-side flats.",
    subtitle: "Complete interiors for apartments and heritage houses around Ulsoor and Cambridge Layout.",
    intro:
      "Ulsoor blends older independent houses near Halasuru Lake with boutique apartment buildings off Cambridge Road and Old Madras Road. Whether you are updating a family flat or finishing a newly bought residence, we plan storage, daylight and finishes carefully around the building's character.",
    context: {
      heading: "Designing for central apartments and older homes",
      body: [
        "Older Ulsoor flats often have generous room heights and masonry walls alongside aged electrical and plumbing stacks. We check service lines first and design ceilings, kitchens and wardrobes to suit.",
        "Delivery and working hours are planned cleanly with apartment associations and narrow lane access.",
      ],
    },
    faqs: [
      {
        question: "Can you renovate and design interiors for an older Ulsoor flat?",
        answer: "Yes. Civil repairs, rewiring, plumbing upgrades, kitchens, wardrobes and painting are handled together under one supervisor.",
      },
      {
        question: "Do you show 3D designs before fabrication?",
        answer: "Yes. Layouts and 3D views of main rooms are revised with you before production begins.",
      },
    ],
    related: [
      { label: "Interior Designers in Indiranagar", href: "/interior-designers-in-indiranagar-bangalore" },
      { label: "Home Renovation in Ulsoor", href: "/home-renovation-in-ulsoor" },
      { label: "Office Interior Designers in Ulsoor", href: "/office-interior-designers-in-ulsoor" },
    ],
  },
  {
    service: "renovation",
    place: "Ulsoor",
    key: "ulsoor",
    badge: CITY,
    image: "bathroom",
    pitch: "home and flat renovation in Ulsoor — kitchens, baths, wiring and flooring.",
    subtitle: "Thoughtful renovations that modernise older Ulsoor homes without losing warmth.",
    intro:
      "Many houses and apartments around Ulsoor, Murphy Town and Cambridge Layout have great locations and solid structures, but tired kitchens, damp bathrooms and outdated wiring. ACIPL handles full renovations under one contract so structural character stays intact while everyday living gets effortless.",
    context: {
      heading: "Checking hidden seepage and old wiring first",
      body: [
        "Before touching tiles or paint, we trace bathroom leaks, test concealed pipes and check electrical capacity for modern appliances and ACs.",
        "Work is sequenced neatly to respect neighbouring flats and association timings.",
      ],
    },
    faqs: [
      {
        question: "Can you update just the kitchen and bathrooms?",
        answer: "Yes. Focused kitchen and bathroom remodels are common in Ulsoor apartments alongside whole-home renovations.",
      },
      {
        question: "Do you remove debris daily?",
        answer: "Yes. Debris bagging and removal are planned inside the execution schedule.",
      },
    ],
    related: [
      { label: "Interior Designers in Ulsoor", href: "/interior-designers-in-ulsoor" },
      { label: "Home Renovation in Indiranagar", href: "/home-renovation-in-indiranagar" },
      { label: "Bathroom Renovation in Bangalore", href: "/bathroom-renovation-in-bangalore" },
    ],
  },

  // -------------------------------------------------------------------------
  // Devanahalli gaps (eMudhra Aerospace Park project on record)
  // -------------------------------------------------------------------------
  {
    service: "office",
    place: "Devanahalli",
    key: "devanahalli",
    badge: "Completed office work at Aerospace Park",
    image: "officeCabin",
    pitch: "office fit-outs in Devanahalli & Aerospace Park — eMudhra project on record.",
    subtitle: "Corporate and industrial office interiors across Devanahalli, KIADB and Aerospace Park.",
    intro:
      "Devanahalli and the KIADB Aerospace Park near Kempegowda International Airport host major corporate campuses, engineering offices and tech facilities. ACIPL delivered office interior work for Emudhra Limited at Aerospace Park, Devanahalli, giving us direct local execution experience right up NH-44 from our Yelahanka office.",
    context: {
      heading: "Close to the airport corridor for fast supervision",
      body: [
        "Our Yelahanka New Town office sits straight down Bellary Road from Devanahalli, making site walks, client reviews and snag closures quick and reliable.",
        "We handle bare-shell corporate fit-outs, workstations, glass cabins, reception lobbies, fire doors, ceilings, electrical and data cabling under one itemised BOQ.",
      ],
    },
    faqs: [
      {
        question: "Do you have completed office work in Devanahalli?",
        answer: "Yes. ACIPL executed office interiors for Emudhra Limited at Aerospace Park, Devanahalli, featured in our project portfolio.",
      },
      {
        question: "Can you fit out factory or warehouse admin offices too?",
        answer: "Yes. We handle both standalone corporate campuses and admin office blocks attached to industrial units.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Yelahanka", href: "/office-interior-designers-in-yelahanka" },
      { label: "House Construction in Devanahalli", href: "/house-construction-in-devanahalli" },
      { label: "Industrial Building Construction in Bangalore", href: "/industrial-building-construction-in-bangalore" },
    ],
  },
  {
    service: "kitchen",
    place: "Devanahalli",
    key: "devanahalli",
    badge: NORTH,
    image: "kitchenU",
    pitch: "modular kitchens for Devanahalli villas and new airport-road apartments.",
    subtitle: "BWP-plywood modular kitchens designed and installed for Devanahalli homes and villas.",
    intro:
      "New gated villa communities and apartment projects around Devanahalli and Sadahalli often hand over generous kitchen shells — ideal for U-shaped, parallel or island layouts. From our nearby Yelahanka New Town office, we measure on site, fabricate off site and install cleanly.",
    context: {
      heading: "Built for larger villa kitchens and weekend homes",
      body: [
        "Villa kitchens in Devanahalli frequently pair a main cooking kitchen with a dry pantry or breakfast counter. We plan appliance garages, tall storage and utility sinks cleanly before production.",
        "Moisture-resistant BWP plywood carcasses and sealed edge-banding protect cabinets through humid monsoons.",
      ],
    },
    faqs: [
      {
        question: "Do you install island kitchens in Devanahalli villas?",
        answer: "Yes. We plan power, plumbing and chimney positions early so island counters work effortlessly.",
      },
      {
        question: "How close is your team to Devanahalli?",
        answer: "Our office is in Yelahanka New Town, a direct drive south along Bellary Road (NH-44).",
      },
    ],
    related: [
      { label: "Interior Designers in Devanahalli", href: "/interior-designers-in-devanahalli" },
      { label: "House Construction in Devanahalli", href: "/house-construction-in-devanahalli" },
      { label: "Modular Kitchen in Yelahanka", href: "/modular-kitchen-in-yelahanka" },
    ],
  },
  {
    service: "renovation",
    place: "Devanahalli",
    key: "devanahalli",
    badge: NORTH,
    image: "villaRoof",
    pitch: "home and villa renovation in Devanahalli — waterproofing, kitchens and upgrades.",
    subtitle: "Updating independent houses, farmhouses and villas across Devanahalli and Sadahalli.",
    intro:
      "Older town houses and early villa communities around Devanahalli often need waterproofing repairs, modern kitchens, bathroom upgrades, electrical rewiring and facade refreshes. ACIPL brings civil, plumbing, electrical and interior teams together under one supervisor.",
    context: {
      heading: "Fixing dampness and updating utilities properly",
      body: [
        "Terrace seepage, borewell scaling inside old pipes and ageing electrical boards are the first items we check during a free Devanahalli site inspection.",
        "We also replace old doors, railings and windows through our in-house products range.",
      ],
    },
    faqs: [
      {
        question: "Can you renovate a weekend farmhouse near Devanahalli?",
        answer: "Yes. We handle waterproofing, exterior repainting, kitchen/bathroom upgrades and sit-out decking with regular photo updates.",
      },
      {
        question: "Do you handle interiors too after civil repairs?",
        answer: "Yes. One team takes the project straight through painting, ceilings, kitchens and wardrobes.",
      },
    ],
    related: [
      { label: "Home Renovation in Yelahanka", href: "/home-renovation-in-yelahanka" },
      { label: "Interior Designers in Devanahalli", href: "/interior-designers-in-devanahalli" },
      { label: "Home Waterproofing Services in Bangalore", href: "/home-waterproofing-services-in-bangalore" },
    ],
  },

  // -------------------------------------------------------------------------
  // Mahadevapura (major East IT + apartment hub)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Mahadevapura",
    key: "mahadevapura",
    badge: CITY,
    image: "livingTv",
    pitch: "full-home interiors for Mahadevapura apartments near Bagmane and ORR.",
    subtitle: "Turnkey 2BHK and 3BHK interiors for Mahadevapura's growing apartment communities.",
    intro:
      "Mahadevapura sits at the junction of Outer Ring Road, Old Madras Road and the Whitefield corridor, home to thousands of newly handed-over and resale apartments serving nearby IT parks. ACIPL delivers full-home interiors here — kitchens, wardrobes, TV units, ceilings, lighting and painting under one itemised quote.",
    context: {
      heading: "Smart storage for busy East Bangalore flats",
      body: [
        "Families moving into Mahadevapura apartments want clean, low-maintenance storage that maximises every wall without cluttering living rooms. We build floor-to-ceiling wardrobes, foyer shoe units, study corners and modular kitchens off site so society fit-out hours stay smooth.",
        "We handle association guidelines, lift protection and debris clearance neatly.",
      ],
    },
    faqs: [
      {
        question: "Can you plan interiors before apartment handover?",
        answer: "Yes. Send us your builder floor plan to start layouts, 3D views and quotes early, then verify exact measurements once you receive keys.",
      },
      {
        question: "Do you handle study/WFH desks inside bedrooms?",
        answer: "Yes. Compact work-from-home desks with concealed power and lighting are a staple in Mahadevapura flats.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Mahadevapura", href: "/modular-kitchen-in-mahadevapura" },
      { label: "Office Interior Designers in Mahadevapura", href: "/office-interior-designers-in-mahadevapura" },
      { label: "Interior Designers in Whitefield", href: "/interior-designers-in-whitefield-bangalore" },
    ],
  },
  {
    service: "kitchen",
    place: "Mahadevapura",
    key: "mahadevapura",
    badge: CITY,
    image: "kitchenParallel",
    pitch: "modular kitchens in Mahadevapura — BWP ply, soft-close hardware, itemised quote.",
    subtitle: "Practical modular kitchens built for Mahadevapura apartments and independent houses.",
    intro:
      "Most Mahadevapura apartment kitchens follow compact L-shaped or parallel footprints with a utility balcony attached. We measure exact plumbing, gas and chimney duct positions on site and design maximum usable drawer and loft storage without crowding the walkway.",
    context: {
      heading: "Factory precision for society-friendly installation",
      body: [
        "Carcasses and shutters are produced off site with machine edge-banding so noisy carpentry stays out of your apartment block. We also handle dado tiling, electrical points and appliance cut-outs.",
      ],
    },
    faqs: [
      {
        question: "Can you extend kitchen storage into the utility?",
        answer: "Yes. Matching waterproof utility cabinets and machine counters add valuable storage cleanly.",
      },
      {
        question: "Which shutter finish suits daily cooking?",
        answer: "Matte laminate handles everyday cooking and cleaning effortlessly; acrylic and PU are also available for sleek modern looks.",
      },
    ],
    related: [
      { label: "Interior Designers in Mahadevapura", href: "/interior-designers-in-mahadevapura" },
      { label: "Modular Kitchen in Marathahalli", href: "/modular-kitchen-in-marathahalli" },
      { label: "Modular Kitchen in Hoodi", href: "/modular-kitchen-in-hoodi" },
    ],
  },
  {
    service: "office",
    place: "Mahadevapura",
    key: "mahadevapura",
    badge: CITY,
    image: "officeWorkspace",
    pitch: "office fit-outs in Mahadevapura along ORR and tech-park commercial floors.",
    subtitle: "Corporate workspace design and execution across Mahadevapura and Outer Ring Road.",
    intro:
      "Mahadevapura's stretch of Outer Ring Road and the approach to Bagmane and ITPL houses tech teams, engineering centres and corporate offices. ACIPL executes bare-shell and refurbishment fit-outs — workstations, acoustic cabins, meeting rooms, pantries, electrical, data cabling and ceilings under one contract.",
    context: {
      heading: "Built inside corporate park fit-out norms",
      body: [
        "We prepare drawings for facility-team review, coordinate HVAC/fire/sprinkler tie-ins and execute noisy work inside permitted night or weekend windows.",
      ],
    },
    faqs: [
      {
        question: "Do you handle structured cabling and workstations?",
        answer: "Yes. Power boxes, LAN cabling, workstations, glass partitions and storage are all detailed in one itemised BOQ.",
      },
      {
        question: "Can you refurbish a leased office before move-in?",
        answer: "Yes. We assess existing ceilings, floors and lighting to reuse what is sound and upgrade what your team needs.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Outer Ring Road", href: "/office-interior-designers-in-outer-ring-road" },
      { label: "Office Interior Design in Whitefield", href: "/office-interior-design-in-whitefield" },
      { label: "Office Interior Designers in Marathahalli", href: "/office-interior-designers-in-marathahalli" },
    ],
  },
  {
    service: "renovation",
    place: "Mahadevapura",
    key: "mahadevapura",
    badge: CITY,
    image: "bathroom",
    pitch: "home and flat renovation in Mahadevapura — baths, kitchens, seepage and paint.",
    subtitle: "Upgrading resale apartments and independent houses across Mahadevapura.",
    intro:
      "Resale apartments and older houses in Mahadevapura often have sound layouts but dated kitchens, seepage-prone bathrooms and tired flooring. ACIPL handles full renovations — waterproofing, plumbing, electrical, tiling, ceilings, cabinetry and painting — under one supervisor.",
    context: {
      heading: "Minimising disruption inside gated communities",
      body: [
        "We follow apartment association timings, protect common lifts and corridors, and phase wet work carefully so leaks and dust stay contained.",
      ],
    },
    faqs: [
      {
        question: "Do you renovate bathrooms with full waterproofing?",
        answer: "Yes. We fix concealed plumbing and waterproof slabs properly before new tiles and glass partitions go in.",
      },
      {
        question: "Can you remodel a resale flat before we move in?",
        answer: "Yes. Doing civil, kitchen, bathroom and painting work before moving furniture keeps everything faster and cleaner.",
      },
    ],
    related: [
      { label: "Interior Designers in Mahadevapura", href: "/interior-designers-in-mahadevapura" },
      { label: "Home Renovation in Hoodi", href: "/home-renovation-in-hoodi" },
      { label: "Home Renovation in Brookefield", href: "/home-renovation-in-brookefield" },
    ],
  },

  // -------------------------------------------------------------------------
  // HRBR Layout (Kalyan Nagar / Kammanahalli belt — major Livspace market)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "HRBR Layout",
    key: "hrbr-layout",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in HRBR Layout for independent homes, duplexes and flats.",
    subtitle: "Custom residential interiors across HRBR Layout 1st, 2nd and 3rd Blocks.",
    intro:
      "HRBR Layout is one of North-East Bangalore's most sought-after residential pockets, mixing spacious BDA-era independent houses, newly rebuilt duplexes and low-rise apartments. ACIPL designs and executes full-home interiors across all blocks — tailored to family living and generous Indian kitchens.",
    context: {
      heading: "Thoughtful storage for both new builds and family homes",
      body: [
        "Independent homes in HRBR Layout often feature large living rooms, pooja rooms and multi-bedroom floors. We align TV walls, crockery units, wardrobes and false ceilings into one calm palette with itemised quotes.",
      ],
    },
    faqs: [
      {
        question: "Do you handle interiors for newly built 30x40 and 40x60 houses in HRBR?",
        answer: "Yes. We handle everything from kitchen and wardrobes to pooja units, lighting, ceilings and painting.",
      },
      {
        question: "Do you visit HRBR Layout for free site measurements?",
        answer: "Yes. We are a comfortable drive from our Yelahanka New Town office via ORR.",
      },
    ],
    related: [
      { label: "Modular Kitchen in HRBR Layout", href: "/modular-kitchen-in-hrbr-layout" },
      { label: "Home Renovation in HRBR Layout", href: "/home-renovation-in-hrbr-layout" },
      { label: "Interior Designers in Kalyan Nagar", href: "/interior-designers-in-kalyan-nagar" },
    ],
  },
  {
    service: "kitchen",
    place: "HRBR Layout",
    key: "hrbr-layout",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in HRBR Layout — L, U and parallel layouts, BWP plywood.",
    subtitle: "Custom modular kitchens engineered for HRBR Layout houses and apartments.",
    intro:
      "Kitchens in HRBR Layout range from generous U-shaped rooms in independent houses to smart L-shaped setups in builder floors. ACIPL measures on site, plans work triangles and appliance points carefully, builds cabinets off site and delivers clean installation.",
    context: {
      heading: "Designed around heavy daily cooking and utility access",
      body: [
        "Tall pantry pull-outs, corner carousels, chimney ducting and BWP-plywood sink units keep kitchens effortless to maintain through years of use.",
      ],
    },
    faqs: [
      {
        question: "Can you upgrade an older granite-platform kitchen in HRBR Layout?",
        answer: "Yes. We check whether the existing platform is level and sound, and either retrofit shutters/drawers or rebuild cleanly.",
      },
      {
        question: "Do you offer laminate, acrylic and PU finishes?",
        answer: "Yes — we bring physical swatches so you can compare finishes under your actual kitchen light.",
      },
    ],
    related: [
      { label: "Interior Designers in HRBR Layout", href: "/interior-designers-in-hrbr-layout" },
      { label: "Modular Kitchen in Kalyan Nagar", href: "/modular-kitchen-in-kalyan-nagar" },
      { label: "Modular Kitchen in Banaswadi", href: "/modular-kitchen-in-banaswadi" },
    ],
  },
  {
    service: "renovation",
    place: "HRBR Layout",
    key: "hrbr-layout",
    badge: CITY,
    image: "washroom",
    pitch: "home renovation in HRBR Layout — older house makeovers, baths and kitchens.",
    subtitle: "Modernising HRBR Layout houses and floors with waterproofing, wiring and fresh interiors.",
    intro:
      "Many well-built homes in HRBR Layout 1st–3rd Blocks are twenty or more years old and ready for modern kitchens, leak-free bathrooms, brighter lighting, updated flooring and fresh facade styling. ACIPL handles the full renovation under one supervisor.",
    context: {
      heading: "Fixing hidden plumbing and seepage before new finishes",
      body: [
        "We survey roofs, bathrooms, walls and electrical DB capacity first, so repairs address root causes before painting and carpentry start.",
      ],
    },
    faqs: [
      {
        question: "Can we stay on one floor while the other floor is renovated?",
        answer: "Often yes. We phase noisy and wet work floor by floor where feasible, keeping dust contained.",
      },
      {
        question: "Do you redo terraces and exterior elevations too?",
        answer: "Yes. Terrace waterproofing, cladding, railings and exterior repainting are included in our renovation scope.",
      },
    ],
    related: [
      { label: "Home Renovation in Kalyan Nagar", href: "/home-renovation-in-kalyan-nagar" },
      { label: "Interior Designers in HRBR Layout", href: "/interior-designers-in-hrbr-layout" },
      { label: "House Construction in HRBR Layout", href: "/house-construction-in-hrbr-layout" },
    ],
  },
  {
    service: "construction",
    place: "HRBR Layout",
    key: "hrbr-layout",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction & rebuilds in HRBR Layout for BDA 30x40 and 40x60 plots.",
    subtitle: "Turnkey rebuilds, duplexes and multi-floor homes across HRBR Layout.",
    intro:
      "With prime plot values in HRBR Layout, many owners choose to demolish ageing single-storey homes and build modern G+2 or G+3 duplex and rental residences. ACIPL manages demolition planning, architectural/structural design, approvals support, construction and interiors under one contract.",
    context: {
      heading: "Protecting neighbouring homes during rebuilds",
      body: [
        "Established residential lanes demand careful demolition, shoring where needed, material staging and clean site housekeeping so neighbours are minimally disturbed.",
      ],
    },
    faqs: [
      {
        question: "Do you handle old house demolition and rebuild in HRBR Layout?",
        answer: "Yes. We coordinate safe demolition, debris clearing, soil testing and full turnkey construction of the new house.",
      },
      {
        question: "Can you design a family duplex with rental floors?",
        answer: "Yes. Separate stairs, parking and independent meters are built smoothly into the layout.",
      },
    ],
    related: [
      { label: "Old House Demolition and Rebuild in Bangalore", href: "/old-house-demolition-and-rebuild-in-bangalore" },
      { label: "House Construction in Kalyan Nagar", href: "/house-construction-in-kalyan-nagar" },
      { label: "40x60 House Construction in Bangalore", href: "/40x60-house-construction-in-bangalore" },
    ],
  },

  // -------------------------------------------------------------------------
  // Nagavara (Manyata / ORR / Hebbal belt — short drive from Yelahanka)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Nagavara",
    key: "nagavara",
    badge: NORTH,
    image: "bedroom",
    pitch: "home interiors in Nagavara near Manyata Tech Park and ORR — 3D & turnkey.",
    subtitle: "Complete apartment and house interiors across Nagavara, close to our Yelahanka office.",
    intro:
      "Nagavara sits right along Outer Ring Road beside Manyata Tech Park, Hebbal and Thanisandra — minutes south of our Yelahanka New Town office. From high-rise apartments to independent houses near the lake belt, ACIPL delivers full-home interiors with itemised quotes and one site supervisor.",
    context: {
      heading: "Fast North Bangalore supervision",
      body: [
        "Being nearby lets our team visit for measurements, swatch reviews, plumbing checks and snag closures without long cross-city delays.",
      ],
    },
    faqs: [
      {
        question: "How far is Nagavara from ACIPL's office?",
        answer: "Nagavara is a short drive down Bellary Road / ORR from our Yelahanka New Town office.",
      },
      {
        question: "Do you handle complete 2BHK and 3BHK flat packages?",
        answer: "Yes. Kitchen, wardrobes, TV unit, foyer, false ceiling, electrical and painting are quoted item by item.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Nagavara", href: "/modular-kitchen-in-nagavara" },
      { label: "Office Interior Designers in Nagavara", href: "/office-interior-designers-in-nagavara" },
      { label: "Home Interior Design in Hebbal", href: "/home-interior-design-in-hebbal" },
    ],
  },
  {
    service: "kitchen",
    place: "Nagavara",
    key: "nagavara",
    badge: NORTH,
    image: "kitchenU",
    pitch: "modular kitchens in Nagavara — factory-made, BWP plywood, nearby Yelahanka team.",
    subtitle: "Custom modular kitchens installed smoothly across Nagavara apartments and homes.",
    intro:
      "Apartments near Nagavara and Manyata Tech Park often need crisp vertical storage and moisture-proof sink units inside compact layouts. ACIPL measures on site, produces cabinetry off site and installs with minimal disruption.",
    context: {
      heading: "Smart storage tailored around builder platforms",
      body: [
        "We work around fixed chimney ducts and plumbing points cleanly, adding tall pantry units, lofts and utility integration where space allows.",
      ],
    },
    faqs: [
      {
        question: "Do you match chimney, hob and dishwasher cut-outs?",
        answer: "Yes. Exact appliance models are noted before fabrication so cut-outs and electrical points align cleanly.",
      },
      {
        question: "Is plywood used under sinks?",
        answer: "Yes — boiling-water-resistant (BWP) plywood is specified in wet zones.",
      },
    ],
    related: [
      { label: "Interior Designers in Nagavara", href: "/interior-designers-in-nagavara" },
      { label: "Modular Kitchen in Hebbal", href: "/modular-kitchen-in-hebbal" },
      { label: "Modular Kitchen in Thanisandra", href: "/modular-kitchen-in-thanisandra" },
    ],
  },
  {
    service: "office",
    place: "Nagavara",
    key: "nagavara",
    badge: NORTH,
    image: "officeLounge",
    pitch: "office fit-outs in Nagavara near Manyata Tech Park & ORR commercial hubs.",
    subtitle: "Turnkey corporate and startup offices across Nagavara and the Manyata belt.",
    intro:
      "Commercial buildings surrounding Nagavara and Manyata Tech Park host IT firms, consultancies and fast-growing teams. Right down the road from our Yelahanka base — where we completed Surbana Jurong's workspace — ACIPL delivers complete office fit-outs from space plan and BOQ through execution.",
    context: {
      heading: "Design, partitions, services and furniture under one contract",
      body: [
        "We handle glass cabins, workstations, meeting rooms, electrical, data cabling, ceiling works and building-management approvals cleanly.",
      ],
    },
    faqs: [
      {
        question: "Can you fit out offices near Manyata Tech Park?",
        answer: "Yes — Nagavara and the Manyata belt are right along our active North Bangalore corridor.",
      },
      {
        question: "Do you provide workstations and conference furniture?",
        answer: "Yes. Workstations, storage and meeting furniture can be supplied directly inside the same BOQ.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Manyata Tech Park", href: "/office-interior-designers-in-manyata-tech-park" },
      { label: "Office Interior Designers in Hebbal", href: "/office-interior-designers-in-hebbal" },
      { label: "Office Interior Designers in Yelahanka", href: "/office-interior-designers-in-yelahanka" },
    ],
  },
  {
    service: "renovation",
    place: "Nagavara",
    key: "nagavara",
    badge: NORTH,
    image: "bathroom",
    pitch: "home renovation in Nagavara — kitchens, bathrooms, waterproofing and painting.",
    subtitle: "Full home and flat renovations near Nagavara, Hebbal and Thanisandra.",
    intro:
      "From older independent homes around Nagavara village to resale apartments along ORR, ACIPL handles complete renovations — seepage repairs, bathroom remodelling, kitchen replacement, electrical updates, flooring and fresh painting — under one supervisor.",
    context: {
      heading: "Honest site inspection before quoting",
      body: [
        "We trace leaks, check wall plaster and test wiring capacity during our free visit so every essential repair sits inside the written quote.",
      ],
    },
    faqs: [
      {
        question: "Can we phase renovation room by room?",
        answer: "Yes. When families stay at home we carefully sequence work and clean up daily.",
      },
      {
        question: "Do you handle apartment association approvals?",
        answer: "We prepare scope summaries and work strictly within society noise and timing rules.",
      },
    ],
    related: [
      { label: "Home Renovation in Hebbal", href: "/home-renovation-in-hebbal" },
      { label: "Home Renovation in Thanisandra", href: "/home-renovation-in-thanisandra" },
      { label: "Interior Designers in Nagavara", href: "/interior-designers-in-nagavara" },
    ],
  },

  // -------------------------------------------------------------------------
  // RMV 2nd Stage (Dollars Colony / Sanjay Nagar — North-Central premium belt)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "RMV 2nd Stage",
    key: "rmv-2nd-stage",
    badge: NORTH,
    image: "villaRoom",
    pitch: "villa & home interiors in RMV 2nd Stage and Dollars Colony — bespoke 3D.",
    subtitle: "Refined home and villa interiors in RMV 2nd Stage, minutes from Hebbal and Yelahanka.",
    intro:
      "RMV 2nd Stage (including Dollars Colony and nearby Ashwath Nagar) is known for spacious independent homes, luxury duplexes and calm tree-lined streets. ACIPL designs bespoke interiors tailored to those generous proportions — combining kitchens, walk-in wardrobes, pooja rooms, lounges, ceilings and lighting under one accountable team.",
    context: {
      heading: "Crafted detailing for premium independent homes",
      body: [
        "Warm veneer/fluted panelling, stone counters, crisp shadow-gap ceilings and concealed lighting elevate spacious RMV homes without visual clutter.",
      ],
    },
    faqs: [
      {
        question: "Do you execute bespoke PU, acrylic and veneer finishes?",
        answer: "Yes. Material samples are reviewed together under your home's natural light before production starts.",
      },
      {
        question: "How close is RMV 2nd Stage to your office?",
        answer: "It is a short drive south of our Yelahanka New Town office via Hebbal.",
      },
    ],
    related: [
      { label: "Interior Designers in Sahakar Nagar", href: "/interior-designers-in-sahakar-nagar" },
      { label: "Interior Designers in Sadashivanagar", href: "/interior-designers-in-sadashivanagar" },
      { label: "House Construction in RMV 2nd Stage", href: "/house-construction-in-rmv-2nd-stage" },
    ],
  },
  {
    service: "construction",
    place: "RMV 2nd Stage",
    key: "rmv-2nd-stage",
    badge: NORTH,
    image: "villaGarden",
    pitch: "luxury house & villa construction in RMV 2nd Stage & Dollars Colony.",
    subtitle: "Custom residences and rebuilds in RMV 2nd Stage with disciplined site supervision.",
    intro:
      "Building or rebuilding a residence on a prized plot in RMV 2nd Stage calls for strong architectural proportion, structural care and transparent contract specifications. ACIPL manages design, drawings, approvals support, construction and integrated interiors under one team.",
    context: {
      heading: "Built cleanly inside quiet residential lanes",
      body: [
        "We pay close attention to setback planning, parking comfort, neighbour boundary protection, material stacking and tidy site housekeeping throughout the build.",
      ],
    },
    faqs: [
      {
        question: "Do you handle old house demolition and rebuilds here?",
        answer: "Yes. We manage safe demolition, soil testing, drawings and full turnkey reconstruction.",
      },
      {
        question: "Can you integrate a home lift and VRV AC provisions?",
        answer: "Yes. Lift shafts, concealed AC sleeves and automation conduits are planned during structural design.",
      },
    ],
    related: [
      { label: "Luxury House Construction in Bangalore", href: "/luxury-house-construction-in-bangalore" },
      { label: "Interior Designers in RMV 2nd Stage", href: "/interior-designers-in-rmv-2nd-stage" },
      { label: "Home Renovation in RMV 2nd Stage", href: "/home-renovation-in-rmv-2nd-stage" },
    ],
  },
  {
    service: "renovation",
    place: "RMV 2nd Stage",
    key: "rmv-2nd-stage",
    badge: NORTH,
    image: "stoneWall",
    pitch: "villa & house renovation in RMV 2nd Stage — kitchens, baths, facades & wiring.",
    subtitle: "Thoughtful makeovers for established RMV 2nd Stage and Dollars Colony residences.",
    intro:
      "Many well-located homes in RMV 2nd Stage have strong masonry bones worth keeping, needing modern bathrooms, kitchens, flooring, lighting, glazing and exterior facade refreshes. ACIPL delivers full renovations under one supervisor and itemised quote.",
    context: {
      heading: "Preserving structure while modernising every system",
      body: [
        "We inspect terrace waterproofing, concealed plumbing stacks, old electrical wiring and cracks first, resolving root causes before new finishes go in.",
      ],
    },
    faqs: [
      {
        question: "Do you replace old wooden windows with uPVC or aluminium?",
        answer: "Yes. Glazing and railing upgrades come directly from ACIPL's own products division.",
      },
      {
        question: "Can you modernise the exterior facade too?",
        answer: "Yes. Cladding, louvres, exterior lighting and fresh coatings are shown in 3D before work begins.",
      },
    ],
    related: [
      { label: "Interior Designers in RMV 2nd Stage", href: "/interior-designers-in-rmv-2nd-stage" },
      { label: "Home Renovation in Sadashivanagar", href: "/home-renovation-in-sadashivanagar" },
      { label: "Home Renovation in Sahakar Nagar", href: "/home-renovation-in-sahakar-nagar" },
    ],
  },

  // -------------------------------------------------------------------------
  // Sanjay Nagar (North-Central established residential)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Sanjay Nagar",
    key: "sanjay-nagar",
    badge: NORTH,
    image: "livingTv",
    pitch: "home interiors in Sanjay Nagar — modular kitchens, wardrobes and full homes.",
    subtitle: "Practical, lasting home interiors across Sanjay Nagar, minutes from Hebbal.",
    intro:
      "Sanjay Nagar is a lively, established North Bangalore neighbourhood filled with independent houses, multi-floor family buildings and mid-rise apartments. Just down Bellary Road from our Yelahanka office, ACIPL handles complete interiors with clear itemised quotes.",
    context: {
      heading: "Tailored for multi-generational family homes",
      body: [
        "We design durable kitchens, generous pooja rooms, floor-to-ceiling wardrobes and senior-friendly bathrooms suited for long-term family living.",
      ],
    },
    faqs: [
      {
        question: "Do you work on single floors as well as whole houses?",
        answer: "Yes. Both single-floor flats and multi-storey family homes are covered.",
      },
      {
        question: "Is the site visit free in Sanjay Nagar?",
        answer: "Yes — measurements and initial consultation are free with no obligation.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Sanjay Nagar", href: "/modular-kitchen-in-sanjay-nagar" },
      { label: "Home Renovation in Sanjay Nagar", href: "/home-renovation-in-sanjay-nagar" },
      { label: "Interior Designers in RT Nagar", href: "/interior-designers-in-rt-nagar" },
    ],
  },
  {
    service: "kitchen",
    place: "Sanjay Nagar",
    key: "sanjay-nagar",
    badge: NORTH,
    image: "kitchenParallel",
    pitch: "modular kitchens in Sanjay Nagar — BWP plywood, smart storage, factory-made.",
    subtitle: "Easy-care modular kitchens designed for Sanjay Nagar homes and apartments.",
    intro:
      "Replacing a dated kitchen or setting up a new floor in Sanjay Nagar goes smoothly with factory-built cabinets, moisture-resistant BWP plywood under sinks and soft-close hardware specified clearly in your quote.",
    context: {
      heading: "Built for everyday Indian cooking",
      body: [
        "We plan spice pull-outs, tall pantries, deep utensil drawers and proper chimney ducting around your real cooking habits.",
      ],
    },
    faqs: [
      {
        question: "Can you rebuild an old kitchen platform and dado tiles?",
        answer: "Yes. Civil, plumbing, tiling and electrical changes are done by our own team.",
      },
      {
        question: "Which finishes are easiest to maintain?",
        answer: "Matte and suede laminates handle daily cooking and wiping effortlessly.",
      },
    ],
    related: [
      { label: "Interior Designers in Sanjay Nagar", href: "/interior-designers-in-sanjay-nagar" },
      { label: "Modular Kitchen in RT Nagar", href: "/modular-kitchen-in-rt-nagar" },
      { label: "Modular Kitchen in Mathikere", href: "/modular-kitchen-in-mathikere" },
    ],
  },
  {
    service: "renovation",
    place: "Sanjay Nagar",
    key: "sanjay-nagar",
    badge: NORTH,
    image: "bathroom",
    pitch: "home renovation in Sanjay Nagar — seepage fixes, kitchens, baths and rewiring.",
    subtitle: "Modernising older Sanjay Nagar houses and apartments under one supervisor.",
    intro:
      "Many Sanjay Nagar houses need practical upgrades — waterproofed bathrooms, fresh electrical wiring, new modular kitchens, updated flooring and terrace repairs. ACIPL delivers the full scope under one contract.",
    context: {
      heading: "Start with an honest structural and seepage check",
      body: [
        "We inspect cracks, roof joints, plumbing stacks and DB panels before quoting, so hidden defects are solved properly.",
      ],
    },
    faqs: [
      {
        question: "Do you handle bathroom waterproofing and retiling?",
        answer: "Yes — we fix pipes and waterproof thoroughly before laying new tiles.",
      },
      {
        question: "Can we stay in the house during renovation?",
        answer: "For partial works, yes; for full rewiring and flooring we advise honestly during survey.",
      },
    ],
    related: [
      { label: "Home Renovation in RT Nagar", href: "/home-renovation-in-rt-nagar" },
      { label: "House Construction in Sanjay Nagar", href: "/house-construction-in-sanjay-nagar" },
      { label: "Home Renovation in Mathikere", href: "/home-renovation-in-mathikere" },
    ],
  },
  {
    service: "construction",
    place: "Sanjay Nagar",
    key: "sanjay-nagar",
    badge: NORTH,
    image: "houseFourStorey",
    pitch: "house construction & rebuilds in Sanjay Nagar — duplexes and rental floors.",
    subtitle: "Turnkey house construction and upper-floor additions across Sanjay Nagar.",
    intro:
      "From rebuilding older 30x40 plots into modern duplex-plus-rental homes to adding an extra floor with proper structural checks, ACIPL brings drawings, named materials and stage-wise billing to Sanjay Nagar plots.",
    context: {
      heading: "Close oversight from our North Bangalore office",
      body: [
        "Being right up the road in Yelahanka New Town makes slab inspections, material checks and owner walkthroughs simple.",
      ],
    },
    faqs: [
      {
        question: "Can you add an extra floor to an existing Sanjay Nagar house?",
        answer: "Subject to structural assessment and applicable bylaws, yes — we verify load capacity before drafting plans.",
      },
      {
        question: "Are materials named in the contract?",
        answer: "Yes — cement, steel, blocks, pipes and electrical specs are listed upfront.",
      },
    ],
    related: [
      { label: "House Construction in RT Nagar", href: "/house-construction-in-rt-nagar" },
      { label: "Additional Floor Construction in Bangalore", href: "/additional-floor-construction-in-bangalore" },
      { label: "Interior Designers in Sanjay Nagar", href: "/interior-designers-in-sanjay-nagar" },
    ],
  },

  // -------------------------------------------------------------------------
  // Budigere Cross (booming North-East apartment & villa corridor)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Budigere Cross",
    key: "budigere-cross",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Budigere Cross for new apartments and gated villas.",
    subtitle: "Turnkey interiors for newly handed-over flats and villas around Budigere Cross.",
    intro:
      "Budigere Cross has become one of Bangalore's busiest residential handover corridors, linking Old Madras Road, Whitefield and Kempegowda International Airport. ACIPL delivers complete apartment and villa interiors — kitchens, wardrobes, TV units, pooja rooms, ceilings and lighting under one itemised quote.",
    context: {
      heading: "Built for new apartment handovers",
      body: [
        "We begin with a snag check of walls, tiles and service points before locking 3D drawings, then manufacture cabinetry off site so society fit-out stays clean.",
      ],
    },
    faqs: [
      {
        question: "Can we start design before our flat gets handed over?",
        answer: "Yes. Share the builder floor plan to finalise layouts, 3D views and quotes ahead of possession.",
      },
      {
        question: "Do you handle gated villas near Budigere as well?",
        answer: "Yes. Villa interiors including double-height living walls, staircases and full kitchens are part of our scope.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Budigere Cross", href: "/modular-kitchen-in-budigere-cross" },
      { label: "House Construction in Budigere Cross", href: "/house-construction-in-budigere-cross" },
      { label: "Interior Designers in Kadugodi", href: "/interior-designers-in-kadugodi" },
    ],
  },
  {
    service: "kitchen",
    place: "Budigere Cross",
    key: "budigere-cross",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Budigere Cross — factory-made, BWP ply, soft-close.",
    subtitle: "Clean, moisture-resistant modular kitchens for Budigere Cross apartments and villas.",
    intro:
      "Whether your Budigere Cross kitchen is a compact 2BHK L-shape or a generous villa U-shape, ACIPL designs around exact plumbing and chimney ducts, builds cabinets off site and delivers an itemised cabinet-by-cabinet quote.",
    context: {
      heading: "Maximising storage with smart corner and tall units",
      body: [
        "Full-height loft storage, pantry pull-outs and matched utility counters make apartment kitchens feel far bigger day to day.",
      ],
    },
    faqs: [
      {
        question: "Do you supply chimney and hob cut-outs accurately?",
        answer: "Yes — we lock appliance specs during design so electrical points and granite cut-outs match on installation day.",
      },
      {
        question: "Do you offer laminate and acrylic finishes?",
        answer: "Yes — laminate, acrylic and PU samples are brought for you to compare.",
      },
    ],
    related: [
      { label: "Interior Designers in Budigere Cross", href: "/interior-designers-in-budigere-cross" },
      { label: "Modular Kitchen in Kadugodi", href: "/modular-kitchen-in-kadugodi" },
      { label: "Modular Kitchen in KR Puram", href: "/modular-kitchen-in-kr-puram" },
    ],
  },
  {
    service: "construction",
    place: "Budigere Cross",
    key: "budigere-cross",
    badge: CITY,
    image: "villaRoof",
    pitch: "house & villa construction near Budigere Cross and Old Madras Road.",
    subtitle: "Turnkey houses and villas on plotted layouts around Budigere Cross.",
    intro:
      "With plotted developments and villa sites expanding along Budigere Road toward the airport and Hoskote, owners need reliable drawings, soil checks and clear stage-wise billing. ACIPL manages plot-to-handover construction plus optional interiors.",
    context: {
      heading: "Checking authority rules and water planning early",
      body: [
        "Peripheral plots vary in sanction authority, borewell depth and utility connections. We verify feasibility early and size sumps, drainage and compound walls properly.",
      ],
    },
    faqs: [
      {
        question: "Do you handle both villa construction and interiors?",
        answer: "Yes — one design-and-build team takes the project cleanly from foundation to modular kitchen.",
      },
      {
        question: "Can remote owners track progress?",
        answer: "Yes. Stage-wise updates and site photographs are shared regularly on WhatsApp.",
      },
    ],
    related: [
      { label: "House Construction in Hoskote", href: "/house-construction-in-hoskote" },
      { label: "House Construction in Kadugodi", href: "/house-construction-in-kadugodi" },
      { label: "Interior Designers in Budigere Cross", href: "/interior-designers-in-budigere-cross" },
    ],
  },

  // -------------------------------------------------------------------------
  // Panathur & Balagere (massive East Bangalore apartment belt)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Panathur",
    key: "panathur",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Panathur — 2BHK/3BHK flat packages, 3D & itemised quotes.",
    subtitle: "Full-home apartment interiors across Panathur, connecting ORR and Varthur.",
    intro:
      "Panathur has transformed into one of East Bangalore's densest apartment belts, with thousands of young families setting up newly handed-over 2BHK and 3BHK flats. ACIPL delivers clean, durable turnkey interiors — kitchens, wardrobes, TV walls, study desks, ceilings and painting — under one itemised quote.",
    context: {
      heading: "Efficient storage and society-ready execution",
      body: [
        "We coordinate association fit-out rules, lift padding and off-site fabrication so installation stays tidy and quiet inside large apartment complexes.",
      ],
    },
    faqs: [
      {
        question: "Can you design around our builder's fixed floor plan?",
        answer: "Yes — share the plan to see layout options, 3D views and storage upgrades before fabrication.",
      },
      {
        question: "Do you include electrical and false ceiling work?",
        answer: "Yes. Ceilings, lighting, electrical points and final painting are run by the same team.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Panathur", href: "/modular-kitchen-in-panathur" },
      { label: "Home Renovation in Panathur", href: "/home-renovation-in-panathur" },
      { label: "Interior Designers in Bellandur", href: "/interior-designers-in-bellandur" },
    ],
  },
  {
    service: "kitchen",
    place: "Panathur",
    key: "panathur",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Panathur — BWP plywood, factory-made, itemised quote.",
    subtitle: "Smart modular kitchens sized for Panathur apartments and balconies.",
    intro:
      "Compact kitchens in Panathur apartments reward disciplined planning: deep base drawers, tall pantry pull-outs, smart corner units and moisture-proof sink carcasses. ACIPL measures on site and installs factory-built cabinets cleanly.",
    context: {
      heading: "Working neatly around builder utility doors and ducts",
      body: [
        "We check chimney outlets, gas lines and utility drain heights first so counters stay comfortable and clutter-free.",
      ],
    },
    faqs: [
      {
        question: "Can you do the utility counter along with the kitchen?",
        answer: "Yes — matching waterproof cabinets keep detergents and laundry tidy.",
      },
      {
        question: "Do you show exact per-cabinet pricing?",
        answer: "Yes. Every unit, shutter finish and accessory is listed line by line.",
      },
    ],
    related: [
      { label: "Interior Designers in Panathur", href: "/interior-designers-in-panathur" },
      { label: "Modular Kitchen in Bellandur", href: "/modular-kitchen-in-bellandur" },
      { label: "Modular Kitchen in Varthur", href: "/modular-kitchen-in-varthur" },
    ],
  },
  {
    service: "renovation",
    place: "Panathur",
    key: "panathur",
    badge: CITY,
    image: "bathroom",
    pitch: "flat renovation in Panathur — kitchens, bathrooms, painting and seepage.",
    subtitle: "Updating resale apartments and older houses across Panathur.",
    intro:
      "From refreshing bathrooms with proper waterproofing and glass partitions to replacing builder kitchens and repainting resale flats, ACIPL handles Panathur renovations with one supervisor and clear scope.",
    context: {
      heading: "Society-friendly schedules and dust control",
      body: [
        "We plan noisy work strictly inside association hours, protect floors and lifts, and remove debris regularly.",
      ],
    },
    faqs: [
      {
        question: "Can you fix bathroom tile seepage in an apartment?",
        answer: "Yes — we inspect traps, grouting and concealed lines before recommending targeted or full waterproofing.",
      },
      {
        question: "Do you handle wardrobes and painting in the same renovation?",
        answer: "Yes — civil, plumbing, carpentry and painting are executed together.",
      },
    ],
    related: [
      { label: "Interior Designers in Panathur", href: "/interior-designers-in-panathur" },
      { label: "Home Renovation in Bellandur", href: "/home-renovation-in-bellandur" },
      { label: "Home Renovation in Varthur", href: "/home-renovation-in-varthur" },
    ],
  },
  {
    service: "interior",
    place: "Balagere",
    key: "balagere",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in Balagere for new apartments and gated villas.",
    subtitle: "Turnkey 2BHK, 3BHK and villa interiors across Balagere and Varthur.",
    intro:
      "Balagere sits right between Varthur, Panathur and Whitefield, surrounded by large gated apartment communities and new handovers. ACIPL designs and executes complete interiors — kitchens, wardrobes, TV units, foyers, ceilings and lighting — with itemised quotes.",
    context: {
      heading: "Built cleanly off site for rapid handover",
      body: [
        "Because modular units are fabricated off site, on-site work stays cleaner and respects society fit-out norms.",
      ],
    },
    faqs: [
      {
        question: "Do you design compact WFH corners in Balagere flats?",
        answer: "Yes — study desks with concealed wiring fit cleanly inside bedrooms or living alcoves.",
      },
      {
        question: "Are 3D views shared before production?",
        answer: "Yes — you sign off on layouts, 3D visuals and material swatches before anything is cut.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Balagere", href: "/modular-kitchen-in-balagere" },
      { label: "Interior Designers in Varthur", href: "/interior-designers-in-varthur" },
      { label: "Interior Designers in Panathur", href: "/interior-designers-in-panathur" },
    ],
  },
  {
    service: "kitchen",
    place: "Balagere",
    key: "balagere",
    badge: CITY,
    image: "kitchenParallel",
    pitch: "modular kitchens in Balagere — BWP plywood, soft-close, itemised pricing.",
    subtitle: "Custom modular kitchens crafted for Balagere apartments and villas.",
    intro:
      "We design Balagere kitchens around real everyday cooking — generous utensil drawers, tall pantries, moisture-resistant sink units and durable laminate, acrylic or PU shutters specified line by line.",
    context: {
      heading: "Optimised around builder platforms and ducts",
      body: [
        "Every plumbing, gas and electrical point is measured before cutting cabinets so appliances fit seamlessly.",
      ],
    },
    faqs: [
      {
        question: "Can you upgrade an existing builder kitchen counter?",
        answer: "Yes — we advise whether keeping or rebuilding the platform makes better sense after measurement.",
      },
      {
        question: "Are soft-close fittings standard?",
        answer: "Yes — soft-close hinges and drawer channels are specified clearly in the quote.",
      },
    ],
    related: [
      { label: "Interior Designers in Balagere", href: "/interior-designers-in-balagere" },
      { label: "Modular Kitchen in Varthur", href: "/modular-kitchen-in-varthur" },
      { label: "Modular Kitchen in Whitefield", href: "/modular-kitchen-in-whitefield" },
    ],
  },

  // -------------------------------------------------------------------------
  // Gunjur (fast-growing Varthur / Sarjapur belt)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Gunjur",
    key: "gunjur",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Gunjur for new gated apartments and villas.",
    subtitle: "Complete residential interiors across Gunjur, between Varthur and Sarjapur.",
    intro:
      "Gunjur attracts families seeking spacious new apartments and gated villas along the Varthur–Sarjapur corridor. ACIPL handles end-to-end interiors — 3D design, modular kitchens, wardrobes, pooja rooms, ceilings, electrical and painting — with one accountable team.",
    context: {
      heading: "Consistent finishes across large apartment and villa scopes",
      body: [
        "One itemised quote covers every room, matching laminates, hardware and lighting coherently from foyer to bedrooms.",
      ],
    },
    faqs: [
      {
        question: "Do you handle both 2BHK/3BHK flats and villas in Gunjur?",
        answer: "Yes — both apartment interiors and larger villa interiors are executed end to end.",
      },
      {
        question: "Can we choose custom pooja units and study corners?",
        answer: "Yes — every room is custom planned around how your family lives.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Gunjur", href: "/modular-kitchen-in-gunjur" },
      { label: "House Construction in Gunjur", href: "/house-construction-in-gunjur" },
      { label: "Interior Designers in Varthur", href: "/interior-designers-in-varthur" },
    ],
  },
  {
    service: "kitchen",
    place: "Gunjur",
    key: "gunjur",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Gunjur — L/U/parallel layouts, BWP ply, soft-close.",
    subtitle: "Durable modular kitchens built for Gunjur homes and villas.",
    intro:
      "From bright L-shaped apartment kitchens to spacious U-shaped villa cooking rooms with breakfast counters, ACIPL measures on site, produces off site and installs cleanly across Gunjur.",
    context: {
      heading: "Moisture protection and easy upkeep",
      body: [
        "BWP plywood around sinks, crisp machine edge-banding and well-planned chimney ducting keep kitchens looking sharp.",
      ],
    },
    faqs: [
      {
        question: "Do you handle dado tiling and countertops?",
        answer: "Yes — granite/quartz counters and dado tiling are coordinated under the same team.",
      },
      {
        question: "Can we compare laminate vs acrylic swatches?",
        answer: "Yes — samples are reviewed with you before finalising the quote.",
      },
    ],
    related: [
      { label: "Interior Designers in Gunjur", href: "/interior-designers-in-gunjur" },
      { label: "Modular Kitchen in Sarjapur Road", href: "/modular-kitchen-in-sarjapur-road" },
      { label: "Modular Kitchen in Varthur", href: "/modular-kitchen-in-varthur" },
    ],
  },
  {
    service: "construction",
    place: "Gunjur",
    key: "gunjur",
    badge: CITY,
    image: "villaWhite",
    pitch: "house & villa construction in Gunjur — turnkey design, approvals & build.",
    subtitle: "Independent houses and villas built cleanly across Gunjur and Varthur belt.",
    intro:
      "Plot owners around Gunjur looking to construct family houses or villas benefit from having drawings, structural engineering, contract-named materials and interiors handled by one team.",
    context: {
      heading: "Planning drainage, water storage and approvals properly",
      body: [
        "We verify local authority requirements, soil bearing capacity and sump/rainwater needs early before starting foundation work.",
      ],
    },
    faqs: [
      {
        question: "Do you manage interiors right after construction?",
        answer: "Yes — planning both together aligns electrical points, ceiling heights and cabinetry cleanly.",
      },
      {
        question: "How are payments managed?",
        answer: "Payments are tied to completed construction stages stated in the contract.",
      },
    ],
    related: [
      { label: "House Construction in Varthur", href: "/house-construction-in-varthur" },
      { label: "House Construction in Sarjapur", href: "/house-construction-in-sarjapur" },
      { label: "Interior Designers in Gunjur", href: "/interior-designers-in-gunjur" },
    ],
  },

  // -------------------------------------------------------------------------
  // Harlur & Kasavanahalli (HSR / Sarjapur Road feeder belt)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Harlur",
    key: "harlur",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in Harlur — HSR-Sarjapur apartments & villas, 3D & turnkey.",
    subtitle: "Thoughtful apartment and villa interiors along Harlur Road.",
    intro:
      "Harlur Road links HSR Layout and Sarjapur Road and is lined with popular residential apartment complexes and villas. ACIPL delivers full-home interiors here — kitchens, wardrobes, TV walls, study desks, ceilings and painting — with transparent itemised quotes.",
    context: {
      heading: "Designed for real family living and society rules",
      body: [
        "Off-site fabrication keeps installation tidy inside active apartment blocks while giving crisp, consistent factory edges.",
      ],
    },
    faqs: [
      {
        question: "Do you handle interiors for resale Harlur flats too?",
        answer: "Yes — we handle both brand-new handover interiors and full refresh/renovation scopes.",
      },
      {
        question: "Can we visit after signing off 3D designs?",
        answer: "You receive regular WhatsApp photo updates and can schedule site walkthroughs anytime.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Harlur", href: "/modular-kitchen-in-harlur" },
      { label: "Home Renovation in Harlur", href: "/home-renovation-in-harlur" },
      { label: "Interior Designers in HSR Layout", href: "/interior-designers-in-hsr-layout-bangalore" },
    ],
  },
  {
    service: "kitchen",
    place: "Harlur",
    key: "harlur",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Harlur — custom layouts, BWP ply, itemised pricing.",
    subtitle: "Practical modular kitchens built cleanly for Harlur Road homes.",
    intro:
      "From compact apartment kitchens needing clever corner storage to open breakfast-counter layouts, ACIPL measures, manufactures off site and installs modular kitchens across Harlur Road.",
    context: {
      heading: "Clear material specs line by line",
      body: [
        "Carcass material, shutter finish, soft-close hardware and countertop choices are all priced separately so you stay in control.",
      ],
    },
    faqs: [
      {
        question: "Do you fit appliances and utility sinks?",
        answer: "Yes — hob, chimney, built-in oven, dishwasher and utility plumbing are planned directly into the layout.",
      },
      {
        question: "Is BWP plywood used in wet areas?",
        answer: "Yes — BWP-grade plywood is specified under sinks and moisture-prone units.",
      },
    ],
    related: [
      { label: "Interior Designers in Harlur", href: "/interior-designers-in-harlur" },
      { label: "Modular Kitchen in Kasavanahalli", href: "/modular-kitchen-in-kasavanahalli" },
      { label: "Modular Kitchen in HSR Layout", href: "/modular-kitchen-in-hsr-layout" },
    ],
  },
  {
    service: "renovation",
    place: "Harlur",
    key: "harlur",
    badge: CITY,
    image: "bathroom",
    pitch: "home renovation in Harlur — kitchens, baths, seepage & flat upgrades.",
    subtitle: "Upgrading Harlur Road apartments and independent houses under one contract.",
    intro:
      "Whether modernising a ten-year-old apartment kitchen, fixing bathroom seepage or repainting and re-flooring a family flat, ACIPL runs the entire renovation under one supervisor.",
    context: {
      heading: "Containment and care inside gated complexes",
      body: [
        "We coordinate working hours, lift protection and debris carting smoothly with apartment associations.",
      ],
    },
    faqs: [
      {
        question: "Do you handle bathroom glass partitions and retiling?",
        answer: "Yes — waterproofing, concealed plumbing, tiles, vanities and glass enclosures are all covered.",
      },
      {
        question: "Can electrical points be shifted or expanded?",
        answer: "Yes — rewiring, lighting upgrades and extra appliance sockets are handled in-house.",
      },
    ],
    related: [
      { label: "Interior Designers in Harlur", href: "/interior-designers-in-harlur" },
      { label: "Home Renovation in HSR Layout", href: "/home-renovation-in-hsr-layout" },
      { label: "Home Renovation in Sarjapur Road", href: "/home-renovation-in-sarjapur-road" },
    ],
  },
  {
    service: "interior",
    place: "Kasavanahalli",
    key: "kasavanahalli",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Kasavanahalli — apartments, duplexes and turnkey design.",
    subtitle: "Custom apartment and house interiors along Kasavanahalli and Sarjapur Road.",
    intro:
      "Kasavanahalli draws families working across Electronic City, Bellandur and Sarjapur Road. ACIPL designs and executes complete home interiors here — modular kitchens, wardrobes, TV walls, study corners and ceilings with transparent itemised quotes.",
    context: {
      heading: "Practical finishes that stay neat for busy families",
      body: [
        "Scratch-resistant matte laminates, deep drawers, closed foyer storage and smart lighting keep everyday life uncluttered.",
      ],
    },
    faqs: [
      {
        question: "Do you handle complete 2BHK and 3BHK flat interiors?",
        answer: "Yes — from initial 3D design through production, electrical, ceilings, painting and deep clean.",
      },
      {
        question: "How do I get a quote?",
        answer: "Share your floor plan or call for a free measured site visit and itemised quote.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Kasavanahalli", href: "/modular-kitchen-in-kasavanahalli" },
      { label: "Home Renovation in Kasavanahalli", href: "/home-renovation-in-kasavanahalli" },
      { label: "Interior Designers in Sarjapur Road", href: "/interior-designers-in-sarjapur-road" },
    ],
  },
  {
    service: "kitchen",
    place: "Kasavanahalli",
    key: "kasavanahalli",
    badge: CITY,
    image: "kitchenParallel",
    pitch: "modular kitchens in Kasavanahalli — BWP ply, soft-close, itemised BOQ.",
    subtitle: "Functional modular kitchens tailored to Kasavanahalli flats and villas.",
    intro:
      "ACIPL designs and installs L-shaped, parallel and U-shaped modular kitchens across Kasavanahalli, measuring service points carefully and fabricating cabinets off site for clean installation.",
    context: {
      heading: "Built for heavy cooking and neat storage",
      body: [
        "BWP plywood under sinks, soft-close channels, cutlery organisers and utility storage make compact kitchens effortless.",
      ],
    },
    faqs: [
      {
        question: "Can we pick quartz or granite countertops?",
        answer: "Yes — samples are reviewed with you before cutting.",
      },
      {
        question: "Do you coordinate dado tiling and electrical points?",
        answer: "Yes — handled by the same team so finishes align cleanly.",
      },
    ],
    related: [
      { label: "Interior Designers in Kasavanahalli", href: "/interior-designers-in-kasavanahalli" },
      { label: "Modular Kitchen in Harlur", href: "/modular-kitchen-in-harlur" },
      { label: "Modular Kitchen in Sarjapur Road", href: "/modular-kitchen-in-sarjapur-road" },
    ],
  },
  {
    service: "renovation",
    place: "Kasavanahalli",
    key: "kasavanahalli",
    badge: CITY,
    image: "bathroom",
    pitch: "home renovation in Kasavanahalli — bathrooms, kitchens, floors & painting.",
    subtitle: "Complete apartment and house renovations across Kasavanahalli.",
    intro:
      "Give an older Kasavanahalli apartment or independent house a thorough refresh with ACIPL: seepage repairs, bathroom remodels, modular kitchen upgrades, electrical changes and painting under one supervisor.",
    context: {
      heading: "Fixing underlying issues before cosmetic work",
      body: [
        "Every renovation begins with an honest inspection of dampness, plumbing joints and electrical load capacity.",
      ],
    },
    faqs: [
      {
        question: "Do you renovate occupied flats?",
        answer: "Yes — work is phased carefully with daily clean-up and respect for society hours.",
      },
      {
        question: "Are quotes itemised?",
        answer: "Yes — every civil, plumbing, electrical and carpentry task is priced clearly.",
      },
    ],
    related: [
      { label: "Interior Designers in Kasavanahalli", href: "/interior-designers-in-kasavanahalli" },
      { label: "Home Renovation in Harlur", href: "/home-renovation-in-harlur" },
      { label: "Home Renovation in Bellandur", href: "/home-renovation-in-bellandur" },
    ],
  },

  // -------------------------------------------------------------------------
  // Channasandra (Whitefield / Hope Farm extension)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Channasandra",
    key: "channasandra",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Channasandra near Whitefield & Hope Farm — 3D & turnkey.",
    subtitle: "Full-home interiors for Channasandra apartments, row houses and villas.",
    intro:
      "Located right past Hope Farm Junction in Whitefield, Channasandra blends newly handed-over apartment towers with independent houses and plotted communities. ACIPL handles complete turnkey interiors with itemised quotes and off-site fabricated units.",
    context: {
      heading: "From builder handover to move-in ready",
      body: [
        "We coordinate kitchens, wardrobes, TV walls, false ceilings, electrical changes, lighting and painting under one accountable supervisor.",
      ],
    },
    faqs: [
      {
        question: "Do you serve gated communities near Hope Farm?",
        answer: "Yes — Channasandra, Kadugodi and the wider Whitefield belt are all covered.",
      },
      {
        question: "Do you provide 3D views first?",
        answer: "Yes — designs are revised until signed off before fabrication starts.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Channasandra", href: "/modular-kitchen-in-channasandra" },
      { label: "House Construction in Channasandra", href: "/house-construction-in-channasandra" },
      { label: "Interior Designers in Whitefield", href: "/interior-designers-in-whitefield-bangalore" },
    ],
  },
  {
    service: "kitchen",
    place: "Channasandra",
    key: "channasandra",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Channasandra — BWP ply, soft-close, factory precision.",
    subtitle: "Custom modular kitchens crafted for Channasandra apartments and houses.",
    intro:
      "ACIPL builds L-shaped, parallel and U-shaped modular kitchens across Channasandra, pairing moisture-resistant BWP plywood carcasses with durable laminate, acrylic or PU shutters.",
    context: {
      heading: "Clean integration with utility balconies",
      body: [
        "We plan chimney ducting, gas lines, tall pantries and washing-machine counters coherently in one design.",
      ],
    },
    faqs: [
      {
        question: "Are quotes broken down per cabinet?",
        answer: "Yes — you see exact sizing, carcass, finish and hardware pricing line by line.",
      },
      {
        question: "Do you handle dado tiling and countertops?",
        answer: "Yes — handled by the same team.",
      },
    ],
    related: [
      { label: "Interior Designers in Channasandra", href: "/interior-designers-in-channasandra" },
      { label: "Modular Kitchen in Whitefield", href: "/modular-kitchen-in-whitefield" },
      { label: "Modular Kitchen in Kadugodi", href: "/modular-kitchen-in-kadugodi" },
    ],
  },
  {
    service: "construction",
    place: "Channasandra",
    key: "channasandra",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction in Channasandra near Whitefield — drawings to handover.",
    subtitle: "Turnkey houses, duplexes and villas on plotted sites around Channasandra.",
    intro:
      "Building an independent house near Whitefield takes careful setback planning, soil checks and transparent material specs. ACIPL manages plot-to-keys construction and optional interiors under one contract.",
    context: {
      heading: "Clear specifications and stage-wise billing",
      body: [
        "Every cement, steel, block, plumbing and finishing specification is named in writing before site work begins.",
      ],
    },
    faqs: [
      {
        question: "Can you build both duplexes and rental floors?",
        answer: "Yes — subject to plot dimensions, road width and applicable bylaws.",
      },
      {
        question: "Do you handle interiors too?",
        answer: "Yes — civil construction and interiors can run cleanly under one team.",
      },
    ],
    related: [
      { label: "House Construction in Whitefield", href: "/house-construction-in-whitefield" },
      { label: "House Construction in Kadugodi", href: "/house-construction-in-kadugodi" },
      { label: "Interior Designers in Channasandra", href: "/interior-designers-in-channasandra" },
    ],
  },

  // -------------------------------------------------------------------------
  // Kammanahalli (major North-East residential + commercial hub)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Kammanahalli",
    key: "kammanahalli",
    badge: CITY,
    image: "livingMarble",
    pitch: "home & flat interiors in Kammanahalli — kitchens, wardrobes and turnkey build.",
    subtitle: "Practical residential and boutique commercial interiors across Kammanahalli.",
    intro:
      "Kammanahalli blends vibrant high-street retail and cafes with established residential lanes near Kalyan Nagar and HRBR Layout. ACIPL delivers complete home interiors — plus retail and cafe fit-outs — with clear itemised quotes.",
    context: {
      heading: "Smart storage for compact urban plots and flats",
      body: [
        "Older independent buildings and builder floors here benefit from clever vertical wardrobes, clean lighting and compact modular kitchens fabricated off site.",
      ],
    },
    faqs: [
      {
        question: "Do you handle boutique shop or cafe interiors in Kammanahalli?",
        answer: "Yes — we handle both residential interiors and high-street retail/cafe fit-outs.",
      },
      {
        question: "Do you provide 3D visuals before starting?",
        answer: "Yes — layouts and 3D views are signed off before production.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Kammanahalli", href: "/modular-kitchen-in-kammanahalli" },
      { label: "Home Renovation in Kammanahalli", href: "/home-renovation-in-kammanahalli" },
      { label: "Interior Designers in HRBR Layout", href: "/interior-designers-in-hrbr-layout" },
    ],
  },
  {
    service: "kitchen",
    place: "Kammanahalli",
    key: "kammanahalli",
    badge: CITY,
    image: "kitchenParallel",
    pitch: "modular kitchens in Kammanahalli — factory-made, BWP ply, soft-close.",
    subtitle: "Durable, easy-care modular kitchens for Kammanahalli apartments and homes.",
    intro:
      "Whether fitting out a new builder floor or replacing an old wooden kitchen in Kammanahalli, ACIPL builds custom modular kitchens off site using BWP plywood wet zones and soft-close hardware.",
    context: {
      heading: "Maximising tight kitchen widths cleanly",
      body: [
        "Parallel and L-shaped plans with full-height lofts and pull-out pantries keep narrow urban kitchens surprisingly spacious.",
      ],
    },
    faqs: [
      {
        question: "Can you install quickly in an occupied home?",
        answer: "Off-site fabrication limits messy carpentry inside your home to a short, scheduled installation window.",
      },
      {
        question: "Do you show cabinet-wise pricing?",
        answer: "Yes — quotes are itemised line by line.",
      },
    ],
    related: [
      { label: "Interior Designers in Kammanahalli", href: "/interior-designers-in-kammanahalli" },
      { label: "Modular Kitchen in Kalyan Nagar", href: "/modular-kitchen-in-kalyan-nagar" },
      { label: "Modular Kitchen in HRBR Layout", href: "/modular-kitchen-in-hrbr-layout" },
    ],
  },
  {
    service: "renovation",
    place: "Kammanahalli",
    key: "kammanahalli",
    badge: CITY,
    image: "bathroom",
    pitch: "home renovation in Kammanahalli — kitchens, baths, seepage and facades.",
    subtitle: "Modernising older Kammanahalli homes and commercial floors cleanly.",
    intro:
      "From waterproofing leaking terraces and bathrooms to updating kitchens, electrical panels and shop fronts, ACIPL executes Kammanahalli renovations under one supervisor.",
    context: {
      heading: "One contract instead of chasing separate trades",
      body: [
        "Civil, plumbing, waterproofing, electrical, carpentry and painting stay coordinated on one written schedule.",
      ],
    },
    faqs: [
      {
        question: "Do you handle ground-floor shop or cafe renovations too?",
        answer: "Yes — both residential homes and commercial storefronts are covered.",
      },
      {
        question: "Do you fix wall dampness permanently?",
        answer: "Yes — we trace and repair the water source before repainting.",
      },
    ],
    related: [
      { label: "Interior Designers in Kammanahalli", href: "/interior-designers-in-kammanahalli" },
      { label: "Home Renovation in HRBR Layout", href: "/home-renovation-in-hrbr-layout" },
      { label: "Home Renovation in Kalyan Nagar", href: "/home-renovation-in-kalyan-nagar" },
    ],
  },

  // -------------------------------------------------------------------------
  // Benson Town, Richmond Town & Vasanth Nagar (Central luxury & CBD)
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Benson Town",
    key: "benson-town",
    badge: CITY,
    image: "villaRoom",
    pitch: "home & apartment interiors in Benson Town — classic & modern turnkey design.",
    subtitle: "Refined residential interiors across Benson Town and nearby Jayamahal.",
    intro:
      "Benson Town is prized for its leafy streets, spacious older bungalows and boutique apartments near Cantonment. ACIPL designs interiors that honour high ceilings and generous natural light while bringing modern kitchens, storage and lighting seamlessly indoors.",
    context: {
      heading: "Respecting character while modernising comfort",
      body: [
        "Careful millwork, calm colour palettes, hidden services and moisture-proof kitchens let older central residences feel effortlessly up to date.",
      ],
    },
    faqs: [
      {
        question: "Do you handle heritage bungalow interior updates?",
        answer: "Yes — we coordinate careful structural checks, rewiring, plumbing upgrades and custom joinery.",
      },
      {
        question: "Do you visit Benson Town for free measurements?",
        answer: "Yes — initial site visits and itemised quotes carry no obligation.",
      },
    ],
    related: [
      { label: "Home Renovation in Benson Town", href: "/home-renovation-in-benson-town" },
      { label: "Interior Designers in Frazer Town", href: "/interior-designers-in-frazer-town" },
      { label: "Interior Designers in Sadashivanagar", href: "/interior-designers-in-sadashivanagar" },
    ],
  },
  {
    service: "renovation",
    place: "Benson Town",
    key: "benson-town",
    badge: CITY,
    image: "clubhouse",
    pitch: "bungalow & flat renovation in Benson Town — waterproofing, baths & wiring.",
    subtitle: "Careful renovations for older bungalows and apartments in Benson Town.",
    intro:
      "Updating a classic Benson Town house or apartment requires tracing hidden seepage, modernising old plumbing and electrical lines, and restoring timeless finishes cleanly. ACIPL runs the entire job under one accountable supervisor.",
    context: {
      heading: "Respecting sound original structures",
      body: [
        "We survey first, preserve what is strong, fix dampness at the source and coordinate new bathrooms, kitchens and lighting cleanly.",
      ],
    },
    faqs: [
      {
        question: "Can you replace old windows and doors with modern glazing?",
        answer: "Yes — uPVC and aluminium doors and windows are available from ACIPL's own products division.",
      },
      {
        question: "Do you handle both civil and interior finishing?",
        answer: "Yes — one contract covers everything from waterproofing through painting.",
      },
    ],
    related: [
      { label: "Interior Designers in Benson Town", href: "/interior-designers-in-benson-town" },
      { label: "Home Renovation in Frazer Town", href: "/home-renovation-in-frazer-town" },
      { label: "Home Waterproofing Services in Bangalore", href: "/home-waterproofing-services-in-bangalore" },
    ],
  },
  {
    service: "office",
    place: "Richmond Town",
    key: "richmond-town",
    badge: CITY,
    image: "officeCabin",
    pitch: "office fit-outs in Richmond Town — boutique studios, law firms & CBD offices.",
    subtitle: "Client-facing office interiors across Richmond Town, Langford and Residency Road.",
    intro:
      "Richmond Town and Langford Road attract law practices, consultancies, family offices and boutique firms looking for polished, calm workspaces close to MG Road. ACIPL handles layout, acoustic cabins, reception design, electrical, data cabling and custom furniture under one BOQ.",
    context: {
      heading: "Working smoothly inside boutique CBD buildings",
      body: [
        "We check power capacity, AC tie-ins and building working-hour rules upfront, fabricating furniture off site to keep installation clean.",
      ],
    },
    faqs: [
      {
        question: "Can you build acoustic private cabins and boardrooms?",
        answer: "Yes — double-glazed partitions, insulated drywall and proper door seals keep discussions private.",
      },
      {
        question: "Do you supply custom executive desks and storage?",
        answer: "Yes — crafted to match your reception and brand palette.",
      },
    ],
    related: [
      { label: "Office Interior Designers in MG Road", href: "/office-interior-designers-in-mg-road" },
      { label: "Interior Designers in Richmond Town", href: "/interior-designers-in-richmond-town" },
      { label: "Glass Partition Contractors in Bangalore", href: "/glass-partition-contractors-in-bangalore" },
    ],
  },
  {
    service: "interior",
    place: "Richmond Town",
    key: "richmond-town",
    badge: CITY,
    image: "livingMarble",
    pitch: "luxury home interiors in Richmond Town — apartments and heritage residences.",
    subtitle: "Tailored residential interiors across Richmond Town and Langford Road.",
    intro:
      "Apartments and bungalows in Richmond Town call for understated, durable craft — custom kitchens, refined wardrobes, lighting scenes and quiet bathrooms executed cleanly under one team.",
    context: {
      heading: "Coordinated design from civil checks to final handover",
      body: [
        "Every material, finish and hardware item is reviewed in physical samples and detailed inside an itemised quote before production.",
      ],
    },
    faqs: [
      {
        question: "Can you renovate and design interiors for an older central flat?",
        answer: "Yes — we handle plumbing, rewiring, waterproofing, kitchens, wardrobes and painting together.",
      },
      {
        question: "Do you share 3D visuals before fabrication?",
        answer: "Yes — revised until you approve the design.",
      },
    ],
    related: [
      { label: "Luxury Interior Designers in Bangalore", href: "/luxury-interior-designers-in-bangalore" },
      { label: "Office Interior Designers in Richmond Town", href: "/office-interior-designers-in-richmond-town" },
      { label: "Interior Designers in Ulsoor", href: "/interior-designers-in-ulsoor" },
    ],
  },
  {
    service: "office",
    place: "Vasanth Nagar",
    key: "vasanth-nagar",
    badge: CITY,
    image: "officeLounge",
    pitch: "office fit-outs in Vasanth Nagar & Cunningham Road — design to handover.",
    subtitle: "Executive offices, clinics and consultancies across Vasanth Nagar and Cunningham Road.",
    intro:
      "Vasanth Nagar and Cunningham Road host corporate headquarters, medical practices, legal offices and consultancies seeking sharp, welcoming interiors in central Bangalore. ACIPL executes complete fit-outs under one project manager and itemised BOQ.",
    context: {
      heading: "Clean scheduling inside active commercial properties",
      body: [
        "We coordinate landlord approvals, off-hours noisy work, electrical/data cabling and custom reception walls smoothly.",
      ],
    },
    faqs: [
      {
        question: "Do you handle clinic or dental fit-outs in Vasanth Nagar?",
        answer: "Yes — we map equipment plumbing/power points and acoustic privacy cleanly.",
      },
      {
        question: "Can you renovate an older office suite without full demolition?",
        answer: "Yes — after surveying ceilings, floors and wiring, we keep sound elements and upgrade the rest.",
      },
    ],
    related: [
      { label: "Office Interior Designers in MG Road", href: "/office-interior-designers-in-mg-road" },
      { label: "Clinic Interior Design in Bangalore", href: "/clinic-interior-design-in-bangalore" },
      { label: "Interior Designers in Vasanth Nagar", href: "/interior-designers-in-vasanth-nagar" },
    ],
  },
  {
    service: "interior",
    place: "Vasanth Nagar",
    key: "vasanth-nagar",
    badge: CITY,
    image: "villaRoom",
    pitch: "home & bungalow interiors in Vasanth Nagar — bespoke 3D & turnkey execution.",
    subtitle: "Custom interiors for residences and boutique flats in Vasanth Nagar.",
    intro:
      "Close to Cunningham Road and Sadashivanagar, Vasanth Nagar mixes classic residences with boutique modern apartments. ACIPL delivers calm, well-proportioned interiors — kitchens, wardrobes, bathrooms, ceilings and lighting — managed end to end.",
    context: {
      heading: "Refined finishes suited for generous central rooms",
      body: [
        "We balance timeless joinery with modern electrical, concealed lighting and practical everyday storage.",
      ],
    },
    faqs: [
      {
        question: "Do you handle full home renovation alongside interiors?",
        answer: "Yes — waterproofing, plumbing, flooring, wiring and carpentry sit under one contract.",
      },
      {
        question: "Is the initial site visit free?",
        answer: "Yes — free site measurement and itemised quote.",
      },
    ],
    related: [
      { label: "Interior Designers in Sadashivanagar", href: "/interior-designers-in-sadashivanagar" },
      { label: "Office Interior Designers in Vasanth Nagar", href: "/office-interior-designers-in-vasanth-nagar" },
      { label: "Interior Designers in Benson Town", href: "/interior-designers-in-benson-town" },
    ],
  },
]
