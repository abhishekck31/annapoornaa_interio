/**
 * Airport corridor, South, West and North-West Bangalore locality pages,
 * batch 6 (48 pages). Same ground rules: no prices, timelines, project counts,
 * warranties or reviews; every related link points to a live route.
 */

import type { LocalInput } from "./build"

const NORTH = "A short drive from our Yelahanka office"
const CITY = "Design-and-build across Bangalore"

export const localInputs8: LocalInput[] = [
  // -------------------------------------------------------------------------
  // North Bangalore Airport & Doddaballapur Road corridor (ACIPL's home belt)
  // -------------------------------------------------------------------------
  {
    service: "construction",
    place: "Chikkajala",
    key: "chikkajala",
    badge: NORTH,
    image: "villaRoof",
    pitch: "house & villa construction in Chikkajala on Bellary Road near airport.",
    subtitle: "Plots, villas and independent houses built minutes north of our Yelahanka office.",
    intro:
      "Chikkajala sits directly along Bellary Road (NH-44) between Yelahanka and Devanahalli, drawing families and investors to new plotted layouts and gated villa sites. Our Yelahanka New Town office is right down the road, making site supervision and material checks easy.",
    context: {
      heading: "Authority checks and plot readiness on the airport belt",
      body: [
        "We verify local plan-sanction jurisdiction, soil bearing capacity, road access for concrete trucks and water/sump requirements before construction begins.",
        "Every contract names material brands and links payments to completed stages.",
      ],
    },
    faqs: [
      {
        question: "How close is ACIPL's office to Chikkajala?",
        answer: "We are based right down NH-44 in Yelahanka New Town, enabling regular on-site engineer checks.",
      },
      {
        question: "Do you handle interiors after villa construction?",
        answer: "Yes — modular kitchens, wardrobes, lighting and glazing are handled by our own team.",
      },
    ],
    related: [
      { label: "House Construction in Devanahalli", href: "/house-construction-in-devanahalli" },
      { label: "Interior Designers in Chikkajala", href: "/interior-designers-in-chikkajala" },
      { label: "House Construction in North Bangalore", href: "/house-construction-in-north-bangalore" },
    ],
  },
  {
    service: "interior",
    place: "Chikkajala",
    key: "chikkajala",
    badge: NORTH,
    image: "villaRoom",
    pitch: "home & villa interiors in Chikkajala — kitchens, wardrobes and 3D design.",
    subtitle: "Turnkey apartment and villa interiors minutes from Yelahanka and the airport.",
    intro:
      "New gated communities and independent homes around Chikkajala deserve calm, durable interiors handled without long cross-city wait times. Our nearby Yelahanka team handles site measurement, 3D visuals, factory-built cabinetry and clean installation.",
    context: {
      heading: "Moisture-resistant finishes for North Bangalore homes",
      body: [
        "We specify boiling-water-resistant (BWP) plywood around sinks and utility zones, machine edge-banding and soft-close hardware clearly in your itemised quote.",
      ],
    },
    faqs: [
      {
        question: "Do you take up full-home villa interiors in Chikkajala?",
        answer: "Yes — kitchens, wardrobes, pooja rooms, TV walls, false ceilings and painting under one supervisor.",
      },
      {
        question: "Are site visits free?",
        answer: "Yes — free visit and written itemised quote.",
      },
    ],
    related: [
      { label: "House Construction in Chikkajala", href: "/house-construction-in-chikkajala" },
      { label: "Interior Designers in Devanahalli", href: "/interior-designers-in-devanahalli" },
      { label: "Interior Designers in Yelahanka", href: "/interior-designers-in-yelahanka" },
    ],
  },
  {
    service: "construction",
    place: "IVC Road",
    key: "ivc-road",
    badge: NORTH,
    image: "villaPool",
    pitch: "villa & house construction on IVC Road near Devanahalli and airport.",
    subtitle: "Custom villas, bungalows and farmhouses along the booming IVC Road corridor.",
    intro:
      "IVC Road has emerged as North Bangalore's premier plotted villa corridor, connecting Bellary Road and Doddaballapur Road near the airport. ACIPL builds custom villas, bungalows and independent homes here from soil check and architectural plans straight through turnkey interiors.",
    context: {
      heading: "Built cleanly inside gated villa layouts",
      body: [
        "Gated villa communities often enforce height limits, facade palettes and construction-hour guidelines. We align plans with community norms and local authority approvals before breaking ground.",
      ],
    },
    faqs: [
      {
        question: "Do you build custom villas on plotted IVC Road layouts?",
        answer: "Yes — architectural drawings, structural design, stage-wise construction and optional interiors under one contract.",
      },
      {
        question: "Can NRIs or Bangalore owners monitor remotely?",
        answer: "Yes. Regular WhatsApp site photos and milestone sign-offs keep you updated clearly.",
      },
    ],
    related: [
      { label: "Villa Construction in Bangalore", href: "/villa-construction-in-bangalore" },
      { label: "House Construction in Devanahalli", href: "/house-construction-in-devanahalli" },
      { label: "Interior Designers in IVC Road", href: "/interior-designers-in-ivc-road" },
    ],
  },
  {
    service: "interior",
    place: "IVC Road",
    key: "ivc-road",
    badge: NORTH,
    image: "villaRoom",
    pitch: "villa & home interiors on IVC Road — kitchens, wardrobes and turnkey build.",
    subtitle: "Refined villa interiors delivered by a nearby Yelahanka design-and-build team.",
    intro:
      "Handover villas and custom homes along IVC Road feature generous living spaces, multiple bedrooms and large kitchens ideal for U-shaped or island layouts. ACIPL brings 3D design, off-site joinery and clean supervision straight up from Yelahanka.",
    context: {
      heading: "Cohesive finishes across multi-floor villas",
      body: [
        "We coordinate foyer partitions, double-height TV walls, staircases, modular kitchens, walk-in wardrobes and lighting inside one itemised quote.",
      ],
    },
    faqs: [
      {
        question: "Do you handle villa handovers on IVC Road?",
        answer: "Yes — we inspect service points first, revise 3D designs until approved, and execute end to end.",
      },
      {
        question: "Can we select PU, acrylic or veneer finishes?",
        answer: "Yes — physical finish samples are reviewed together before fabrication.",
      },
    ],
    related: [
      { label: "House Construction in IVC Road", href: "/house-construction-in-ivc-road" },
      { label: "Villa Interior Design in Bangalore", href: "/villa-interior-design-in-bangalore" },
      { label: "Interior Designers in Yelahanka", href: "/interior-designers-in-yelahanka" },
    ],
  },
  {
    service: "construction",
    place: "Rajanukunte",
    key: "rajanukunte",
    badge: NORTH,
    image: "villaWhite",
    pitch: "house & villa construction in Rajanukunte on Doddaballapur Road.",
    subtitle: "Independent houses, bungalows and farmhouses minutes north of Yelahanka.",
    intro:
      "Just north of Yelahanka along Doddaballapur Road, Rajanukunte offers larger plots, greenery and calmer residential layouts. ACIPL builds G+1/G+2 homes, villas and farmhouses here with transparent stage-wise contracts and direct supervision from Yelahanka New Town.",
    context: {
      heading: "Soil, water and setback planning outside dense city wards",
      body: [
        "We check soil depth, borewell/sump sizing, boundary drainage and local approval requirements upfront so construction stays smooth through monsoon and summer alike.",
      ],
    },
    faqs: [
      {
        question: "How far is Rajanukunte from your office?",
        answer: "It is a short drive north from our Yelahanka New Town office along Doddaballapur Road.",
      },
      {
        question: "Do you build farmhouses and compound walls too?",
        answer: "Yes — house construction, compound walls, sumps and full interiors are all covered.",
      },
    ],
    related: [
      { label: "House Construction in Doddaballapur", href: "/house-construction-in-doddaballapur" },
      { label: "Villa Construction in Yelahanka", href: "/villa-construction-in-yelahanka" },
      { label: "Interior Designers in Rajanukunte", href: "/interior-designers-in-rajanukunte" },
    ],
  },
  {
    service: "interior",
    place: "Rajanukunte",
    key: "rajanukunte",
    badge: NORTH,
    image: "livingTv",
    pitch: "home & villa interiors in Rajanukunte — factory-made kitchens & wardrobes.",
    subtitle: "Practical, lasting interiors for Rajanukunte villas, homes and apartments.",
    intro:
      "From gated villas to independent family homes along the Yelahanka–Rajanukunte stretch, ACIPL handles complete interior design, 3D visuals, modular manufacturing and installation with one nearby supervisor.",
    context: {
      heading: "Built cleanly for independent and weekend homes",
      body: [
        "Moisture-resistant BWP plywood, durable laminates and well-ventilated wardrobes keep homes fresh year round.",
      ],
    },
    faqs: [
      {
        question: "Do you offer free site visits in Rajanukunte?",
        answer: "Yes — being right down Doddaballapur Road makes measurements and follow-ups easy.",
      },
      {
        question: "Are quotes itemised?",
        answer: "Yes — every unit, material and hardware item is priced separately.",
      },
    ],
    related: [
      { label: "House Construction in Rajanukunte", href: "/house-construction-in-rajanukunte" },
      { label: "Interior Designers in Yelahanka", href: "/interior-designers-in-yelahanka" },
      { label: "Modular Kitchen in Yelahanka", href: "/modular-kitchen-in-yelahanka" },
    ],
  },
  {
    service: "construction",
    place: "Shettigere",
    key: "shettigere",
    badge: NORTH,
    image: "villaGarden",
    pitch: "house & villa construction in Shettigere near airport toll & Sadahalli.",
    subtitle: "Turnkey residential builds and villas right beside Kempegowda Airport.",
    intro:
      "Shettigere sits near the airport toll gate and Sadahalli junction, seeing steady demand for gated villa builds, independent homes and rental properties. Operating straight up Bellary Road from Yelahanka, ACIPL handles drawings, approvals support, construction and optional interiors.",
    context: {
      heading: "Coordinating height norms and site logistics",
      body: [
        "Being close to the airport flight path means checking applicable height limits and local authority norms early before locking floor counts.",
      ],
    },
    faqs: [
      {
        question: "Can you build both a villa shell and its interiors?",
        answer: "Yes — one design-and-build contract covers civil, MEP, finishing and modular interiors.",
      },
      {
        question: "How are materials verified?",
        answer: "Cement, steel, blocks, pipes and finishing specs are named clearly in the contract.",
      },
    ],
    related: [
      { label: "House Construction in Devanahalli", href: "/house-construction-in-devanahalli" },
      { label: "House Construction in Chikkajala", href: "/house-construction-in-chikkajala" },
      { label: "Interior Designers in Shettigere", href: "/interior-designers-in-shettigere" },
    ],
  },
  {
    service: "interior",
    place: "Shettigere",
    key: "shettigere",
    badge: NORTH,
    image: "bedroom",
    pitch: "home & apartment interiors in Shettigere near Sadahalli & airport road.",
    subtitle: "Complete flat and villa interiors delivered by our nearby Yelahanka team.",
    intro:
      "New residential towers and villas around Shettigere and Sadahalli rely on clean, well-supervised interiors without cross-city delays. ACIPL handles design, off-site modular production, lighting, ceilings and painting under one supervisor.",
    context: {
      heading: "Easy access for measurements and snag closure",
      body: [
        "Direct NH-44 connectivity from Yelahanka keeps design walkthroughs and post-install checks quick.",
      ],
    },
    faqs: [
      {
        question: "Do you handle new apartment handovers in Shettigere?",
        answer: "Yes — share your builder floor plan to start layouts and 3D views early.",
      },
      {
        question: "Do you include electrical and painting work?",
        answer: "Yes — executed by the same team so finishes align cleanly.",
      },
    ],
    related: [
      { label: "House Construction in Shettigere", href: "/house-construction-in-shettigere" },
      { label: "Interior Designers in Chikkajala", href: "/interior-designers-in-chikkajala" },
      { label: "Interior Designers in Devanahalli", href: "/interior-designers-in-devanahalli" },
    ],
  },
  {
    service: "interior",
    place: "Rachenahalli",
    key: "rachenahalli",
    badge: NORTH,
    image: "livingMarble",
    pitch: "home interiors in Rachenahalli near Manyata & Jakkur — 3D & turnkey.",
    subtitle: "Apartment and villa interiors beside Rachenahalli Lake and Manyata Tech Park.",
    intro:
      "Rachenahalli sits right between Jakkur, Thanisandra and Manyata Tech Park — minutes from our Yelahanka New Town office. ACIPL delivers full-home interiors for lakeside apartments and independent homes with clear itemised quotes.",
    context: {
      heading: "Fast supervision from our nearby Yelahanka base",
      body: [
        "Whether finishing a newly handed-over 3BHK or refreshing an older house, we align modular kitchens, wardrobes, ceilings and lighting cleanly under one supervisor.",
      ],
    },
    faqs: [
      {
        question: "Do you work with gated apartment societies near Rachenahalli Lake?",
        answer: "Yes — we follow association fit-out timings and manufacture cabinetry off site to cut dust and noise.",
      },
      {
        question: "Can we add a dedicated study or WFH desk?",
        answer: "Yes — custom desks with hidden wire management fit neatly into bedrooms or living alcoves.",
      },
    ],
    related: [
      { label: "Interior Designers in Jakkur", href: "/interior-designers-in-jakkur" },
      { label: "Interior Designers in Thanisandra", href: "/interior-designers-in-thanisandra" },
      { label: "Modular Kitchen in Rachenahalli", href: "/modular-kitchen-in-rachenahalli" },
    ],
  },
  {
    service: "kitchen",
    place: "Rachenahalli",
    key: "rachenahalli",
    badge: NORTH,
    image: "kitchenU",
    pitch: "modular kitchens in Rachenahalli — BWP ply, soft-close, Yelahanka team.",
    subtitle: "Factory-made modular kitchens installed cleanly across Rachenahalli.",
    intro:
      "ACIPL designs and installs L-shaped, parallel and U-shaped modular kitchens near Rachenahalli and Manyata Tech Park — measuring plumbing and chimney points carefully and quoting line by line.",
    context: {
      heading: "Smart vertical storage for apartment footprints",
      body: [
        "Full-height loft units, tall pantries and utility integration keep compact kitchens spacious and clutter-free.",
      ],
    },
    faqs: [
      {
        question: "Do you use boiling-water-resistant plywood under sinks?",
        answer: "Yes — BWP-grade plywood is specified for wet zones in your quote.",
      },
      {
        question: "Are site measurements free?",
        answer: "Yes — scheduled quickly from our nearby Yelahanka office.",
      },
    ],
    related: [
      { label: "Interior Designers in Rachenahalli", href: "/interior-designers-in-rachenahalli" },
      { label: "Modular Kitchen in Jakkur", href: "/modular-kitchen-in-jakkur" },
      { label: "Modular Kitchen in Thanisandra", href: "/modular-kitchen-in-thanisandra" },
    ],
  },
  {
    service: "construction",
    place: "Kannur",
    key: "kannur",
    badge: NORTH,
    image: "houseTimber",
    pitch: "house & villa construction in Kannur near Bagalur & Hennur Road.",
    subtitle: "Independent houses and villas on growing North-East Bangalore layouts.",
    intro:
      "Kannur lies along the fast-developing Bagalur–Hennur belt east of Jakkur and Yelahanka. ACIPL handles turnkey house and villa construction here — soil check, architectural/structural drawings, stage-wise billing and optional interiors.",
    context: {
      heading: "Checking local approvals and site access early",
      body: [
        "We verify road widths, approval authority, borewell/sump sizing and compound wall requirements before locking the estimate.",
      ],
    },
    faqs: [
      {
        question: "How far is Kannur from your Yelahanka office?",
        answer: "It is a short drive east from Yelahanka via Bagalur/Jakkur roads.",
      },
      {
        question: "Can you execute interiors right after construction?",
        answer: "Yes — civil and interior teams coordinate together under one contract.",
      },
    ],
    related: [
      { label: "House Construction in Bagalur", href: "/house-construction-in-bagalur" },
      { label: "House Construction in Hennur", href: "/house-construction-in-hennur" },
      { label: "Interior Designers in Kannur", href: "/interior-designers-in-kannur" },
    ],
  },
  {
    service: "interior",
    place: "Kannur",
    key: "kannur",
    badge: NORTH,
    image: "livingTv",
    pitch: "home & apartment interiors in Kannur near Bagalur & Hennur.",
    subtitle: "Complete apartment and villa interiors across Kannur and the Bagalur belt.",
    intro:
      "New residential towers and villa communities around Kannur and Hennur Main Road benefit from our nearby Yelahanka base — 3D designs, off-site modular kitchens and wardrobes, itemised quotes and clean installation.",
    context: {
      heading: "Practical finishes for busy young families",
      body: [
        "Durable laminates, generous wardrobes, foyer storage and moisture-proof kitchens keep everyday living tidy.",
      ],
    },
    faqs: [
      {
        question: "Can we start design from our builder floor plan?",
        answer: "Yes — plan early and verify exact measurements on site after possession.",
      },
      {
        question: "Do you handle ceilings, electrical and painting too?",
        answer: "Yes — run under one supervisor.",
      },
    ],
    related: [
      { label: "House Construction in Kannur", href: "/house-construction-in-kannur" },
      { label: "Interior Designers in Bagalur", href: "/interior-designers-in-bagalur" },
      { label: "Interior Designers in Hennur", href: "/interior-designers-in-hennur" },
    ],
  },
  {
    service: "interior",
    place: "Ganga Nagar",
    key: "ganga-nagar",
    badge: NORTH,
    image: "livingMarble",
    pitch: "home interiors in Ganga Nagar near Hebbal & RT Nagar — turnkey 3D.",
    subtitle: "Full-home interiors for independent houses and apartments in Ganga Nagar.",
    intro:
      "Sitting just south of Hebbal beside RT Nagar and CBI Road, Ganga Nagar is a classic residential area of independent family homes and builder floors. ACIPL delivers kitchens, wardrobes, pooja rooms, ceilings and lighting under one accountable team.",
    context: {
      heading: "Tailored storage for established family homes",
      body: [
        "We design durable, uncluttered interiors sized cleanly around older room proportions and multi-generational storage needs.",
      ],
    },
    faqs: [
      {
        question: "Do you handle single-floor interiors in Ganga Nagar?",
        answer: "Yes — individual floors, duplexes and full houses are all covered.",
      },
      {
        question: "Is the site visit free?",
        answer: "Yes — a quick drive south from our Yelahanka office.",
      },
    ],
    related: [
      { label: "Home Renovation in Ganga Nagar", href: "/home-renovation-in-ganga-nagar" },
      { label: "Interior Designers in RT Nagar", href: "/interior-designers-in-rt-nagar" },
      { label: "Home Interior Design in Hebbal", href: "/home-interior-design-in-hebbal" },
    ],
  },
  {
    service: "renovation",
    place: "Ganga Nagar",
    key: "ganga-nagar",
    badge: NORTH,
    image: "bathroom",
    pitch: "home renovation in Ganga Nagar — older houses, baths, kitchens & seepage.",
    subtitle: "Modernising established houses and flats across Ganga Nagar and CBI Road.",
    intro:
      "Many well-built Ganga Nagar homes need updated kitchens, waterproofed bathrooms, new wiring, flooring and exterior repainting. ACIPL handles the entire renovation under one supervisor and itemised quote.",
    context: {
      heading: "Solve hidden leaks and old wiring first",
      body: [
        "We trace seepage, test concealed plumbing stacks and check DB panels before new tiles and paint go up.",
      ],
    },
    faqs: [
      {
        question: "Can we stay home during room-by-room upgrades?",
        answer: "Often yes — we phase noisy and wet work carefully and clean up daily.",
      },
      {
        question: "Do you handle terrace waterproofing too?",
        answer: "Yes — cracks, slopes and parapet coving are repaired properly.",
      },
    ],
    related: [
      { label: "Interior Designers in Ganga Nagar", href: "/interior-designers-in-ganga-nagar" },
      { label: "House Construction in Ganga Nagar", href: "/house-construction-in-ganga-nagar" },
      { label: "Home Renovation in RT Nagar", href: "/home-renovation-in-rt-nagar" },
    ],
  },
  {
    service: "construction",
    place: "Ganga Nagar",
    key: "ganga-nagar",
    badge: NORTH,
    image: "houseFourStorey",
    pitch: "house construction & rebuilds in Ganga Nagar near Hebbal & RT Nagar.",
    subtitle: "Turnkey house rebuilds, duplexes and rental floors in Ganga Nagar.",
    intro:
      "Older plots around Ganga Nagar offer prime connectivity between Hebbal and central Bangalore. ACIPL manages demolition planning, architectural/structural drawings, approvals support, construction and optional interiors under one contract.",
    context: {
      heading: "Working carefully inside narrow established lanes",
      body: [
        "We plan material staging, debris clearance and neighbour-wall protection carefully so construction runs smoothly.",
      ],
    },
    faqs: [
      {
        question: "Do you handle demolition and rebuild together?",
        answer: "Yes — from old house clearing through foundation, structure, finishing and interiors.",
      },
      {
        question: "Can you build a duplex with rental floors?",
        answer: "Yes — subject to plot size, road width and local bylaws.",
      },
    ],
    related: [
      { label: "Old House Demolition and Rebuild in Bangalore", href: "/old-house-demolition-and-rebuild-in-bangalore" },
      { label: "House Construction in RT Nagar", href: "/house-construction-in-rt-nagar" },
      { label: "Turnkey Construction in Hebbal", href: "/turnkey-construction-in-hebbal" },
    ],
  },

  // -------------------------------------------------------------------------
  // East Bangalore micro-localities: Doddanekundi, Kalkere, TC Palya
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Doddanekundi",
    key: "doddanekundi",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Doddanekundi near ORR & Marathahalli — 3D & turnkey.",
    subtitle: "Apartment and independent-home interiors around Doddanekundi and ORR.",
    intro:
      "Doddanekundi sits right between Marathahalli, Mahadevapura and Outer Ring Road, serving thousands of IT professionals in gated apartments and builder floors. ACIPL delivers complete turnkey interiors with itemised quotes and factory-made units.",
    context: {
      heading: "Clean off-site production for apartment blocks",
      body: [
        "Kitchens, wardrobes, TV walls and study units are made off site so on-site work stays compact and society-compliant.",
      ],
    },
    faqs: [
      {
        question: "Do you handle 2BHK and 3BHK flat packages here?",
        answer: "Yes — every room is quoted separately so you can customise scope transparently.",
      },
      {
        question: "Do you offer office interiors nearby too?",
        answer: "Yes — see our Doddanekundi and ORR office fit-out pages.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Doddanekundi", href: "/office-interior-designers-in-doddanekundi" },
      { label: "Interior Designers in Mahadevapura", href: "/interior-designers-in-mahadevapura" },
      { label: "Interior Designers in Marathahalli", href: "/interior-designers-in-marathahalli" },
    ],
  },
  {
    service: "office",
    place: "Doddanekundi",
    key: "doddanekundi",
    badge: CITY,
    image: "officeOpen",
    pitch: "office fit-outs in Doddanekundi & ORR — cabins, workstations & MEP.",
    subtitle: "Corporate workspace interiors along the Doddanekundi–ORR tech corridor.",
    intro:
      "Surrounding tech parks and commercial floors along Doddanekundi and Outer Ring Road rely on clean, acoustic, scalable office fit-outs. ACIPL executes space plans, glass cabins, workstations, electrical, data cabling and ceilings under one BOQ.",
    context: {
      heading: "Coordinating landlord approvals and off-hours execution",
      body: [
        "We prepare drawings for building sign-off and schedule noisy drilling or cabling inside allowed night/weekend hours.",
      ],
    },
    faqs: [
      {
        question: "Do you supply workstations and meeting furniture?",
        answer: "Yes — supplied within the same contract and BOQ.",
      },
      {
        question: "Can you refurbish an existing leased office?",
        answer: "Yes — we reuse sound existing services and upgrade what your team needs.",
      },
    ],
    related: [
      { label: "Office Interior Designers in Outer Ring Road", href: "/office-interior-designers-in-outer-ring-road" },
      { label: "Office Interior Designers in Mahadevapura", href: "/office-interior-designers-in-mahadevapura" },
      { label: "Office Interior Designers in Marathahalli", href: "/office-interior-designers-in-marathahalli" },
    ],
  },
  {
    service: "interior",
    place: "Kalkere",
    key: "kalkere",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Kalkere near Horamavu & Ramamurthy Nagar.",
    subtitle: "Full-home interiors for Kalkere apartments, row houses and independent homes.",
    intro:
      "Kalkere connects Horamavu, Ramamurthy Nagar and KR Puram, with steady growth in independent houses and mid-rise apartments. ACIPL delivers kitchens, wardrobes, pooja rooms, ceilings and painting under one itemised quote.",
    context: {
      heading: "Durable materials for everyday family living",
      body: [
        "BWP plywood under sinks, machine edge-banding and matte laminates keep interiors fresh through heavy daily use.",
      ],
    },
    faqs: [
      {
        question: "Do you handle interiors for newly constructed independent houses?",
        answer: "Yes — from full kitchen and wardrobes through electrical lighting and painting.",
      },
      {
        question: "Are 3D designs included?",
        answer: "Yes — shown and revised before production starts.",
      },
    ],
    related: [
      { label: "House Construction in Kalkere", href: "/house-construction-in-kalkere" },
      { label: "Interior Designers in Horamavu", href: "/interior-designers-in-horamavu" },
      { label: "Interior Designers in Ramamurthy Nagar", href: "/interior-designers-in-ramamurthy-nagar" },
    ],
  },
  {
    service: "construction",
    place: "Kalkere",
    key: "kalkere",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction in Kalkere near Horamavu — duplexes & rental homes.",
    subtitle: "Turnkey plot-to-handover house construction across Kalkere.",
    intro:
      "Plot owners in Kalkere building independent houses, duplexes or rental floors get drawings, named material specifications, stage-wise billing and optional in-house interiors under one contract with ACIPL.",
    context: {
      heading: "Planning parking, setbacks and water storage properly",
      body: [
        "We check road widths, soil conditions, sump capacity and local approval rules before drawing final plans.",
      ],
    },
    faqs: [
      {
        question: "Can you build duplex + rental layouts in Kalkere?",
        answer: "Yes — subject to plot size and applicable bylaws.",
      },
      {
        question: "Do you handle both civil and interiors?",
        answer: "Yes — coordinated cleanly from one team.",
      },
    ],
    related: [
      { label: "House Construction in Horamavu", href: "/house-construction-in-horamavu" },
      { label: "House Construction in Ramamurthy Nagar", href: "/house-construction-in-ramamurthy-nagar" },
      { label: "Interior Designers in Kalkere", href: "/interior-designers-in-kalkere" },
    ],
  },
  {
    service: "interior",
    place: "TC Palya",
    key: "tc-palya",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in TC Palya near KR Puram — kitchens, wardrobes & 3D.",
    subtitle: "Practical residential interiors across Thambu Chetty Palya and KR Puram.",
    intro:
      "Thambu Chetty Palya (TC Palya) combines independent family houses with affordable gated apartments off KR Puram and Old Madras Road. ACIPL executes complete interiors with transparent itemised quotes and factory-made units.",
    context: {
      heading: "Maximum storage without cluttering compact rooms",
      body: [
        "Floor-to-ceiling wardrobes, sliding doors, smart foyer units and BWP-plywood kitchens suit busy family flats and houses cleanly.",
      ],
    },
    faqs: [
      {
        question: "Do you handle modular kitchens on their own too?",
        answer: "Yes — standalone kitchens, wardrobes or full-home scopes are welcome.",
      },
      {
        question: "Is the site visit free in TC Palya?",
        answer: "Yes — no obligation.",
      },
    ],
    related: [
      { label: "House Construction in TC Palya", href: "/house-construction-in-tc-palya" },
      { label: "Interior Designers in KR Puram", href: "/interior-designers-in-kr-puram" },
      { label: "Interior Designers in Ramamurthy Nagar", href: "/interior-designers-in-ramamurthy-nagar" },
    ],
  },
  {
    service: "construction",
    place: "TC Palya",
    key: "tc-palya",
    badge: CITY,
    image: "houseFourStorey",
    pitch: "house construction in TC Palya near KR Puram — drawings to handover.",
    subtitle: "Independent houses, duplexes and rental buildings across TC Palya.",
    intro:
      "ACIPL constructs independent homes and multi-floor rental buildings in TC Palya with clear contract material specifications, stage-wise payment milestones and optional turnkey interiors.",
    context: {
      heading: "Built cleanly around East Bangalore residential lanes",
      body: [
        "We coordinate soil testing, setbacks, drainage, water storage and structural supervision carefully from excavation to handover.",
      ],
    },
    faqs: [
      {
        question: "Do you provide architectural and structural drawings?",
        answer: "Yes — prepared in-house before site work begins.",
      },
      {
        question: "Are payments milestone-based?",
        answer: "Yes — linked strictly to completed construction stages.",
      },
    ],
    related: [
      { label: "House Construction in KR Puram", href: "/house-construction-in-kr-puram" },
      { label: "Interior Designers in TC Palya", href: "/interior-designers-in-tc-palya" },
      { label: "Rental Building Construction in Bangalore", href: "/rental-building-construction-in-bangalore" },
    ],
  },

  // -------------------------------------------------------------------------
  // South & Electronic City corridor: Kudlu Gate, Singasandra, Arekere, Bilekahalli, Gottigere
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Kudlu Gate",
    key: "kudlu-gate",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Kudlu Gate near HSR & Hosur Road — 3D & turnkey.",
    subtitle: "Apartment and house interiors around Kudlu Gate, Harlur and Hosur Road.",
    intro:
      "Kudlu Gate links HSR Layout, Bommanahalli and Electronic City along Hosur Road, packed with modern apartment complexes. ACIPL delivers full-home interiors — kitchens, wardrobes, TV walls, ceilings and painting — with itemised quotes.",
    context: {
      heading: "Built cleanly off site for high-rise fit-outs",
      body: [
        "Off-site modular manufacturing cuts site dust and helps finish within society working-hour windows.",
      ],
    },
    faqs: [
      {
        question: "Do you handle new apartment handovers near Kudlu Gate?",
        answer: "Yes — share your builder floor plan to start design and budgeting early.",
      },
      {
        question: "Do you offer office interiors nearby?",
        answer: "Yes — we fit out offices along Hosur Road and Electronic City too.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Kudlu Gate", href: "/modular-kitchen-in-kudlu-gate" },
      { label: "Office Interior Designers in Kudlu Gate", href: "/office-interior-designers-in-kudlu-gate" },
      { label: "Interior Designers in HSR Layout", href: "/interior-designers-in-hsr-layout-bangalore" },
    ],
  },
  {
    service: "kitchen",
    place: "Kudlu Gate",
    key: "kudlu-gate",
    badge: CITY,
    image: "kitchenParallel",
    pitch: "modular kitchens in Kudlu Gate — BWP ply, soft-close, itemised quote.",
    subtitle: "Custom modular kitchens tailored for Kudlu Gate apartments and homes.",
    intro:
      "ACIPL designs and installs moisture-resistant modular kitchens across Kudlu Gate, pairing BWP plywood sink carcasses with durable laminate, acrylic or PU shutters.",
    context: {
      heading: "Smart storage for compact high-rise kitchens",
      body: [
        "We maximise vertical walls with tall pantries and loft banks while integrating appliances and utility counters neatly.",
      ],
    },
    faqs: [
      {
        question: "Do you handle chimney, hob and dishwasher provisions?",
        answer: "Yes — electrical points and cut-outs are sized to your exact appliance models.",
      },
      {
        question: "Is the quote itemised per cabinet?",
        answer: "Yes — every unit and finish is priced clearly.",
      },
    ],
    related: [
      { label: "Interior Designers in Kudlu Gate", href: "/interior-designers-in-kudlu-gate" },
      { label: "Modular Kitchen in HSR Layout", href: "/modular-kitchen-in-hsr-layout" },
      { label: "Modular Kitchen in Bommanahalli", href: "/modular-kitchen-in-bommanahalli" },
    ],
  },
  {
    service: "office",
    place: "Kudlu Gate",
    key: "kudlu-gate",
    badge: CITY,
    image: "officeWorkspace",
    pitch: "office fit-outs in Kudlu Gate & Hosur Road — cabins, workstations & MEP.",
    subtitle: "Turnkey commercial and tech office interiors around Kudlu Gate and Hosur Road.",
    intro:
      "Commercial buildings along Hosur Road near Kudlu Gate host growing startups, logistics offices and service firms. ACIPL executes full fit-outs — workstations, glass cabins, meeting rooms, electrical, data cabling and ceilings — under one BOQ.",
    context: {
      heading: "Practical layouts built around headcount and budget",
      body: [
        "We balance open seating with acoustic meeting rooms and durable finishes inside a clear itemised bill of quantities.",
      ],
    },
    faqs: [
      {
        question: "Can you supply workstations and chairs/tables?",
        answer: "Yes — workstations, storage and conference tables are part of our range.",
      },
      {
        question: "Do you work weekends in occupied offices?",
        answer: "Yes — noisy work is scheduled inside building-approved off-hours.",
      },
    ],
    related: [
      { label: "Office Interior Design in Electronic City", href: "/office-interior-design-in-electronic-city" },
      { label: "Office Interior Designers in HSR Layout", href: "/office-interior-designers-in-hsr-layout" },
      { label: "Interior Designers in Kudlu Gate", href: "/interior-designers-in-kudlu-gate" },
    ],
  },
  {
    service: "construction",
    place: "Singasandra",
    key: "singasandra",
    badge: CITY,
    image: "houseFourStorey",
    pitch: "house & PG construction in Singasandra near Hosur Road & Electronic City.",
    subtitle: "Independent houses, duplexes and rental/PG buildings across Singasandra.",
    intro:
      "Sitting just off Hosur Road near Electronic City and Kudlu Gate, Singasandra sees strong demand for both family houses and high-yield rental/PG buildings. ACIPL manages drawings, stage-wise construction and optional interiors under one contract.",
    context: {
      heading: "Durable engineering for owner and rental plots",
      body: [
        "Proper bathroom waterproofing, accessible plumbing shafts, individual meters and well-planned parking protect rental value long term.",
      ],
    },
    faqs: [
      {
        question: "Do you construct PG or rental buildings in Singasandra?",
        answer: "Yes — subject to applicable plot bylaws, road width and setback rules.",
      },
      {
        question: "Are materials specified upfront?",
        answer: "Yes — brands and grades are written clearly into the contract.",
      },
    ],
    related: [
      { label: "PG Building Construction in Bangalore", href: "/pg-building-construction-in-bangalore" },
      { label: "House Construction in Bommanahalli", href: "/house-construction-in-bommanahalli" },
      { label: "Interior Designers in Singasandra", href: "/interior-designers-in-singasandra" },
    ],
  },
  {
    service: "interior",
    place: "Singasandra",
    key: "singasandra",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Singasandra — apartments, villas & turnkey packages.",
    subtitle: "Custom apartment and house interiors along Singasandra and Hosur Road.",
    intro:
      "ACIPL designs and installs full-home interiors across Singasandra — modular kitchens, wardrobes, TV units, ceilings and painting — with clear itemised pricing and off-site fabrication.",
    context: {
      heading: "Practical finishes for families and rental flats",
      body: [
        "We tailor material specs honestly to whether you are setting up your own home or a durable rental apartment.",
      ],
    },
    faqs: [
      {
        question: "Do you provide 3D views before production?",
        answer: "Yes — layouts and 3D views are approved before fabrication begins.",
      },
      {
        question: "Do you handle painting and electrical too?",
        answer: "Yes — under the same supervisor.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Singasandra", href: "/modular-kitchen-in-singasandra" },
      { label: "House Construction in Singasandra", href: "/house-construction-in-singasandra" },
      { label: "Interior Designers in Electronic City", href: "/interior-designers-in-electronic-city" },
    ],
  },
  {
    service: "kitchen",
    place: "Singasandra",
    key: "singasandra",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Singasandra — BWP plywood, soft-close, itemised quote.",
    subtitle: "Factory-made modular kitchens installed cleanly across Singasandra.",
    intro:
      "We measure exact site service points, design around your cooking habits, build cabinets off site with BWP-grade sink carcasses and install neatly across Singasandra apartments and houses.",
    context: {
      heading: "Clear cabinet-by-cabinet costing",
      body: [
        "Every shutter, drawer channel and accessory is priced transparently so you can adjust scope easily.",
      ],
    },
    faqs: [
      {
        question: "Do you install utility counters too?",
        answer: "Yes — matching waterproof cabinets for washing machines and storage.",
      },
      {
        question: "Which finishes are available?",
        answer: "Laminate, acrylic and PU finishes with physical swatches reviewed during consultation.",
      },
    ],
    related: [
      { label: "Interior Designers in Singasandra", href: "/interior-designers-in-singasandra" },
      { label: "Modular Kitchen in Electronic City", href: "/modular-kitchen-in-electronic-city" },
      { label: "Modular Kitchen in Begur", href: "/modular-kitchen-in-begur" },
    ],
  },
  {
    service: "interior",
    place: "Arekere",
    key: "arekere",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in Arekere on Bannerghatta Road — 3D & turnkey execution.",
    subtitle: "Complete apartment and house interiors across Arekere and Bannerghatta Road.",
    intro:
      "Arekere hosts established apartments, gated townships and independent homes right off Bannerghatta Road. ACIPL handles complete turnkey interiors — kitchens, wardrobes, TV walls, pooja rooms, ceilings and lighting — with itemised quotes.",
    context: {
      heading: "Tidy execution inside established townships",
      body: [
        "Factory-made cabinetry keeps noise and dust down while meeting society working-hour rules.",
      ],
    },
    faqs: [
      {
        question: "Do you handle resale apartment makeovers in Arekere?",
        answer: "Yes — both fresh handover interiors and full renovation/remodel scopes.",
      },
      {
        question: "Are quotes itemised?",
        answer: "Yes — room by room and unit by unit.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Arekere", href: "/modular-kitchen-in-arekere" },
      { label: "Home Renovation in Arekere", href: "/home-renovation-in-arekere" },
      { label: "Interior Designers in Bannerghatta Road", href: "/interior-designers-in-bannerghatta-road" },
    ],
  },
  {
    service: "kitchen",
    place: "Arekere",
    key: "arekere",
    badge: CITY,
    image: "kitchenParallel",
    pitch: "modular kitchens in Arekere — BWP ply, soft-close, Bannerghatta Road.",
    subtitle: "Custom modular kitchens crafted for Arekere apartments and houses.",
    intro:
      "From replacing dated builder platforms to fitting fresh L-shaped and parallel layouts in Arekere flats, ACIPL delivers factory-made modular kitchens with transparent cabinet-wise quotes.",
    context: {
      heading: "Built for everyday Indian cooking",
      body: [
        "BWP plywood around sinks, chimney duct planning and soft-close drawers keep busy kitchens effortless.",
      ],
    },
    faqs: [
      {
        question: "Can you redo plumbing and dado tiles too?",
        answer: "Yes — civil, plumbing, tiling and carpentry run under one team.",
      },
      {
        question: "Do you offer laminate and acrylic finishes?",
        answer: "Yes — samples are brought for comparison.",
      },
    ],
    related: [
      { label: "Interior Designers in Arekere", href: "/interior-designers-in-arekere" },
      { label: "Modular Kitchen in Hulimavu", href: "/modular-kitchen-in-hulimavu" },
      { label: "Modular Kitchen in Bannerghatta Road", href: "/modular-kitchen-in-bannerghatta-road" },
    ],
  },
  {
    service: "renovation",
    place: "Arekere",
    key: "arekere",
    badge: CITY,
    image: "bathroom",
    pitch: "home renovation in Arekere — bathrooms, kitchens, flooring & seepage.",
    subtitle: "Upgrading resale flats and houses across Arekere and Bannerghatta Road.",
    intro:
      "ACIPL handles complete home renovations in Arekere — bathroom waterproofing, plumbing updates, kitchen replacement, rewiring, flooring and fresh painting — coordinated under one supervisor.",
    context: {
      heading: "Inspecting hidden leaks before finishes begin",
      body: [
        "We diagnose traps, pipes and damp walls first so repairs solve root causes instead of masking them.",
      ],
    },
    faqs: [
      {
        question: "Can you work inside occupied apartment societies?",
        answer: "Yes — phased cleanly within association timing rules.",
      },
      {
        question: "Do you handle glass shower partitions?",
        answer: "Yes — included as part of bathroom renovations.",
      },
    ],
    related: [
      { label: "Interior Designers in Arekere", href: "/interior-designers-in-arekere" },
      { label: "Home Renovation in JP Nagar", href: "/home-renovation-in-jp-nagar" },
      { label: "Home Renovation in Bannerghatta Road", href: "/home-renovation-in-bannerghatta-road" },
    ],
  },
  {
    service: "interior",
    place: "Bilekahalli",
    key: "bilekahalli",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Bilekahalli near BTM & Bannerghatta Road — turnkey.",
    subtitle: "Complete apartment and house interiors across Bilekahalli.",
    intro:
      "Situated between BTM Layout, JP Nagar and Bannerghatta Road, Bilekahalli blends established independent homes with busy apartment complexes. ACIPL delivers turnkey interiors with 3D visuals and transparent itemised quotes.",
    context: {
      heading: "Space-smart planning for urban flats and homes",
      body: [
        "Sliding wardrobes, neat foyer units and modular kitchens maximise usable space without crowding rooms.",
      ],
    },
    faqs: [
      {
        question: "Do you handle single-room upgrades too?",
        answer: "Yes — modular kitchens, wardrobes or full-home scopes are all welcome.",
      },
      {
        question: "Is the initial site visit free?",
        answer: "Yes — no obligation.",
      },
    ],
    related: [
      { label: "House Construction in Bilekahalli", href: "/house-construction-in-bilekahalli" },
      { label: "Interior Designers in BTM Layout", href: "/interior-designers-in-btm-layout" },
      { label: "Interior Designers in Bannerghatta Road", href: "/interior-designers-in-bannerghatta-road" },
    ],
  },
  {
    service: "construction",
    place: "Bilekahalli",
    key: "bilekahalli",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction & rebuilds in Bilekahalli — duplexes & rental floors.",
    subtitle: "Turnkey house construction and demolition-rebuilds across Bilekahalli.",
    intro:
      "High residential and rental demand makes Bilekahalli plots ideal for modern duplexes or mixed owner-and-rental buildings. ACIPL manages drawings, approvals support, stage-wise construction and optional interiors under one contract.",
    context: {
      heading: "Careful execution in busy South Bangalore lanes",
      body: [
        "We coordinate boundary safety, staging and clean debris management from excavation through finishing.",
      ],
    },
    faqs: [
      {
        question: "Do you handle old house demolition and rebuild?",
        answer: "Yes — end to end from clearing to keys.",
      },
      {
        question: "Are materials named in the contract?",
        answer: "Yes — brands and grades are specified clearly upfront.",
      },
    ],
    related: [
      { label: "House Construction in BTM Layout", href: "/house-construction-in-btm-layout" },
      { label: "House Construction in Bannerghatta Road", href: "/house-construction-in-bannerghatta-road" },
      { label: "Interior Designers in Bilekahalli", href: "/interior-designers-in-bilekahalli" },
    ],
  },
  {
    service: "construction",
    place: "Gottigere",
    key: "gottigere",
    badge: CITY,
    image: "villaRoof",
    pitch: "house & villa construction in Gottigere on Bannerghatta Road.",
    subtitle: "Turnkey independent homes and villas around Gottigere and NICE Road.",
    intro:
      "Gottigere along southern Bannerghatta Road attracts families building independent homes and villas on quieter residential layouts. ACIPL manages drawings, soil tests, stage-wise construction and optional turnkey interiors.",
    context: {
      heading: "Checking setbacks, water and access early",
      body: [
        "We inspect borewell/sump sizing, drainage slopes and applicable approval requirements before finalising drawings.",
      ],
    },
    faqs: [
      {
        question: "Do you handle both house construction and interiors?",
        answer: "Yes — coordinated smoothly under one team.",
      },
      {
        question: "How are payments structured?",
        answer: "Payments are tied to completed construction stages stated in the contract.",
      },
    ],
    related: [
      { label: "House Construction in Bannerghatta Road", href: "/house-construction-in-bannerghatta-road" },
      { label: "House Construction in Hulimavu", href: "/house-construction-in-hulimavu" },
      { label: "Interior Designers in Gottigere", href: "/interior-designers-in-gottigere" },
    ],
  },
  {
    service: "interior",
    place: "Gottigere",
    key: "gottigere",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Gottigere — apartments, villas & modular kitchens.",
    subtitle: "Complete residential interiors across Gottigere and Bannerghatta Road.",
    intro:
      "New gated apartments and independent houses around Gottigere rely on crisp, durable interiors built off site. ACIPL handles 3D design, modular kitchens, wardrobes, ceilings, electrical and painting under one itemised quote.",
    context: {
      heading: "Consistent finishes across every room",
      body: [
        "One team aligns laminates, lighting, hardware and paint smoothly from foyer to bedrooms.",
      ],
    },
    faqs: [
      {
        question: "Do you show 3D designs before fabrication?",
        answer: "Yes — revised until signed off.",
      },
      {
        question: "Can we customise kitchen hardware?",
        answer: "Yes — every hinge, channel and basket is specified line by line.",
      },
    ],
    related: [
      { label: "House Construction in Gottigere", href: "/house-construction-in-gottigere" },
      { label: "Interior Designers in Hulimavu", href: "/interior-designers-in-hulimavu" },
      { label: "Interior Designers in Bannerghatta Road", href: "/interior-designers-in-bannerghatta-road" },
    ],
  },

  // -------------------------------------------------------------------------
  // Kanakapura Road belt: Konanakunte, Anjanapura, Subramanyapura
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Konanakunte",
    key: "konanakunte",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in Konanakunte near Kanakapura Road metro — 3D & turnkey.",
    subtitle: "Full-home apartment and house interiors across Konanakunte.",
    intro:
      "Connected by the Green Line metro and Kanakapura Road, Konanakunte hosts large apartment townships alongside established family homes. ACIPL delivers complete turnkey interiors with transparent itemised quotes.",
    context: {
      heading: "Tidy off-site build for metro-corridor societies",
      body: [
        "Modular cabinetry fabricated off site keeps fit-out clean and respects society working hours.",
      ],
    },
    faqs: [
      {
        question: "Do you cover apartments near Konanakunte Cross?",
        answer: "Yes — across Konanakunte, Kanakapura Road and JP Nagar.",
      },
      {
        question: "Do you handle painting and electrical?",
        answer: "Yes — part of the same turnkey contract.",
      },
    ],
    related: [
      { label: "Modular Kitchen in Konanakunte", href: "/modular-kitchen-in-konanakunte" },
      { label: "House Construction in Konanakunte", href: "/house-construction-in-konanakunte" },
      { label: "Interior Designers in Kanakapura Road", href: "/interior-designers-in-kanakapura-road" },
    ],
  },
  {
    service: "kitchen",
    place: "Konanakunte",
    key: "konanakunte",
    badge: CITY,
    image: "kitchenU",
    pitch: "modular kitchens in Konanakunte — BWP ply, soft-close, itemised BOQ.",
    subtitle: "Practical modular kitchens built cleanly for Konanakunte homes.",
    intro:
      "ACIPL designs, produces off site and installs L-shaped, parallel and U-shaped modular kitchens across Konanakunte with clear cabinet-by-cabinet pricing.",
    context: {
      heading: "Moisture-proof carcasses and tidy utilities",
      body: [
        "BWP plywood under sinks, sealed edge-banding and matching utility storage keep daily cooking organised.",
      ],
    },
    faqs: [
      {
        question: "Can you redo countertops and backsplash tiles?",
        answer: "Yes — handled together by our own team.",
      },
      {
        question: "Do you offer laminate, acrylic and PU?",
        answer: "Yes — swatches brought during measurement.",
      },
    ],
    related: [
      { label: "Interior Designers in Konanakunte", href: "/interior-designers-in-konanakunte" },
      { label: "Modular Kitchen in Kanakapura Road", href: "/modular-kitchen-in-kanakapura-road" },
      { label: "Modular Kitchen in JP Nagar", href: "/modular-kitchen-in-jp-nagar" },
    ],
  },
  {
    service: "construction",
    place: "Konanakunte",
    key: "konanakunte",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction in Konanakunte & Kanakapura Road — turnkey build.",
    subtitle: "Independent houses, duplexes and rental buildings in Konanakunte.",
    intro:
      "Plot owners in Konanakunte get architectural/structural drawings, contract-specified materials, stage-wise billing and optional in-house interiors under one team with ACIPL.",
    context: {
      heading: "Clear planning from soil check to handover",
      body: [
        "We check bylaws, setbacks, parking and future floor requirements upfront before drafting final drawings.",
      ],
    },
    faqs: [
      {
        question: "Do you handle demolition and rebuilds?",
        answer: "Yes — end to end.",
      },
      {
        question: "Can interiors be included?",
        answer: "Yes — civil and interiors stay aligned under one contract.",
      },
    ],
    related: [
      { label: "House Construction in Kanakapura Road", href: "/house-construction-in-kanakapura-road" },
      { label: "House Construction in JP Nagar", href: "/house-construction-in-jp-nagar" },
      { label: "Interior Designers in Konanakunte", href: "/interior-designers-in-konanakunte" },
    ],
  },
  {
    service: "construction",
    place: "Anjanapura",
    key: "anjanapura",
    badge: CITY,
    image: "villaWhite",
    pitch: "house construction in Anjanapura BDA Layout — 30x40, 40x60 & duplexes.",
    subtitle: "Turnkey house and duplex construction across Anjanapura BDA Layout.",
    intro:
      "Anjanapura BDA Layout is one of South Bangalore's most active residential construction pockets, full of clean 30x40, 20x30 and 40x60 sites. ACIPL delivers plot-to-keys construction with named material specifications and stage-wise billing.",
    context: {
      heading: "Engineered for standard BDA residential sites",
      body: [
        "We plan daylight courts, Vastu layouts where requested, car parking, rainwater sumps and future-ready columns before breaking ground.",
      ],
    },
    faqs: [
      {
        question: "Do you build on 30x40 and 40x60 BDA plots?",
        answer: "Yes — custom G+1, G+2 duplexes and rental-mix designs tailored to your plot.",
      },
      {
        question: "Do you handle interiors too?",
        answer: "Yes — kitchens, wardrobes, lighting and painting under the same team.",
      },
    ],
    related: [
      { label: "30x40 House Construction in Bangalore", href: "/30x40-house-construction-in-bangalore" },
      { label: "40x60 House Construction in Bangalore", href: "/40x60-house-construction-in-bangalore" },
      { label: "Interior Designers in Anjanapura", href: "/interior-designers-in-anjanapura" },
    ],
  },
  {
    service: "interior",
    place: "Anjanapura",
    key: "anjanapura",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Anjanapura — new houses, duplexes & modular kitchens.",
    subtitle: "Complete residential interiors for Anjanapura homes and apartments.",
    intro:
      "Newly built houses across Anjanapura BDA Layout need cohesive kitchens, wardrobes, pooja rooms, TV walls, ceilings and lighting. ACIPL delivers clean, itemised turnkey interiors from 3D concept to handover.",
    context: {
      heading: "Practical finishes for long-term family living",
      body: [
        "BWP plywood in wet zones, crisp factory edge-banding and soft-close hardware stand up reliably to daily use.",
      ],
    },
    faqs: [
      {
        question: "When should we engage interior designers during house construction?",
        answer: "Ideally before electrical conduits and plumbing points close, so switches and lighting match furniture cleanly.",
      },
      {
        question: "Are quotes itemised?",
        answer: "Yes — unit by unit.",
      },
    ],
    related: [
      { label: "House Construction in Anjanapura", href: "/house-construction-in-anjanapura" },
      { label: "Interior Designers in Kanakapura Road", href: "/interior-designers-in-kanakapura-road" },
      { label: "Interior Designers in Uttarahalli", href: "/interior-designers-in-uttarahalli" },
    ],
  },
  {
    service: "construction",
    place: "Subramanyapura",
    key: "subramanyapura",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction in Subramanyapura — duplexes, rentals & turnkey build.",
    subtitle: "Independent homes and multi-floor builds across Subramanyapura and Uttarahalli.",
    intro:
      "Subramanyapura pairs calm South Bangalore residential streets with steady plot redevelopment. ACIPL handles drawings, approvals support, stage-wise construction and optional interiors under one accountable contract.",
    context: {
      heading: "Clear specifications from foundation to paint",
      body: [
        "Every cement, steel, block, plumbing and electrical brand is named in the contract before site work starts.",
      ],
    },
    faqs: [
      {
        question: "Do you handle ground + rental + owner duplex plans?",
        answer: "Yes — with separate stairs, metering and privacy planning.",
      },
      {
        question: "Can we supervise progress remotely?",
        answer: "Yes — regular site photos and stage sign-offs keep you updated.",
      },
    ],
    related: [
      { label: "House Construction in Uttarahalli", href: "/house-construction-in-uttarahalli" },
      { label: "House Construction in Padmanabhanagar", href: "/house-construction-in-padmanabhanagar" },
      { label: "Interior Designers in Subramanyapura", href: "/interior-designers-in-subramanyapura" },
    ],
  },
  {
    service: "interior",
    place: "Subramanyapura",
    key: "subramanyapura",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Subramanyapura — apartments, houses & modular kitchens.",
    subtitle: "Complete residential interiors across Subramanyapura and Uttarahalli.",
    intro:
      "ACIPL delivers turnkey interiors for independent houses and apartments across Subramanyapura — 3D designs, factory-made modular kitchens and wardrobes, ceilings, electrical and painting under one supervisor.",
    context: {
      heading: "Thoughtful storage for multi-generational homes",
      body: [
        "Pooja rooms, deep wardrobes, easy-care kitchens and uncluttered living spaces keep daily family life smooth.",
      ],
    },
    faqs: [
      {
        question: "Do you handle older home renovations here too?",
        answer: "Yes — kitchens, bathrooms, waterproofing and rewiring are part of our scope.",
      },
      {
        question: "Is the site visit free?",
        answer: "Yes — no obligation.",
      },
    ],
    related: [
      { label: "House Construction in Subramanyapura", href: "/house-construction-in-subramanyapura" },
      { label: "Interior Designers in Uttarahalli", href: "/interior-designers-in-uttarahalli" },
      { label: "Interior Designers in Kumaraswamy Layout", href: "/interior-designers-in-kumaraswamy-layout" },
    ],
  },

  // -------------------------------------------------------------------------
  // West & North-West Bangalore: Mahalakshmipuram, Chandra Layout, Ullal, Chikkabanavara, Nagasandra, Bommasandra
  // -------------------------------------------------------------------------
  {
    service: "interior",
    place: "Mahalakshmipuram",
    key: "mahalakshmipuram",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in Mahalakshmipuram — houses, flats & modular kitchens.",
    subtitle: "Refined residential interiors across Mahalakshmipuram and West of Chord Road.",
    intro:
      "Mahalakshmipuram is a well-established West Bangalore neighbourhood of independent family houses and classic apartments near Rajajinagar. ACIPL delivers full-home interiors with 3D views, factory-built cabinetry and itemised quotes.",
    context: {
      heading: "Blending traditional home warmth with modern storage",
      body: [
        "Pooja units, generous modular kitchens, tall wardrobes and clean lighting suit multi-generational homes beautifully.",
      ],
    },
    faqs: [
      {
        question: "Do you work on older homes as well as new flats?",
        answer: "Yes — full interiors and targeted renovations are both covered.",
      },
      {
        question: "Are quotes detailed line by line?",
        answer: "Yes — every unit and finish is priced clearly.",
      },
    ],
    related: [
      { label: "Home Renovation in Mahalakshmipuram", href: "/home-renovation-in-mahalakshmipuram" },
      { label: "Interior Designers in Rajajinagar", href: "/interior-designers-in-rajajinagar" },
      { label: "Interior Designers in Malleshwaram", href: "/interior-designers-in-malleshwaram" },
    ],
  },
  {
    service: "renovation",
    place: "Mahalakshmipuram",
    key: "mahalakshmipuram",
    badge: CITY,
    image: "bathroom",
    pitch: "home renovation in Mahalakshmipuram — baths, kitchens, seepage & wiring.",
    subtitle: "Modernising older Mahalakshmipuram houses and apartments under one team.",
    intro:
      "Give a well-located Mahalakshmipuram residence modern bathrooms, waterproofing, a fresh modular kitchen, updated wiring and bright flooring — all managed under one supervisor and contract.",
    context: {
      heading: "Inspecting causes before repairing surfaces",
      body: [
        "Terrace leaks, old pipes and electrical capacity are checked first so renovations last cleanly.",
      ],
    },
    faqs: [
      {
        question: "Can we renovate floor by floor?",
        answer: "Yes — phasing helps families living on site where practical.",
      },
      {
        question: "Do you replace old doors and windows?",
        answer: "Yes — uPVC and aluminium options are available from our own products division.",
      },
    ],
    related: [
      { label: "Interior Designers in Mahalakshmipuram", href: "/interior-designers-in-mahalakshmipuram" },
      { label: "House Construction in Mahalakshmipuram", href: "/house-construction-in-mahalakshmipuram" },
      { label: "Home Renovation in Rajajinagar", href: "/home-renovation-in-rajajinagar" },
    ],
  },
  {
    service: "construction",
    place: "Mahalakshmipuram",
    key: "mahalakshmipuram",
    badge: CITY,
    image: "houseFourStorey",
    pitch: "house construction & rebuilds in Mahalakshmipuram — duplex & rental.",
    subtitle: "Turnkey rebuilds and independent houses across Mahalakshmipuram.",
    intro:
      "Rebuilding an ageing house in Mahalakshmipuram unlocks modern parking, natural light and extra rental floors. ACIPL handles demolition, drawings, approvals support, construction and optional interiors.",
    context: {
      heading: "Respecting tight residential lanes and neighbours",
      body: [
        "We coordinate staging, debris removal and boundary protection neatly throughout execution.",
      ],
    },
    faqs: [
      {
        question: "Do you handle structural checks for adding a floor?",
        answer: "Yes — structural feasibility is verified before designing additional floors.",
      },
      {
        question: "Are payments linked to completed stages?",
        answer: "Yes — documented clearly inside the contract.",
      },
    ],
    related: [
      { label: "House Construction in Rajajinagar", href: "/house-construction-in-rajajinagar" },
      { label: "Old House Demolition and Rebuild in Bangalore", href: "/old-house-demolition-and-rebuild-in-bangalore" },
      { label: "Interior Designers in Mahalakshmipuram", href: "/interior-designers-in-mahalakshmipuram" },
    ],
  },
  {
    service: "interior",
    place: "Chandra Layout",
    key: "chandra-layout",
    badge: CITY,
    image: "livingTv",
    pitch: "home interiors in Chandra Layout near Vijayanagar — 3D & turnkey.",
    subtitle: "Complete residential interiors across Chandra Layout and West Bangalore.",
    intro:
      "Chandra Layout pairs quiet BDA-style residential streets with modern apartments right beside Vijayanagar and Nagarbhavi. ACIPL delivers full-home interiors — kitchens, wardrobes, pooja rooms, ceilings and lighting — under one itemised quote.",
    context: {
      heading: "Built for multi-generational comfort",
      body: [
        "Easy-care laminates, BWP-plywood kitchens and smart wardrobe interiors hold up through years of family living.",
      ],
    },
    faqs: [
      {
        question: "Do you offer 3D designs before work starts?",
        answer: "Yes — layouts and 3D views are approved before production.",
      },
      {
        question: "Is the site visit free?",
        answer: "Yes — no obligation.",
      },
    ],
    related: [
      { label: "Home Renovation in Chandra Layout", href: "/home-renovation-in-chandra-layout" },
      { label: "Interior Designers in Vijayanagar", href: "/interior-designers-in-vijayanagar" },
      { label: "Interior Designers in Nagarbhavi", href: "/interior-designers-in-nagarbhavi" },
    ],
  },
  {
    service: "renovation",
    place: "Chandra Layout",
    key: "chandra-layout",
    badge: CITY,
    image: "washroom",
    pitch: "home renovation in Chandra Layout — kitchens, baths, seepage & painting.",
    subtitle: "Full house and floor renovations across Chandra Layout and Vijayanagar.",
    intro:
      "Modernising an older Chandra Layout house goes cleanly when waterproofing, plumbing, electrical, flooring, cabinetry and painting run under one supervisor and itemised quote.",
    context: {
      heading: "Fixing seepage at its source",
      body: [
        "We trace terrace and bathroom leaks properly before new tiles or paint are applied.",
      ],
    },
    faqs: [
      {
        question: "Can you renovate just the kitchen and bathrooms?",
        answer: "Yes — targeted scopes and whole-home renovations are both welcome.",
      },
      {
        question: "Do you handle debris removal?",
        answer: "Yes — included inside the execution plan.",
      },
    ],
    related: [
      { label: "Interior Designers in Chandra Layout", href: "/interior-designers-in-chandra-layout" },
      { label: "House Construction in Chandra Layout", href: "/house-construction-in-chandra-layout" },
      { label: "Home Renovation in Vijayanagar", href: "/home-renovation-in-vijayanagar" },
    ],
  },
  {
    service: "construction",
    place: "Chandra Layout",
    key: "chandra-layout",
    badge: CITY,
    image: "houseTimber",
    pitch: "house construction in Chandra Layout — BDA plots, duplexes & rentals.",
    subtitle: "Turnkey house construction and rebuilds across Chandra Layout.",
    intro:
      "Plot owners in Chandra Layout building G+1/G+2 duplexes or mixed rental homes get drawings, named material specifications, stage-wise billing and optional in-house interiors with ACIPL.",
    context: {
      heading: "Practical West Bangalore planning",
      body: [
        "Parking clearances, daylight shafts, Vastu alignment where requested and proper rainwater sumps are mapped during feasibility.",
      ],
    },
    faqs: [
      {
        question: "Do you handle demolition and rebuild together?",
        answer: "Yes — from old house clearing through keys.",
      },
      {
        question: "Can you finish interiors right after civil work?",
        answer: "Yes — one design-and-build team.",
      },
    ],
    related: [
      { label: "House Construction in Vijayanagar", href: "/house-construction-in-vijayanagar" },
      { label: "House Construction in Nagarbhavi", href: "/house-construction-in-nagarbhavi" },
      { label: "Interior Designers in Chandra Layout", href: "/interior-designers-in-chandra-layout" },
    ],
  },
  {
    service: "construction",
    place: "Ullal",
    key: "ullal",
    badge: CITY,
    image: "villaWhite",
    pitch: "house construction in Ullal & SMV Layout — BDA plots & turnkey homes.",
    subtitle: "Independent houses and duplexes across Ullal and Sir M Vishveshwaraiah Layout.",
    intro:
      "Ullal and Sir M Vishveshwaraiah (SMV) Layout represent one of West Bangalore's largest active home-building zones. ACIPL delivers turnkey construction from soil check and architectural plans through structure, finishing and optional interiors.",
    context: {
      heading: "Built for spacious 30x40 and 40x60 BDA sites",
      body: [
        "We design bright duplexes, joint-family homes and owner-plus-rental layouts tailored to road width, setbacks and future expansion plans.",
      ],
    },
    faqs: [
      {
        question: "Do you build in Sir M Vishveshwaraiah Layout blocks?",
        answer: "Yes — across Ullal and surrounding West Bangalore BDA blocks.",
      },
      {
        question: "Are materials specified by brand?",
        answer: "Yes — written into the contract before work starts.",
      },
    ],
    related: [
      { label: "House Construction in Nagarbhavi", href: "/house-construction-in-nagarbhavi" },
      { label: "House Construction in Kengeri", href: "/house-construction-in-kengeri" },
      { label: "Interior Designers in Ullal", href: "/interior-designers-in-ullal" },
    ],
  },
  {
    service: "interior",
    place: "Ullal",
    key: "ullal",
    badge: CITY,
    image: "bedroom",
    pitch: "home interiors in Ullal & SMV Layout — kitchens, wardrobes & 3D design.",
    subtitle: "Complete residential interiors for newly built Ullal houses and flats.",
    intro:
      "Families finishing new homes in Ullal and SMV Layout rely on ACIPL for cohesive modular kitchens, wardrobes, pooja rooms, TV walls, ceilings and painting under one itemised quote.",
    context: {
      heading: "Align interiors before plaster closes",
      body: [
        "Planning cabinetry alongside electrical and plumbing avoids awkward sockets or exposed conduits later.",
      ],
    },
    faqs: [
      {
        question: "Do you offer BWP plywood modular kitchens?",
        answer: "Yes — specified clearly for wet zones in your quote.",
      },
      {
        question: "Do you provide 3D visuals upfront?",
        answer: "Yes — revised until approved.",
      },
    ],
    related: [
      { label: "House Construction in Ullal", href: "/house-construction-in-ullal" },
      { label: "Interior Designers in Nagarbhavi", href: "/interior-designers-in-nagarbhavi" },
      { label: "Interior Designers in Kengeri", href: "/interior-designers-in-kengeri" },
    ],
  },
  {
    service: "construction",
    place: "Chikkabanavara",
    key: "chikkabanavara",
    badge: NORTH,
    image: "houseTimber",
    pitch: "house construction in Chikkabanavara & Hesaraghatta Road — turnkey.",
    subtitle: "Independent houses, rental blocks and villas in North-West Bangalore.",
    intro:
      "Chikkabanavara sits along the Hesaraghatta Road growth corridor northwest of our Yelahanka base, popular with plot owners building family homes and rental floors. ACIPL delivers drawings, named materials, stage-wise billing and optional interiors.",
    context: {
      heading: "Accessible supervision from North Bangalore",
      body: [
        "We verify soil, water storage, local plan-sanction authority and truck access cleanly before starting excavation.",
      ],
    },
    faqs: [
      {
        question: "Do you handle duplex and rental floor layouts?",
        answer: "Yes — subject to plot dimensions and local bylaws.",
      },
      {
        question: "Can interiors be handled by the same team?",
        answer: "Yes — civil and interiors together under one contract.",
      },
    ],
    related: [
      { label: "House Construction in Hesaraghatta Road", href: "/house-construction-in-hesaraghatta-road" },
      { label: "House Construction in Jalahalli", href: "/house-construction-in-jalahalli" },
      { label: "Interior Designers in Chikkabanavara", href: "/interior-designers-in-chikkabanavara" },
    ],
  },
  {
    service: "interior",
    place: "Chikkabanavara",
    key: "chikkabanavara",
    badge: NORTH,
    image: "livingTv",
    pitch: "home interiors in Chikkabanavara — kitchens, wardrobes & turnkey 3D.",
    subtitle: "Durable, well-priced home interiors across Chikkabanavara.",
    intro:
      "ACIPL delivers full-home interiors for newly constructed houses and apartments across Chikkabanavara and Hesaraghatta Road — 3D design, factory-built cabinetry, lighting, ceilings and painting.",
    context: {
      heading: "Practical finishes built for daily family use",
      body: [
        "Clear itemised quotes let you tailor finishes room by room with zero hidden lump sums.",
      ],
    },
    faqs: [
      {
        question: "Is the site measurement free?",
        answer: "Yes — no obligation.",
      },
      {
        question: "Do you handle standalone modular kitchens?",
        answer: "Yes — kitchens, wardrobes or whole-home scopes.",
      },
    ],
    related: [
      { label: "House Construction in Chikkabanavara", href: "/house-construction-in-chikkabanavara" },
      { label: "Interior Designers in Hesaraghatta Road", href: "/interior-designers-in-hesaraghatta-road" },
      { label: "Interior Designers in Vidyaranyapura", href: "/interior-designers-in-vidyaranyapura" },
    ],
  },
  {
    service: "interior",
    place: "Nagasandra",
    key: "nagasandra",
    badge: CITY,
    image: "livingMarble",
    pitch: "home interiors in Nagasandra on Tumkur Road — apartments & houses.",
    subtitle: "Complete residential interiors near Nagasandra metro and Tumkur Road.",
    intro:
      "Connected by the Green Line metro and NICE Road junction, Nagasandra mixes high-rise apartment townships with independent family houses. ACIPL executes complete turnkey interiors — kitchens, wardrobes, TV walls, ceilings and painting — with itemised quotes.",
    context: {
      heading: "Factory-made units for smooth apartment installation",
      body: [
        "Off-site fabrication limits noise and keeps fit-out neat inside active residential towers.",
      ],
    },
    faqs: [
      {
        question: "Do you handle new flat handovers near Nagasandra metro?",
        answer: "Yes — share your builder plan to start early.",
      },
      {
        question: "Do you include electrical and painting?",
        answer: "Yes — handled under the same supervisor.",
      },
    ],
    related: [
      { label: "House Construction in Nagasandra", href: "/house-construction-in-nagasandra" },
      { label: "Interior Designers in Dasarahalli", href: "/interior-designers-in-dasarahalli" },
      { label: "Interior Designers in Yeshwanthpur", href: "/interior-designers-in-yeshwanthpur" },
    ],
  },
  {
    service: "construction",
    place: "Nagasandra",
    key: "nagasandra",
    badge: CITY,
    image: "houseFourStorey",
    pitch: "house construction in Nagasandra & Tumkur Road — duplex & commercial.",
    subtitle: "Residential and commercial construction around Nagasandra and Tumkur Road.",
    intro:
      "Plot owners around Nagasandra and the Tumkur Road belt build family homes, rental floors and small commercial buildings. ACIPL manages drawings, approvals support, stage-wise construction and optional interiors.",
    context: {
      heading: "Structured specs and stage-wise billing",
      body: [
        "Cement, steel, blocks, plumbing and finishing specs are named clearly in the contract.",
      ],
    },
    faqs: [
      {
        question: "Do you also take up commercial sheds along Tumkur Road?",
        answer: "Yes — RCC and PEB buildings are part of our commercial scope.",
      },
      {
        question: "Are interiors offered too?",
        answer: "Yes — seamless handover to our interior team.",
      },
    ],
    related: [
      { label: "House Construction in Tumkur Road", href: "/house-construction-in-tumkur-road" },
      { label: "House Construction in Dasarahalli", href: "/house-construction-in-dasarahalli" },
      { label: "Interior Designers in Nagasandra", href: "/interior-designers-in-nagasandra" },
    ],
  },
  {
    service: "office",
    place: "Bommasandra",
    key: "bommasandra",
    badge: CITY,
    image: "officeOpen",
    pitch: "office fit-outs in Bommasandra industrial estate — corporate & admin.",
    subtitle: "Factory admin offices and corporate workspaces across Bommasandra.",
    intro:
      "Bommasandra Industrial Area sits right past Electronic City, packed with engineering, manufacturing, pharma and logistics campuses. ACIPL executes admin-office interiors — workstations, glass cabins, boardrooms, receptions, ceilings and MEP — under one itemised BOQ.",
    context: {
      heading: "Industrial durability paired with clean corporate design",
      body: [
        "We coordinate cleanly inside active factory compounds, separating dusty work and scheduling around plant shifts.",
      ],
    },
    faqs: [
      {
        question: "Can you fit out a new office inside an existing factory shed?",
        answer: "Yes — drywall/glass enclosures, mezzanine checks, AC, lighting and workstations all sit in one contract.",
      },
      {
        question: "Do you handle industrial construction in Bommasandra too?",
        answer: "Yes — see our Bommasandra construction page.",
      },
    ],
    related: [
      { label: "House Construction in Bommasandra", href: "/house-construction-in-bommasandra" },
      { label: "Office Interior Design in Electronic City", href: "/office-interior-design-in-electronic-city" },
      { label: "Industrial Building Construction in Bangalore", href: "/industrial-building-construction-in-bangalore" },
    ],
  },
  {
    service: "construction",
    place: "Bommasandra",
    key: "bommasandra",
    badge: CITY,
    image: "industrialShed",
    pitch: "industrial, warehouse & house construction in Bommasandra.",
    subtitle: "RCC/PEB factory units, warehouses and residential buildings in Bommasandra.",
    intro:
      "From heavy-floor industrial sheds and admin blocks in Bommasandra Industrial Area to independent houses nearby, ACIPL brings engineering drawings, contract-named materials and stage-wise billing under one team.",
    context: {
      heading: "Built for industrial loads and residential comfort",
      body: [
        "We check soil bearing capacity, dock/truck access, drainage and local authority rules before construction begins.",
      ],
    },
    faqs: [
      {
        question: "Do you build PEB sheds with attached office blocks?",
        answer: "Yes — shell, utilities and finished admin office under one contract.",
      },
      {
        question: "Do you also serve Jigani and Attibele nearby?",
        answer: "Yes — all sit within our South industrial corridor.",
      },
    ],
    related: [
      { label: "Industrial Building Construction in Bangalore", href: "/industrial-building-construction-in-bangalore" },
      { label: "Warehouse Construction in Bangalore", href: "/warehouse-construction-in-bangalore" },
      { label: "House Construction in Jigani", href: "/house-construction-in-jigani" },
    ],
  },
]
