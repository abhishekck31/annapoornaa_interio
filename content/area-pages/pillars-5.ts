/**
 * Bangalore-wide high-intent vertical and construction format pages, batch 5
 * (24 pages): commercial/hospitality/institutional verticals backed by ACIPL's
 * design-and-build capabilities and recorded projects, plus high-volume
 * Bangalore plot-size and building-format pages.
 *
 * Ground rules: no prices, timelines, project counts, warranties or reviews;
 * every named project matches data/projects-data.ts; titles <= 65 chars;
 * descriptions <= 160 chars.
 */

import type { PillarInput } from "./build"

const BLR = "Design-and-build across Bangalore"

export const pillarInputs5: PillarInput[] = [
  // -------------------------------------------------------------------------
  // Commercial, hospitality and institutional verticals
  // -------------------------------------------------------------------------
  {
    slug: "retail-showroom-interior-design-in-bangalore",
    service: "office",
    serviceType: "Retail Interior Design",
    primaryKeyword: "retail showroom interior design in bangalore",
    breadcrumbLabel: "Retail Showroom Interior Design in Bangalore",
    title: "Retail & Showroom Interior Designers in Bangalore | ACIPL",
    description:
      "Retail store and showroom interior designers in Bangalore: store layout, displays, lighting, signage, MEP and turnkey fit-out by ACIPL. Call +91 99000 94942.",
    h1: "Retail & Showroom Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "Customer-facing stores and showrooms planned for footfall, product display and durability.",
    image: "retailCafe",
    introHeading: "Showrooms built to move people and highlight your product",
    intro: [
      "A retail store or showroom has to do two jobs at once: catch attention from the street and guide customers smoothly from entry to display to billing. Poor lighting, cramped aisles or weak sightlines cost sales before a customer even speaks to staff.",
      "ACIPL designs and executes retail and showroom interiors across Bangalore — including our completed retail interior for Gelato Factory — covering space planning, 3D visuals, custom display fixtures, lighting, flooring, ceiling, electrical, AC coordination and facade signage under one contract.",
    ],
    context: {
      heading: "Designed around mall and high-street fit-out rules",
      body: [
        "Whether your space is on a busy high street such as Indiranagar, Koramangala or Jayanagar, or inside a mall or commercial complex, the build has to meet landlord rules on working hours, fire sprinklers, facade glass and power load.",
        "We survey the bare shell, prepare fit-out drawings for landlord sign-off, fabricate fixtures off site to keep on-site work tight, and hand over ready for merchandising.",
      ],
    },
    details: [
      {
        heading: "What a retail or showroom fit-out covers",
        table: {
          columns: ["Zone", "Typical work"],
          rows: [
            ["Storefront and entry", "Glass facade coordination, entrance framing, brand signage backing and display window lighting"],
            ["Sales floor", "Durable flooring, display racks, shelving, island counters, trial rooms or demo zones"],
            ["Billing and reception", "Cash counter with concealed POS wiring, brand backdrop wall and queue flow"],
            ["Back of house", "Stockroom racking, staff room, pantry, washroom and electrical panel space"],
            ["Lighting and services", "Track and accent lights tuned to product colours, false ceiling, electrical, data and AC coordination"],
          ],
        },
      },
    ],
    trustHeading: "Why retail brands choose ACIPL",
    faqHeading: "Retail and showroom interiors: common questions",
    faqs: [
      {
        question: "Do you handle custom display fixtures and counters?",
        answer: "Yes. Display tables, wall racks, gondolas, cash counters and brand walls are detailed in our drawings, made off site and installed as part of the turnkey fit-out.",
      },
      {
        question: "Can you coordinate with mall management for approvals?",
        answer: "Yes. We prepare the architectural, electrical, ceiling and sprinkler coordination drawings landlords ask for and execute inside permitted fit-out hours.",
      },
      {
        question: "Do you handle retail interiors outside Bangalore?",
        answer: "We take up commercial and hospitality projects across Bangalore and selected towns in Karnataka and Tamil Nadu. Share your site address and floor area and we will confirm.",
      },
    ],
    related: [
      { label: "Commercial Construction in Bangalore", href: "/commercial-construction-in-bangalore" },
      { label: "Office Fit-Out Contractors in Bangalore", href: "/office-fit-out-contractors-in-bangalore" },
      { label: "Cafe Interior Design in Bangalore", href: "/cafe-interior-design-in-bangalore" },
      { label: "Showroom Construction in Bangalore", href: "/showroom-construction-in-bangalore" },
    ],
    enquiryCard: "Opening a store or showroom?",
    enquiry: "Hi, I'd like a quote for retail or showroom interior design in Bangalore from ACIPL.",
    closing: "Ready to fit out your showroom?",
  },
  {
    slug: "restaurant-interior-design-in-bangalore",
    service: "office",
    serviceType: "Restaurant Interior Design",
    primaryKeyword: "restaurant interior design in bangalore",
    breadcrumbLabel: "Restaurant Interior Design in Bangalore",
    title: "Restaurant Interior Designers in Bangalore | Turnkey | ACIPL",
    description:
      "Restaurant interior designers in Bangalore: dining layouts, bar and service counters, lighting, acoustics and turnkey fit-outs. Call +91 99000 94942.",
    h1: "Restaurant Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "Dining spaces planned for seating capacity, kitchen workflow, lighting and easy maintenance.",
    image: "retailCafe",
    introHeading: "Interiors that work for both guests and your service team",
    intro: [
      "A great restaurant interior looks effortless to guests while working hard behind the scenes. Table spacing, clear server aisles, durable finishes that wipe clean, acoustics that keep conversation comfortable, and seamless connection to the kitchen and wash area all shape how the restaurant performs every day.",
      "ACIPL handles turnkey restaurant interiors across Bangalore — layout planning, 3D concept views, civil changes, waterproofing in wet zones, custom seating, bar and billing counters, ceilings, lighting, electrical, plumbing and painting under one supervisor.",
    ],
    context: {
      heading: "Coordination with kitchen, exhaust and fire norms",
      body: [
        "Commercial dining spaces carry heavier plumbing, gas, exhaust and power loads than ordinary retail units. We plan the interior layout alongside your kitchen consultant's equipment layout so grease traps, drains, fresh-air ducts and electrical points land accurately before finishes go in.",
        "We also coordinate with the building owner on fire-safety ties, outdoor signage provisions and permitted noise hours during execution.",
      ],
    },
    details: [
      {
        heading: "Key zones in a restaurant fit-out",
        table: {
          columns: ["Area", "What we plan and build"],
          rows: [
            ["Dining floor", "Fixed booths, banquette seating, table spacing, wall finishes and acoustic treatment"],
            ["Bar or service counter", "Counter ergonomics, under-counter drainage and power, bottle/back display and pass-through"],
            ["Kitchen interface", "Washable wall finishes, floor slope and drainage, service door swings and pick-up zone"],
            ["Guest washrooms", "Waterproofing, anti-slip tiles, partitions, mirrors, vanity counters and exhaust"],
            ["Ambience and services", "Layered warm lighting on dimmable circuits, ceiling features, AC and music-system wiring"],
          ],
        },
      },
    ],
    trustHeading: "Why hospitality owners work with ACIPL",
    faqHeading: "Restaurant interior design: common questions",
    faqs: [
      {
        question: "Do you handle both dining interiors and back-of-house civil work?",
        answer: "Yes. Waterproofing, flooring, wall tiling, partitions, drainage provisions and electrical changes for service zones are executed under the same contract as the dining room.",
      },
      {
        question: "Can you renovate an operating restaurant?",
        answer: "We can phase refurbishments or schedule noisy work during closed hours depending on scope. After a site visit we advise honestly whether a full closure is faster and cleaner.",
      },
      {
        question: "Which materials hold up best in high-footfall dining rooms?",
        answer: "We specify stain-resistant upholstery, commercial-grade laminate or stone table tops, washable wall coatings and moisture-resistant substrates around bars and washrooms, all listed in the BOQ.",
      },
    ],
    related: [
      { label: "Cafe Interior Design in Bangalore", href: "/cafe-interior-design-in-bangalore" },
      { label: "Retail Showroom Interior Design in Bangalore", href: "/retail-showroom-interior-design-in-bangalore" },
      { label: "Hotel Interior Design in Bangalore", href: "/hotel-interior-design-in-bangalore" },
      { label: "Commercial Building Renovation in Bangalore", href: "/commercial-building-renovation-in-bangalore" },
    ],
    enquiryCard: "Planning a restaurant fit-out?",
    enquiry: "Hi, I'd like a quote for restaurant interior design in Bangalore from ACIPL.",
    closing: "Launching or refreshing a restaurant?",
  },
  {
    slug: "cafe-interior-design-in-bangalore",
    service: "office",
    serviceType: "Cafe Interior Design",
    primaryKeyword: "cafe interior design in bangalore",
    breadcrumbLabel: "Cafe Interior Design in Bangalore",
    title: "Cafe & Bakery Interior Designers in Bangalore | ACIPL",
    description:
      "Cafe, coffee shop and bakery interior designers in Bangalore: display counters, seating, lighting and turnkey fit-outs by ACIPL. Call +91 99000 94942.",
    h1: "Cafe & Bakery Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "Compact, memorable cafes and bakeries built for smooth order flow and everyday wear.",
    image: "retailCafe",
    introHeading: "Making every square foot of a cafe earn its keep",
    intro: [
      "Cafes, bakeries, dessert parlours and QSR outlets across Bangalore often work inside compact high-street storefronts. Success depends on a clear order-and-pickup queue, an inviting display counter, smart seating density and lighting that makes food and interiors look welcoming from the street.",
      "ACIPL delivered the retail interior for Gelato Factory in Bangalore and brings that same turnkey approach to cafes, bakeries and food outlets — design, 3D views, counters, seating, electrical, plumbing, lighting and handover under one team.",
    ],
    context: {
      heading: "Planning around coffee machines, chillers and takeaway flow",
      body: [
        "Display chillers, espresso machines, ovens and blenders need dedicated electrical circuits, water inlets and drains placed exactly where the equipment sits. We lock appliance specs early so nothing has to be cut open later.",
        "If you handle heavy takeaway and delivery volume, we separate the pick-up ledge from seated tables so guests are not disturbed.",
      ],
    },
    details: [
      {
        heading: "What a cafe fit-out typically includes",
        bullets: [
          "Order counter, pastry or gelato display integration, back-bar shelving and menu board backing.",
          "Fixed bench seating, window counters, compact two-seater layouts and outdoor deck coordination.",
          "Washable wall finishes, textured paint, feature tile walls, branding graphics and warm pendant lighting.",
          "Waterproofing, plumbing points for sinks and coffee machines, dedicated power circuits and grease-trap provision.",
          "False ceiling or exposed-ceiling painting with concealed conduits and AC coordination.",
        ],
      },
    ],
    trustHeading: "Why cafe owners choose ACIPL",
    faqHeading: "Cafe interior design: common questions",
    faqs: [
      {
        question: "Can you fit out a compact cafe or kiosk space?",
        answer: "Yes. We design compact high-street outlets and dessert bars around tight queue flow, wall-mounted seating and vertical storage so the space feels open.",
      },
      {
        question: "Do you build custom menu walls and counters?",
        answer: "Yes. Service counters, back bars, planter ledges and display niches are detailed in 3D and built to your exact appliance dimensions.",
      },
      {
        question: "Do you provide an itemised BOQ before work starts?",
        answer: "Yes. Every civil, electrical, plumbing, carpentry, lighting and painting item is listed separately so you can review and adjust scope clearly.",
      },
    ],
    related: [
      { label: "Retail Showroom Interior Design in Bangalore", href: "/retail-showroom-interior-design-in-bangalore" },
      { label: "Restaurant Interior Design in Bangalore", href: "/restaurant-interior-design-in-bangalore" },
      { label: "Commercial Construction in Bangalore", href: "/commercial-construction-in-bangalore" },
      { label: "Glass Partition Contractors in Bangalore", href: "/glass-partition-contractors-in-bangalore" },
    ],
    enquiryCard: "Opening a cafe or bakery?",
    enquiry: "Hi, I'd like a quote for cafe interior design in Bangalore from ACIPL.",
    closing: "Planning a new cafe in Bangalore?",
  },
  {
    slug: "hotel-interior-design-in-bangalore",
    service: "office",
    serviceType: "Hotel Interior Design",
    primaryKeyword: "hotel interior design in bangalore",
    breadcrumbLabel: "Hotel Interior Design in Bangalore",
    title: "Hotel Interior Designers in Bangalore | Turnkey Fit-Out | ACIPL",
    description:
      "Hotel interior designers in Bangalore for lobbies, guest rooms, corridors and dining areas. Turnkey design and execution by ACIPL. Call +91 99000 94942.",
    h1: "Hotel Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "Durable, welcoming guest rooms, lobbies and common areas built for round-the-clock hospitality.",
    image: "ootyResort",
    introHeading: "Hospitality interiors built to look sharp after years of check-ins",
    intro: [
      "Hotel interiors live far harder than homes. Lobbies, corridors, lifts, dining rooms and guest suites have to hold their finish under constant luggage traffic, housekeeping carts and daily turnover while still feeling calm and memorable.",
      "Backed by our completed hospitality project in Ooty and corporate fit-out experience across Bangalore, ACIPL takes on turnkey hotel interiors and refurbishments — space planning, mock-up rooms, custom millwork, bathrooms, lighting, fire doors and final snagging.",
    ],
    context: {
      heading: "Mock-up rooms and phased floor execution",
      body: [
        "For multi-room hotels and boutique stays, we recommend signing off on one mock-up room before producing furniture for every floor. That catches lighting angles, bedside switch heights and bathroom drainage details early.",
        "For operating properties, we can phase work wing by wing or floor by floor to limit disruption to guest bookings.",
      ],
    },
    details: [
      {
        heading: "Hotel areas we design and fit out",
        table: {
          columns: ["Space", "Typical scope"],
          rows: [
            ["Lobby and reception", "Reception desk, lounge seating, feature walls, ceiling lighting and luggage zone"],
            ["Guest rooms and suites", "Headboards, wardrobes, luggage racks, mini-bar units, study desks, TV walls and blackout curtain pelmets"],
            ["Guest bathrooms", "Waterproofing, concealed plumbing, vanity counters, shower glass partitions and anti-slip tiling"],
            ["Corridors and back of house", "Wall protection, wayfinding, fire-rated doors, housekeeping pantries and linen rooms"],
            ["Dining and banquet", "Buffet counters, acoustic ceilings, lighting scenes and durable floor finishes"],
          ],
        },
      },
    ],
    trustHeading: "Why hospitality projects choose ACIPL",
    faqHeading: "Hotel interior design: common questions",
    faqs: [
      {
        question: "Do you supply fire doors and aluminium or uPVC glazing?",
        answer: "Yes. ACIPL's own products division supplies fire doors, uPVC and aluminium windows and doors, and system railings, which simplifies coordination on hospitality projects.",
      },
      {
        question: "Can you take up boutique hotels outside Bangalore?",
        answer: "Yes. We have already delivered resort interiors in Ooty, Tamil Nadu, and consider hotel and resort projects across Karnataka and neighbouring hill stations.",
      },
      {
        question: "Do you handle hotel renovation as well as new fit-outs?",
        answer: "Yes. We handle room refreshes, bathroom waterproofing upgrades, lobby makeovers and MEP revamps alongside full new-build fit-outs.",
      },
    ],
    related: [
      { label: "Resort Interior Design in Bangalore", href: "/resort-interior-design-in-bangalore" },
      { label: "Resort and Villa Interiors in Ooty", href: "/resort-and-villa-interiors-in-ooty" },
      { label: "Restaurant Interior Design in Bangalore", href: "/restaurant-interior-design-in-bangalore" },
      { label: "Commercial Building Renovation in Bangalore", href: "/commercial-building-renovation-in-bangalore" },
    ],
    enquiryCard: "Planning a hotel project?",
    enquiry: "Hi, I'd like to discuss hotel interior design with ACIPL.",
    closing: "Building or renovating a hotel?",
  },
  {
    slug: "resort-interior-design-in-bangalore",
    service: "office",
    serviceType: "Resort Interior Design",
    primaryKeyword: "resort interior design in bangalore",
    breadcrumbLabel: "Resort Interior Design in Bangalore",
    title: "Resort Interior Designers in Bangalore & South India | ACIPL",
    description:
      "Resort interior designers for cottages, villas, clubhouses and dining pavilions across Bangalore and South India. Built by ACIPL. Call +91 99000 94942.",
    h1: "Resort Interior Designers in Bangalore & South India",
    badge: "Bangalore, Karnataka & hill-station resorts",
    subtitle: "Cottages, villas, lounges and dining spaces designed around landscape, climate and guest comfort.",
    image: "ootyResort",
    introHeading: "Resort interiors shaped by setting and durability",
    intro: [
      "A resort sells an atmosphere — calm bedrooms, generous verandahs, warm timber and stone textures, and inviting shared lounges that sit comfortably in their surroundings. Because resorts often sit outside city limits, materials also have to handle humidity, monsoon weather and remote maintenance.",
      "ACIPL has completed resort interior work in Ooty, Tamil Nadu, and delivers turnkey resort interiors and villa construction around Bangalore, Devanahalli, Nandi Hills, Mysuru and hill-station destinations.",
    ],
    context: {
      heading: "Logistics and climate planning for outstation sites",
      body: [
        "Executing a resort in a hill station or rural belt requires tighter material planning than a city apartment: pre-fabricated joinery, reliable moisture-resistant boards, proper waterproofing in sloped roofs and wet zones, and batched deliveries.",
        "We coordinate civil, electrical, plumbing, joinery and finishing under one project manager so remote sites do not stall waiting on disconnected trades.",
      ],
    },
    details: [
      {
        heading: "Resort spaces covered under one contract",
        table: {
          columns: ["Zone", "Typical work"],
          rows: [
            ["Cottages and pool villas", "Bedroom joinery, wood-panelled ceilings, wardrobe niches, deck seating and luxury bathrooms"],
            ["Reception and lounge", "Check-in desk, high-ceiling feature lighting, stone cladding and waiting lounges"],
            ["All-day dining and bar", "Durable indoor/semi-outdoor seating, bar counters, buffet units and kitchen coordination"],
            ["Spa and recreation", "Moisture-resistant finishes, shower areas, locker units and ambient lighting"],
            ["Outdoor glazing and railings", "uPVC or aluminium sliding doors and glass or metal railings from ACIPL's products division"],
          ],
        },
      },
    ],
    trustHeading: "Why resort owners partner with ACIPL",
    faqHeading: "Resort interior design: common questions",
    faqs: [
      {
        question: "Do you handle both villa construction and interiors for resorts?",
        answer: "Yes. As a design-and-build firm we can construct resort cottages, clubhouses and villas as well as execute all interiors under one accountable team.",
      },
      {
        question: "Which locations outside Bangalore do you consider for resorts?",
        answer: "Along with the Devanahalli, Nandi Hills and Kanakapura belts near Bangalore, we consider hospitality projects across Karnataka and hill stations such as Ooty, Coorg and Chikmagalur depending on scope.",
      },
      {
        question: "How do you manage moisture in hill-station or farmhouse resorts?",
        answer: "We specify boiling-water-resistant plywood, sealed edges, well-ventilated wardrobes, anti-fungal paint systems and careful bathroom and terrace waterproofing.",
      },
    ],
    related: [
      { label: "Resort and Villa Interiors in Ooty", href: "/resort-and-villa-interiors-in-ooty" },
      { label: "Hotel Interior Design in Bangalore", href: "/hotel-interior-design-in-bangalore" },
      { label: "Farmhouse Construction in Bangalore", href: "/farmhouse-construction-in-bangalore" },
      { label: "Villa Construction in Bangalore", href: "/villa-construction-in-bangalore" },
    ],
    enquiryCard: "Building or updating a resort?",
    enquiry: "Hi, I'd like to discuss resort interior design with ACIPL.",
    closing: "Planning a resort or getaway stay?",
  },
  {
    slug: "clubhouse-interior-and-renovation-in-bangalore",
    service: "renovation",
    serviceType: "Clubhouse Interior Design and Renovation",
    primaryKeyword: "clubhouse interior renovation in bangalore",
    breadcrumbLabel: "Clubhouse Interior & Renovation in Bangalore",
    title: "Clubhouse Interior Design & Renovation in Bangalore | ACIPL",
    description:
      "Clubhouse, apartment amenity and heritage club interiors and renovation in Bangalore — lounges, gyms and washrooms. Call +91 99000 94942.",
    h1: "Clubhouse Interior Design & Renovation in Bangalore",
    badge: BLR,
    subtitle: "Lounges, banquet halls, gyms, reading rooms and washrooms built for daily member traffic.",
    image: "clubhouse",
    introHeading: "Shared spaces that respect heritage and handle daily use",
    intro: [
      "Clubhouses — whether heritage social clubs or gated-community amenity blocks — bring together very different spaces under one roof: quiet lounges, banquet halls, dining rooms, gyms, card rooms, changing areas and high-use washrooms.",
      "ACIPL completed renovation work for Bangalore's historic Century Club, balancing traditional character with modern durability and waterproofing. We bring that same care to clubs, residential associations and corporate recreation centres across Bangalore.",
    ],
    context: {
      heading: "Working smoothly around active members and committees",
      body: [
        "Committee-run clubs and apartment associations need transparent documentation: clear drawings, itemised BOQs, sample sign-offs and phased execution so members can continue using unaffected areas.",
        "We pay extra attention to dampness, old plumbing stacks and heavy-duty washroom fittings — the issues that age a clubhouse fastest.",
      ],
    },
    details: [
      {
        heading: "Clubhouse areas we design and renovate",
        bullets: [
          "Reception foyers, lounges, libraries and heritage room restorations.",
          "Banquet halls, multipurpose rooms, acoustic ceilings and flexible lighting.",
          "Changing rooms, locker areas, spa/steam zones and high-traffic washroom renovations with full waterproofing.",
          "Gym interiors, indoor game rooms, mirror walls, rubber/vinyl flooring coordination and storage.",
          "Dining rooms, pantry counters and covered verandah or terrace refreshes.",
        ],
      },
    ],
    trustHeading: "Why clubs and RWAs trust ACIPL",
    faqHeading: "Clubhouse interiors and renovation: common questions",
    faqs: [
      {
        question: "Can you renovate washrooms and lounges while the club stays open?",
        answer: "Yes. We isolate the work zone, manage dust and noise within committee-approved hours, and phase areas one by one so operations continue.",
      },
      {
        question: "Do you provide formal BOQs for committee approval?",
        answer: "Yes. Every line item is detailed with material specifications and quantities so managing committees can compare and approve clearly.",
      },
      {
        question: "Do you also upgrade electrical and plumbing in older club buildings?",
        answer: "Yes. Concealed plumbing replacement, waterproofing, rewiring, lighting upgrades and ventilation coordination are handled in the same project.",
      },
    ],
    related: [
      { label: "Commercial Building Renovation in Bangalore", href: "/commercial-building-renovation-in-bangalore" },
      { label: "Hotel Interior Design in Bangalore", href: "/hotel-interior-design-in-bangalore" },
      { label: "Home Renovation in Bangalore", href: "/home-renovation-in-bangalore" },
      { label: "Office Renovation in Bangalore", href: "/office-renovation-in-bangalore" },
    ],
    enquiryCard: "Upgrading a club or amenity block?",
    enquiry: "Hi, I'd like a quote for clubhouse interior design or renovation in Bangalore from ACIPL.",
    closing: "Planning a clubhouse refurbishment?",
  },
  {
    slug: "clinic-interior-design-in-bangalore",
    service: "office",
    serviceType: "Clinic Interior Design",
    primaryKeyword: "clinic interior design in bangalore",
    breadcrumbLabel: "Clinic Interior Design in Bangalore",
    title: "Clinic & Dental Clinic Interior Designers Bangalore | ACIPL",
    description:
      "Clinic, dental and diagnostic centre interior designers in Bangalore: calm receptions, consultation rooms, hygienic finishes. Call +91 99000 94942.",
    h1: "Clinic & Healthcare Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "Clean, reassuring patient spaces planned around hygiene, privacy and equipment services.",
    image: "officeLounge",
    introHeading: "Calm for patients, practical for doctors and staff",
    intro: [
      "A clinic or diagnostic centre has to put patients at ease the moment they walk in while supporting strict hygiene, acoustic privacy and equipment-heavy plumbing and power behind the scenes.",
      "ACIPL handles turnkey clinic, dental clinic, dermatology and physiotherapy fit-outs across Bangalore — reception and waiting areas, consultation cabins, treatment rooms, washrooms, non-porous surfaces, lighting, electrical and plumbing under one supervisor.",
    ],
    context: {
      heading: "Easy-to-clean finishes and exact equipment points",
      body: [
        "Dental chairs, X-ray units, sterilisers and lab analysers need exact floor plumbing, air lines, drainage and dedicated electrical loads. We map those directly from your equipment supplier's drawings before flooring or partitions close.",
        "Wall surfaces, counters and cabinetry use washable, seamless, moisture-resistant finishes so daily sanitisation never damages the joinery.",
      ],
    },
    details: [
      {
        heading: "What a clinic fit-out usually covers",
        table: {
          columns: ["Zone", "Key considerations"],
          rows: [
            ["Reception and waiting", "Accessible seating, calming palette, clear signage, token/billing desk and concealed wiring"],
            ["Consultation rooms", "Acoustic partitions for patient privacy, doctor desk, examination area and hand-wash basin"],
            ["Treatment / dental bays", "Concealed floor utilities, washable wall finishes, bright glare-free task lighting and storage"],
            ["Pharmacy / optical counter", "Backlit display racks, drawer banks for stock and controlled billing zone"],
            ["Sterilisation and washrooms", "Non-slip tiles, waterproofing, stainless/quartz counters and dedicated ventilation"],
          ],
        },
      },
    ],
    trustHeading: "Why doctors choose ACIPL",
    faqHeading: "Clinic interior design: common questions",
    faqs: [
      {
        question: "Can you coordinate with our medical or dental equipment vendor?",
        answer: "Yes. We lay out floor outlets, drains, compressed-air conduits and power points directly from the equipment vendor's technical sheet before finishing work starts.",
      },
      {
        question: "Do you handle acoustic privacy between consultation rooms?",
        answer: "Yes. Full-height insulated drywall or double-glazed partitions with proper door seals keep conversations private between rooms and the waiting lounge.",
      },
      {
        question: "Can you renovate an existing clinic in phases?",
        answer: "Yes, where layout allows. We can work around closed days or phase rooms carefully to minimise downtime.",
      },
    ],
    related: [
      { label: "Office Fit-Out Contractors in Bangalore", href: "/office-fit-out-contractors-in-bangalore" },
      { label: "Glass Partition Contractors in Bangalore", href: "/glass-partition-contractors-in-bangalore" },
      { label: "Gypsum Partition and Ceiling in Bangalore", href: "/gypsum-partition-and-ceiling-in-bangalore" },
      { label: "Commercial Building Renovation in Bangalore", href: "/commercial-building-renovation-in-bangalore" },
    ],
    enquiryCard: "Setting up a clinic?",
    enquiry: "Hi, I'd like a quote for clinic interior design in Bangalore from ACIPL.",
    closing: "Planning a clinic or diagnostic centre?",
  },
  {
    slug: "commercial-building-renovation-in-bangalore",
    service: "renovation",
    serviceType: "Commercial Building Renovation",
    primaryKeyword: "commercial building renovation in bangalore",
    breadcrumbLabel: "Commercial Building Renovation in Bangalore",
    title: "Commercial Building Renovation Contractors Bangalore | ACIPL",
    description:
      "Commercial building renovation in Bangalore: facades, lobbies, offices, MEP upgrades, waterproofing and structural repairs. Call +91 99000 94942.",
    h1: "Commercial Building Renovation Contractors in Bangalore",
    badge: BLR,
    subtitle: "Extending the life, look and rental value of older commercial buildings across Bangalore.",
    image: "houseFourStorey",
    introHeading: "Upgrade older commercial buildings without starting from zero",
    intro: [
      "Well-located commercial buildings across Bangalore often age in the same places: tired facades, leaking terraces, dated lobbies and washrooms, overloaded electrical panels and inefficient floor layouts that make it harder to attract strong tenants.",
      "ACIPL handles structural repairs, exterior facade upgrades, waterproofing, lobby and common-area renovation, washroom modernisation, fire doors, glazing and MEP upgrades under one design-and-build contract.",
    ],
    context: {
      heading: "Phased execution for occupied commercial properties",
      body: [
        "Most commercial renovations happen while tenants are still operating on some floors. We survey services first, plan work by zone or floor, schedule noisy demolition and core cutting outside office hours, and keep exits and common corridors safe.",
        "Because ACIPL supplies uPVC and aluminium glazing, fire doors, railings and workstations in-house, common-area upgrades move without juggling multiple vendors.",
      ],
    },
    details: [
      {
        heading: "Common commercial renovation scopes",
        table: {
          columns: ["Element", "Typical work"],
          rows: [
            ["Exterior and facade", "Crack repairs, cladding, exterior painting, new aluminium or uPVC glazing and entrance canopy"],
            ["Lobby and staircases", "New flooring, lighting, reception desk, wall cladding, railings and wayfinding"],
            ["Washrooms and common wet areas", "Full waterproofing, concealed plumbing replacement, new tiling, partitions and sanitaryware"],
            ["Terrace and seepage", "Waterproofing membrane, slope correction, drainage upgrades and parapet repairs"],
            ["Floor-plate refurbishment", "Stripping old partitions, rewiring, false ceiling replacement and fire-door installation"],
          ],
        },
      },
    ],
    trustHeading: "Why building owners work with ACIPL",
    faqHeading: "Commercial building renovation: common questions",
    faqs: [
      {
        question: "Do you handle structural strengthening or load checks?",
        answer: "Where structural changes, openings or extra floors are planned, we arrange structural engineering checks before any demolition or construction begins.",
      },
      {
        question: "Can you upgrade a building facade to look contemporary?",
        answer: "Yes. We redesign elevations using cladding, paint, louvres, modern aluminium glazing and facade lighting, shown in 3D before site work begins.",
      },
      {
        question: "Do you work with property managers and tenant associations?",
        answer: "Yes. We supply itemised BOQs, method statements and phased schedules suited for commercial landlords and facility teams.",
      },
    ],
    related: [
      { label: "Commercial Construction in Bangalore", href: "/commercial-construction-in-bangalore" },
      { label: "Office Renovation in Bangalore", href: "/office-renovation-in-bangalore" },
      { label: "Clubhouse Interior and Renovation in Bangalore", href: "/clubhouse-interior-and-renovation-in-bangalore" },
      { label: "Exterior Elevation and Cladding in Bangalore", href: "/exterior-elevation-and-cladding-in-bangalore" },
    ],
    enquiryCard: "Upgrading a commercial property?",
    enquiry: "Hi, I'd like a quote for commercial building renovation in Bangalore from ACIPL.",
    closing: "Modernising a commercial building?",
  },
  {
    slug: "industrial-building-construction-in-bangalore",
    service: "construction",
    serviceType: "Industrial Building Construction",
    primaryKeyword: "industrial building construction in bangalore",
    breadcrumbLabel: "Industrial Building Construction in Bangalore",
    title: "Industrial Building Construction in Bangalore | PEB & RCC | ACIPL",
    description:
      "Industrial building construction in Bangalore: RCC and PEB structures, flooring, utilities and office blocks across Peenya, Hoskote, Bidadi and Devanahalli.",
    h1: "Industrial Building Construction in Bangalore",
    badge: "Peenya, Hoskote, Bidadi, Bommasandra & Devanahalli",
    subtitle: "Durable RCC and steel industrial buildings with integrated admin offices and site services.",
    image: "industrialRender",
    introHeading: "Built for equipment loads, logistics and long-term operations",
    intro: [
      "Industrial buildings demand engineering discipline that standard residential contractors rarely handle: heavy floor slabs for machinery or racking, wide clear spans, dock heights, natural ventilation, power rooms, drainage and attached corporate offices.",
      "ACIPL executes industrial and commercial construction across Bangalore's industrial belts — Peenya, Yeshwanthpur, Nelamangala, Doddaballapur, Devanahalli, Hoskote, Bidadi, Jigani and Bommasandra — from drawings and foundations through structure, cladding, flooring and office fit-out.",
    ],
    context: {
      heading: "Choosing between RCC, PEB and hybrid construction",
      body: [
        "RCC suits multi-storey production units, heavier point loads and buildings that may take future vertical expansion. Pre-engineered steel buildings (PEB) suit wide clear-span bays for manufacturing, logistics and warehousing.",
        "Many facilities use a hybrid approach: a steel-framed main bay paired with an RCC admin, canteen and utility block. We help you compare all three against your plot, use and budget before drawings are frozen.",
      ],
    },
    details: [
      {
        heading: "Industrial scope we manage",
        table: {
          columns: ["Package", "What is included"],
          rows: [
            ["Civil and foundations", "Excavation, soil-tested footings, plinth beams, retaining walls and compound walls"],
            ["Main structure", "RCC frame or PEB steel portal frame with roof sheeting, insulation and skylights"],
            ["Industrial flooring", "Heavy-duty RCC slabs planned for forklift, racking or machinery loads"],
            ["Utilities and external work", "Stormwater drains, STP/ETP civil pits, transformer yard, truck apron and internal roads"],
            ["Admin and office block", "Complete office interiors, workstations, cabins, fire doors and washrooms under the same team"],
          ],
        },
      },
    ],
    trustHeading: "Why industrial clients build with ACIPL",
    faqHeading: "Industrial construction: common questions",
    faqs: [
      {
        question: "Do you handle both the factory shed and the attached office interiors?",
        answer: "Yes. Being a design-and-build construction and interiors firm lets us deliver the shell, external civil works and the furnished admin office under one contract.",
      },
      {
        question: "Which industrial estates around Bangalore do you cover?",
        answer: "We cover Peenya, Yeshwanthpur, Doddaballapur, Nelamangala, Devanahalli/Aerospace Park, Bagalur, Hoskote, Bidadi, Jigani and Bommasandra.",
      },
      {
        question: "How are materials and progress controlled?",
        answer: "Steel, cement, concrete grade and cladding specifications are named in the contract BOQ, and stage-wise billing tracks completed, inspected milestones.",
      },
    ],
    related: [
      { label: "Factory Construction in Bangalore", href: "/factory-construction-in-bangalore" },
      { label: "Warehouse Construction in Bangalore", href: "/warehouse-construction-in-bangalore" },
      { label: "Pre-Engineered Building Construction in Bangalore", href: "/pre-engineered-building-construction-in-bangalore" },
      { label: "Commercial Construction in Bangalore", href: "/commercial-construction-in-bangalore" },
    ],
    enquiryCard: "Planning an industrial facility?",
    enquiry: "Hi, I'd like to discuss industrial building construction in Bangalore with ACIPL.",
    closing: "Building a plant, shed or facility?",
  },
  {
    slug: "showroom-construction-in-bangalore",
    service: "construction",
    serviceType: "Commercial Showroom Construction",
    primaryKeyword: "showroom construction in bangalore",
    breadcrumbLabel: "Showroom Construction in Bangalore",
    title: "Showroom Construction Company in Bangalore | Turnkey | ACIPL",
    description:
      "Showroom construction in Bangalore from plot to fit-out: wide-span floor plates, glass facades, parking and turnkey interiors. Call +91 99000 94942.",
    h1: "Showroom Construction Company in Bangalore",
    badge: BLR,
    subtitle: "Column-free retail floors, full-height glazing, customer parking and ready-to-trade interiors.",
    image: "steelFrame",
    introHeading: "Built for visibility, wide spans and smooth customer access",
    intro: [
      "Whether you are constructing a furniture, tile, automobile, jewellery or multi-brand retail showroom on a main road plot, the building structure itself shapes how well your space sells. Deep column-free display floors, generous floor-to-ceiling height, full-height street glazing and convenient parking separate strong showrooms from awkward commercial buildings.",
      "ACIPL designs and constructs showrooms end to end in Bangalore — architectural and structural drawings, approvals support, RCC or hybrid steel structure, elevation glazing, lift provisions, customer parking and complete interior fit-out.",
    ],
    context: {
      heading: "Planning setbacks, access and facade impact",
      body: [
        "Main-road commercial plots must balance maximum display frontage against setback, parking and fire-access norms. We test floor layouts early so stair cores, lifts and toilets sit along the blind wall rather than eating into your street window.",
        "Designing the building and the interior together prevents awkward beams, misplaced AC risers and costly rework before opening day.",
      ],
    },
    details: [
      {
        heading: "Key elements in showroom construction",
        bullets: [
          "Architectural floor plates optimised for column-free display zones and clear sightlines.",
          "Structural provision for tall glazing facades, signage frames, mezzanine levels and passenger or goods lifts.",
          "RCC, steel or composite framing selected for span requirements and future flexibility.",
          "Customer and delivery parking, accessible ramps, DG/transformer yards and rainwater drainage.",
          "Seamless handover into ACIPL's interior fit-out team for lighting, ceilings, displays and billing counters.",
        ],
      },
    ],
    trustHeading: "Why business owners build showrooms with ACIPL",
    faqHeading: "Showroom construction: common questions",
    faqs: [
      {
        question: "Can you build the showroom shell and do the interiors too?",
        answer: "Yes. Delivering construction and interiors under one team keeps electrical, lighting, glazing and ceiling heights aligned from the first drawing.",
      },
      {
        question: "Do you handle commercial plan sanction paperwork?",
        answer: "Yes. We prepare architectural, structural and MEP drawings and assist with the plan-sanction paperwork applicable to your plot authority.",
      },
      {
        question: "Can upper floors be built for rental offices or additional display?",
        answer: "Yes. Many main-road showrooms use ground and first floors for retail with rental offices above; we plan separate entries, lifts and metering up front.",
      },
    ],
    related: [
      { label: "Retail Showroom Interior Design in Bangalore", href: "/retail-showroom-interior-design-in-bangalore" },
      { label: "Commercial Construction in Bangalore", href: "/commercial-construction-in-bangalore" },
      { label: "Exterior Elevation and Cladding in Bangalore", href: "/exterior-elevation-and-cladding-in-bangalore" },
      { label: "Building Plan Approval in Bangalore", href: "/building-plan-approval-in-bangalore" },
    ],
    enquiryCard: "Building a retail showroom?",
    enquiry: "Hi, I'd like to discuss showroom construction in Bangalore with ACIPL.",
    closing: "Planning a showroom on a commercial plot?",
  },
  {
    slug: "educational-institution-interiors-in-bangalore",
    service: "office",
    serviceType: "Educational Institution Interior Design",
    primaryKeyword: "school and college interior design in bangalore",
    breadcrumbLabel: "Educational Institution Interiors in Bangalore",
    title: "School & College Interior Designers in Bangalore | ACIPL",
    description:
      "School, college, coaching centre and preschool interiors in Bangalore: classrooms, labs, libraries, staff rooms and washrooms. Call +91 99000 94942.",
    h1: "School & College Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "Safe, durable, well-lit classrooms, admin offices, libraries and common areas built to last.",
    image: "officeOpen",
    introHeading: "Learning spaces built for heavy daily wear and clear acoustics",
    intro: [
      "Schools, colleges, training institutes and preschools need interiors that balance focus, safety and remarkable durability. Classrooms require even glare-free lighting and clear acoustics; corridors and staircases need safe railings and tough wall finishes; admin offices and parent lounges set the institution's first impression.",
      "ACIPL designs and executes educational interiors and renovations across Bangalore — classrooms, smart-board walls, libraries, laboratories, staff rooms, admin offices, reception areas, washrooms and fire-safety door coordination.",
    ],
    context: {
      heading: "Planning around academic calendars and student safety",
      body: [
        "Most campus work happens in tight holiday windows or inside a separate wing while classes continue. We prepare phased schedules and keep tools, dust and noise strictly isolated from student areas.",
        "We also specify rounded edges where needed, slip-resistant flooring, washable wall paints, sturdy hardware and compliant stair/balcony railings.",
      ],
    },
    details: [
      {
        heading: "Campus spaces we design and build",
        bullets: [
          "Classrooms, seminar halls and coaching rooms with acoustic panels, writing boards and AV wiring.",
          "Libraries, reading lounges, custom book shelving, study desks and natural-light planning.",
          "Administrative offices, principal cabins, admission counters and parent waiting lounges.",
          "Computer labs, workstation rows, cable management and dedicated power/data layouts.",
          "Washroom blocks, drinking-water bays, fire doors, PVC ceilings and aluminium/uPVC glazing.",
        ],
      },
    ],
    trustHeading: "Why educational trusts choose ACIPL",
    faqHeading: "School and college interiors: common questions",
    faqs: [
      {
        question: "Do you supply workstations and study furniture for labs and offices?",
        answer: "Yes. Custom study desks, library shelving, lab tables and admin workstations can be supplied through our products and joinery division inside the same BOQ.",
      },
      {
        question: "Can you refurbish an existing school campus during term breaks?",
        answer: "Yes. We scope material procurement ahead of the break so on-site execution starts immediately once the building is handed over.",
      },
      {
        question: "Do you also handle campus civil extensions or extra classrooms?",
        answer: "Yes. As a design-and-build firm we take on both new floor/block construction and interior fit-outs.",
      },
    ],
    related: [
      { label: "Commercial Construction in Bangalore", href: "/commercial-construction-in-bangalore" },
      { label: "Office Fit-Out Contractors in Bangalore", href: "/office-fit-out-contractors-in-bangalore" },
      { label: "Commercial Building Renovation in Bangalore", href: "/commercial-building-renovation-in-bangalore" },
      { label: "Gypsum Partition and Ceiling in Bangalore", href: "/gypsum-partition-and-ceiling-in-bangalore" },
    ],
    enquiryCard: "Planning campus interiors?",
    enquiry: "Hi, I'd like a quote for school or college interiors in Bangalore from ACIPL.",
    closing: "Upgrading a school, college or institute?",
  },
  {
    slug: "coworking-space-interior-design-in-bangalore",
    service: "office",
    serviceType: "Coworking Space Interior Design",
    primaryKeyword: "coworking space interior design in bangalore",
    breadcrumbLabel: "Coworking Space Interior Design in Bangalore",
    title: "Coworking Space Interior Designers in Bangalore | ACIPL",
    description:
      "Coworking and managed office interior designers in Bangalore: hot desks, private cabins, phone booths, lounges and turnkey build by ACIPL.",
    h1: "Coworking Space Interior Designers in Bangalore",
    badge: BLR,
    subtitle: "High-yield managed offices balancing seat density, sound privacy and standout community lounges.",
    image: "officeWorkspace",
    introHeading: "Designed for seat efficiency, acoustic privacy and retention",
    intro: [
      "A coworking or managed office space succeeds on two numbers: usable seats per floor and how comfortable teams feel working there every day. Cramming desks without sound control drives tenants out; overbuilding lounges eats into revenue.",
      "ACIPL designs and builds coworking and managed workspaces across Bangalore — Koramangala, Indiranagar, HSR Layout, Outer Ring Road, Whitefield, Hebbal and the CBD — covering layout planning, workstations, glass cabins, phone booths, meeting rooms, pantries, electrical, data cabling and branding.",
    ],
    context: {
      heading: "Balancing open energy with quiet focus",
      body: [
        "We zone noisy community cafes, reception desks and event areas away from dedicated private cabins and enterprise suites, using double-glazed partitions, door seals and acoustic ceiling treatments where calls happen all day.",
        "Every desk gets clean floor or trunked power and LAN provisions so seating configurations stay flexible as member companies grow or shrink.",
      ],
    },
    details: [
      {
        heading: "Key elements of a coworking fit-out",
        table: {
          columns: ["Zone", "What we build"],
          rows: [
            ["Enterprise and private cabins", "Modular glass partitions, frosted privacy bands, workstations, lockers and access-control wiring"],
            ["Hot desks and flex zone", "Durable desk clusters, task lighting, charging boxes and ergonomic seating layout"],
            ["Meeting rooms and phone booths", "Acoustic panelling, AV/VC display backing, glass walls and booking-screen power"],
            ["Cafe, pantry and lounge", "Breakout counter, coffee station plumbing, tiered seating or lounge corners"],
            ["Base services", "High-density electrical, structured data cabling, fire/sprinkler tie-ins and HVAC coordination"],
          ],
        },
      },
    ],
    trustHeading: "Why workspace operators choose ACIPL",
    faqHeading: "Coworking space interiors: common questions",
    faqs: [
      {
        question: "Can you supply workstations and modular partitions together?",
        answer: "Yes. Workstations, storage units, glass partitions, ceiling works and services are quoted in one itemised BOQ with single-point accountability.",
      },
      {
        question: "Can you convert an old residential or commercial building into a coworking floor?",
        answer: "Yes. We check floor loads, electrical capacity, washroom counts and fire exits first, and handle the full civil and interior conversion.",
      },
      {
        question: "Do you handle multi-floor managed office rollouts?",
        answer: "Yes. We coordinate design standards, material specs and floor-by-floor execution across multi-storey buildings.",
      },
    ],
    related: [
      { label: "Office Fit-Out Contractors in Bangalore", href: "/office-fit-out-contractors-in-bangalore" },
      { label: "Startup Office Interior Design in Bangalore", href: "/startup-office-interior-design-in-bangalore" },
      { label: "Glass Partition Contractors in Bangalore", href: "/glass-partition-contractors-in-bangalore" },
      { label: "Small Office Interior Design in Bangalore", href: "/small-office-interior-design-in-bangalore" },
    ],
    enquiryCard: "Building a coworking floor?",
    enquiry: "Hi, I'd like a quote for coworking space interior design in Bangalore from ACIPL.",
    closing: "Planning a managed office or coworking space?",
  },

  // -------------------------------------------------------------------------
  // House construction — plot sizes, floors and formats
  // -------------------------------------------------------------------------
  {
    slug: "50x80-house-construction-in-bangalore",
    service: "construction",
    serviceType: "50x80 House Construction",
    primaryKeyword: "50x80 house construction in bangalore",
    breadcrumbLabel: "50x80 House Construction in Bangalore",
    title: "50x80 House Construction in Bangalore | 4000 sq ft | ACIPL",
    description:
      "House and villa construction on 50x80 (4,000 sq ft) plots in Bangalore: luxury villas, duplexes, multi-unit homes and landscaping. Call +91 99000 94942.",
    h1: "50x80 House Construction in Bangalore",
    badge: BLR,
    subtitle: "Architectural planning and turnkey execution for 4,000 sq ft BDA and gated-layout plots.",
    image: "villaPool",
    introHeading: "Making the most of a generous 4,000 sq ft plot",
    intro: [
      "A 50x80 plot (4,000 sq ft) is one of the largest standard residential plot sizes in Bangalore's established BDA layouts and premium gated communities. It gives room for genuine setbacks, landscaped gardens, covered multi-car parking, double-height living spaces, home lifts and even separate family or rental wings.",
      "ACIPL designs and builds 50x80 residences across Bangalore from soil test and architectural plans through structure, MEP services, facade detailing, landscaping and complete interiors under one accountable contract.",
    ],
    context: {
      heading: "Planning setbacks, light courts and future flexibility",
      body: [
        "On a large plot, poor planning wastes space in long dark corridors and oversized lobbies. We zone public entertaining rooms, private family suites, staff quarters and service yards cleanly so the house feels both grand and easy to run.",
        "We also plan rainwater harvesting, solar provisions, basement/stilt parking where appropriate, home automation conduits and elevator shafts inside the structural stage.",
      ],
    },
    details: [
      {
        heading: "Popular ways owners build on a 50x80 plot",
        table: {
          columns: ["Format", "What it typically accommodates"],
          rows: [
            ["Luxury G+1 or G+2 villa", "4BHK–5BHK family home, double-height living, home theatre, study, garden and 2–3 car parking"],
            ["Joint-family residence", "Independent floors or wings with shared courtyard/lift and privacy for each generation"],
            ["Multi-unit rental apartment", "Stilt parking plus multiple spacious 2BHK or 3BHK floors with lift and backup provisions"],
            ["Duplex + income floors", "Private top-floor duplex penthouse with rental units on lower floors and separate access"],
          ],
        },
        note: "Permissible floors, setbacks and coverage depend on your road width and local authority bylaws, checked before finalising plans.",
      },
    ],
    trustHeading: "Why 50x80 plot owners build with ACIPL",
    faqHeading: "50x80 house construction: common questions",
    faqs: [
      {
        question: "Do you handle both the villa construction and the complete interiors?",
        answer: "Yes. Designing construction and interiors together ensures ceiling heights, window sizes, concealed lighting and plumbing lines match your final interior plan.",
      },
      {
        question: "Can we include a home lift, terrace garden or courtyard?",
        answer: "Yes. Lift shafts, courtyard drainage, skylight framing and terrace waterproofing are engineered into the structural drawings from the start.",
      },
      {
        question: "What decides the budget of a 50x80 build?",
        answer: "Built-up area, number of floors, soil conditions, structural complexity, facade treatment and finishing material specs. We prepare a detailed estimate with named brands after a plot visit.",
      },
    ],
    related: [
      { label: "40x60 House Construction in Bangalore", href: "/40x60-house-construction-in-bangalore" },
      { label: "Villa Construction in Bangalore", href: "/villa-construction-in-bangalore" },
      { label: "Luxury House Construction in Bangalore", href: "/luxury-house-construction-in-bangalore" },
      { label: "House Construction with Home Lift in Bangalore", href: "/house-construction-with-home-lift-in-bangalore" },
    ],
    enquiryCard: "Own a 50x80 plot in Bangalore?",
    enquiry: "Hi, I'd like to discuss building on a 50x80 plot in Bangalore with ACIPL.",
    closing: "Ready to plan your 50x80 home?",
  },
  {
    slug: "25x40-house-construction-in-bangalore",
    service: "construction",
    serviceType: "25x40 House Construction",
    primaryKeyword: "25x40 house construction in bangalore",
    breadcrumbLabel: "25x40 House Construction in Bangalore",
    title: "25x40 House Construction in Bangalore | 1000 sq ft | ACIPL",
    description:
      "House construction on 25x40 (1,000 sq ft) plots in Bangalore: smart G+1, G+2 duplex and rental floor plans, turnkey execution. Call +91 99000 94942.",
    h1: "25x40 House Construction in Bangalore",
    badge: BLR,
    subtitle: "Light-filled, practical floor plans engineered for 1,000 sq ft residential sites.",
    image: "houseTimber",
    introHeading: "Smart planning makes a 1,000 sq ft plot feel generous",
    intro: [
      "A 25x40 plot sits neatly between compact 20x30 sites and standard 30x40 plots. With thoughtful stair placement, open living-dining zoning and well-placed skylights or ventilation shafts, a 25x40 site easily supports a comfortable family duplex or a mixed home-and-rental layout.",
      "ACIPL handles 25x40 house construction end to end across Bangalore — soil check, custom plans, elevation, approvals paperwork, structure, services, finishing and interiors.",
    ],
    context: {
      heading: "Avoiding dark centre rooms on narrow plots",
      body: [
        "On a 25-foot-wide plot, the biggest design mistake is letting the staircase and toilets block daylight from reaching the middle of the house. We tuck services along one edge, keep circulation tight and introduce shafts or skylight stairs so every room breathes.",
        "Where parking is needed on the ground floor, we carefully align columns so car entry and turning remain effortless.",
      ],
    },
    details: [
      {
        heading: "Common layouts for a 25x40 plot",
        table: {
          columns: ["Option", "Typical layout"],
          rows: [
            ["G+1 family house", "Parking and living/kitchen below; bedrooms and family sit-out above"],
            ["Stilt + G+2 duplex", "Covered parking at stilt level with spacious 3BHK duplex across upper floors"],
            ["Ground rental + duplex", "Compact 1BHK/2BHK rental unit at ground level with family duplex above"],
            ["Rental floors (G+2 / G+3)", "Self-contained 1BHK or compact 2BHK units per floor subject to applicable bylaws"],
          ],
        },
        note: "Actual setbacks and permissible floors are confirmed against your plot's road width and sanction authority rules.",
      },
    ],
    trustHeading: "Why 25x40 plot owners choose ACIPL",
    faqHeading: "25x40 house construction: common questions",
    faqs: [
      {
        question: "Can a car fit inside a 25x40 plot with a staircase?",
        answer: "Usually yes — a well-placed dog-leg or straight edge stair leaves clear width for car parking plus two-wheeler space, confirmed during feasibility planning.",
      },
      {
        question: "Can you follow Vastu on a 25x40 site?",
        answer: "Yes. We prepare Vastu-aligned layouts for east, west, north and south-facing 25x40 plots while still prioritising daylight and ventilation.",
      },
      {
        question: "Are materials and stage payments written in the contract?",
        answer: "Yes. Cement, steel, blocks, electrical, plumbing and finishing specs are named upfront, with payments tied to completed stages.",
      },
    ],
    related: [
      { label: "20x30 House Construction in Bangalore", href: "/20x30-house-construction-in-bangalore" },
      { label: "30x40 House Construction in Bangalore", href: "/30x40-house-construction-in-bangalore" },
      { label: "Duplex House Construction in Bangalore", href: "/duplex-house-construction-in-bangalore" },
      { label: "House Plan and Elevation Design in Bangalore", href: "/house-plan-and-elevation-design-in-bangalore" },
    ],
    enquiryCard: "Own a 25x40 plot?",
    enquiry: "Hi, I'd like to discuss building on a 25x40 plot in Bangalore with ACIPL.",
    closing: "Ready to design your 25x40 home?",
  },
  {
    slug: "30x60-house-construction-in-bangalore",
    service: "construction",
    serviceType: "30x60 House Construction",
    primaryKeyword: "30x60 house construction in bangalore",
    breadcrumbLabel: "30x60 House Construction in Bangalore",
    title: "30x60 House Construction in Bangalore | 1800 sq ft | ACIPL",
    description:
      "Turnkey house construction on 30x60 (1,800 sq ft) plots in Bangalore: duplex villas, rental floors, Vastu plans and interiors. Call +91 99000 94942.",
    h1: "30x60 House Construction in Bangalore",
    badge: BLR,
    subtitle: "Extra depth on a 1,800 sq ft plot opens room for courtyards, parking and spacious bedrooms.",
    image: "villaWhite",
    introHeading: "Turning a deep 30x60 plot into a bright, airy home",
    intro: [
      "A 30x60 plot (1,800 sq ft) offers generous depth compared to a standard 30x40 site. Used well, those extra 20 feet give you comfortable rear setbacks, a courtyard or light well, larger kitchens with utility zones, spacious bedrooms and easy parking.",
      "ACIPL manages 30x60 construction end to end in Bangalore — feasibility check, architectural and structural design, plan sanction paperwork, stage-wise construction and optional turnkey interiors.",
    ],
    context: {
      heading: "Solving the depth challenge on 30x60 sites",
      body: [
        "Deep rectangular plots stay bright only when light is brought into the centre third of the plan. We use double-height dining areas, landscaped internal courts, generous side windows and open stairwells so the middle of the home never feels closed in.",
        "The extra depth also makes two-unit rental floors or generous 3BHK single-floor layouts work comfortably without cramped corridors.",
      ],
    },
    details: [
      {
        heading: "Ways owners use a 30x60 plot",
        bullets: [
          "Spacious single-family 3BHK or 4BHK duplex with front lawn and covered parking.",
          "Ground-floor 2BHK rental or parents' home with a private 3BHK duplex above.",
          "Multi-floor rental layout with spacious 2BHK units or paired 1BHK units per floor.",
          "Home with a compact office/studio facing the front road and private family quarters behind.",
        ],
      },
    ],
    trustHeading: "Why 30x60 plot owners build with ACIPL",
    faqHeading: "30x60 house construction: common questions",
    faqs: [
      {
        question: "How does a 30x60 plot differ from a 30x50 plot in planning?",
        answer: "The extra 10 feet of depth makes room for a true utility/sit-out zone, an internal light court, or a much more comfortable parking bay without squeezing living rooms.",
      },
      {
        question: "Can you provide structural drawings for future floors?",
        answer: "Yes. If you build G+1 now but plan to add another floor later, we design columns and footings for the intended final load upfront.",
      },
      {
        question: "Do you handle interiors after the civil structure finishes?",
        answer: "Yes. Our in-house interior team delivers kitchens, wardrobes, TV units, false ceilings and painting right after handover.",
      },
    ],
    related: [
      { label: "30x50 House Construction in Bangalore", href: "/30x50-house-construction-in-bangalore" },
      { label: "40x60 House Construction in Bangalore", href: "/40x60-house-construction-in-bangalore" },
      { label: "Vastu Compliant House Construction in Bangalore", href: "/vastu-compliant-house-construction-in-bangalore" },
      { label: "Duplex Plus Rental House Construction in Bangalore", href: "/duplex-plus-rental-house-construction-in-bangalore" },
    ],
    enquiryCard: "Own a 30x60 plot?",
    enquiry: "Hi, I'd like to discuss building on a 30x60 plot in Bangalore with ACIPL.",
    closing: "Ready to build on your 30x60 site?",
  },
  {
    slug: "g-plus-1-house-construction-in-bangalore",
    service: "construction",
    serviceType: "G+1 House Construction",
    primaryKeyword: "g+1 house construction in bangalore",
    breadcrumbLabel: "G+1 House Construction in Bangalore",
    title: "G+1 House Construction in Bangalore | Turnkey | ACIPL",
    description:
      "G+1 independent house and duplex construction in Bangalore: drawings, plan sanction, stage-wise construction and interiors. Call +91 99000 94942.",
    h1: "G+1 House Construction in Bangalore",
    badge: BLR,
    subtitle: "Well-proportioned two-storey homes engineered for today and ready for future growth.",
    image: "villaRoof",
    introHeading: "Two-storey homes designed around family life",
    intro: [
      "A G+1 house remains the most popular format for independent homeowners across Bangalore — whether it is a single-family duplex with bedrooms upstairs and living below, or two separate 2BHK floors built for a joint family or one rental income unit.",
      "ACIPL takes your G+1 house from plot inspection and soil test through drawings, plan sanction paperwork, structure, plumbing, electrical, finishes and optional interiors under one contract.",
    ],
    context: {
      heading: "Planning future expansion at the foundation stage",
      body: [
        "Many owners start with G+1 today and want the option to add a second floor years later. We ask about that before structural design begins so footing sizes, column reinforcement, staircase headroom and plumbing risers are ready for expansion.",
        "We also plan water tanks, sump sizing, rainwater harvesting and solar wiring so the roof stays clean and functional.",
      ],
    },
    details: [
      {
        heading: "G+1 layout options",
        table: {
          columns: ["Layout type", "Best suited for"],
          rows: [
            ["Internal duplex", "Single family wanting connected living below and quiet bedrooms upstairs"],
            ["Two independent units", "Parents on ground floor and children upstairs, or owner + rental income"],
            ["Semi-covered parking + compact ground", "Plots where ground parking sits alongside a 1BHK/study and main home above"],
          ],
        },
      },
    ],
    trustHeading: "Why families build G+1 homes with ACIPL",
    faqHeading: "G+1 house construction: common questions",
    faqs: [
      {
        question: "Can we build G+1 now and add a floor later?",
        answer: "Yes. Tell us during design and we engineer the foundation and columns for future floors, leaving starter bars safely protected.",
      },
      {
        question: "Do you handle both external elevation and interior design?",
        answer: "Yes. Elevation 3D views are part of design sign-off, and interiors can be planned alongside construction drawings so points match.",
      },
      {
        question: "How are construction payments structured?",
        answer: "Payments are tied to completed construction stages — foundation, plinth, slabs, blockwork, plaster and finishing — written clearly into the contract.",
      },
    ],
    related: [
      { label: "G+2 House Construction in Bangalore", href: "/g-plus-2-house-construction-in-bangalore" },
      { label: "G+3 House Construction in Bangalore", href: "/g-plus-3-house-construction-in-bangalore" },
      { label: "Duplex House Construction in Bangalore", href: "/duplex-house-construction-in-bangalore" },
      { label: "House Construction Process in Bangalore", href: "/house-construction-process-in-bangalore" },
    ],
    enquiryCard: "Planning a G+1 house?",
    enquiry: "Hi, I'd like a quote for G+1 house construction in Bangalore from ACIPL.",
    closing: "Ready to start your G+1 home?",
  },
  {
    slug: "g-plus-4-house-construction-in-bangalore",
    service: "construction",
    serviceType: "G+4 Residential Construction",
    primaryKeyword: "g+4 building construction in bangalore",
    breadcrumbLabel: "G+4 Building Construction in Bangalore",
    title: "G+4 Apartment & Building Construction Bangalore | ACIPL",
    description:
      "G+4 residential and stilt+4 building construction in Bangalore: structural engineering, lift core, parking, MEP and approvals support. Call +91 99000 94942.",
    h1: "G+4 Apartment & Residential Construction in Bangalore",
    badge: BLR,
    subtitle: "Multi-floor residential and rental buildings engineered for safety, parking and durability.",
    image: "houseFourStorey",
    introHeading: "Multi-storey residential buildings built to engineering discipline",
    intro: [
      "Once a project reaches four upper floors (G+4 or Stilt+4), structural loads, soil testing, lift cores, fire safety, water storage and separate electricity metering matter far more than on a small house. Quality control during every column, beam and slab pour protects the building for decades.",
      "ACIPL constructs multi-storey residential, apartment and rental buildings across Bangalore where permissible by local authority bylaws, coordinating structural design, MEP drawings, lift shafts, stilt parking and turnkey finishing.",
    ],
    context: {
      heading: "Check road width, setbacks and approvals first",
      body: [
        "Building height and permissible floors in Bangalore depend strictly on plot size, abutting road width and the rules of your local planning authority. Before committing to a floor count, we verify feasibility and prepare compliant architectural drawings.",
        "Proper sump, overhead tank, STP/drainage planning where applicable, transformer/BESCOM load planning and parking clearance prevent expensive bottlenecks at handover.",
      ],
    },
    details: [
      {
        heading: "What a multi-floor building project requires",
        bullets: [
          "Geotechnical soil testing and structural design tailored to G+4 / Stilt+4 loads.",
          "Dedicated lift core, staircase headroom, natural ventilation shafts and lobby lighting.",
          "Individual floor metering, intercom/CCTV conduits, DG backup provision and plumbing manifolds.",
          "Waterproofing across wet areas, lift pits, sumps, terraces and external walls.",
          "Stage-wise quality checks and written material specifications named in the contract.",
        ],
      },
    ],
    trustHeading: "Why plot owners choose ACIPL for multi-floor builds",
    faqHeading: "G+4 building construction: common questions",
    faqs: [
      {
        question: "Do you check whether G+4 is allowed on my plot?",
        answer: "Yes. We review your plot dimensions, road width and applicable planning bylaws before finalising the floor count and submitting plan-sanction drawings.",
      },
      {
        question: "Is soil testing included in feasibility planning?",
        answer: "We coordinate soil testing before structural foundation design, because multi-floor loads require verified bearing capacity data.",
      },
      {
        question: "Can you also complete modular interiors for the apartments?",
        answer: "Yes. Our interior division can handle kitchens, wardrobes and finishes across all flats once the civil structure is complete.",
      },
    ],
    related: [
      { label: "Apartment Building Construction in Bangalore", href: "/apartment-building-construction-in-bangalore" },
      { label: "G+3 House Construction in Bangalore", href: "/g-plus-3-house-construction-in-bangalore" },
      { label: "Stilt Parking House Construction in Bangalore", href: "/stilt-parking-house-construction-in-bangalore" },
      { label: "House Construction with Home Lift in Bangalore", href: "/house-construction-with-home-lift-in-bangalore" },
    ],
    enquiryCard: "Planning a multi-floor building?",
    enquiry: "Hi, I'd like to discuss G+4 building construction in Bangalore with ACIPL.",
    closing: "Building a multi-storey residential project?",
  },
  {
    slug: "ground-floor-house-construction-in-bangalore",
    service: "construction",
    serviceType: "Ground Floor House Construction",
    primaryKeyword: "ground floor house construction in bangalore",
    breadcrumbLabel: "Ground Floor House Construction in Bangalore",
    title: "Ground Floor House Construction in Bangalore | ACIPL",
    description:
      "Single-storey ground floor house construction in Bangalore: step-free senior-friendly layouts, strong future-ready foundations and turnkey delivery.",
    h1: "Ground Floor House Construction in Bangalore",
    badge: BLR,
    subtitle: "Comfortable single-level homes built with zero stairs today and expansion-ready footings for tomorrow.",
    image: "villaWhite",
    introHeading: "Simple, accessible single-level living on your own plot",
    intro: [
      "A single-storey ground floor house works brilliantly for retired couples, families preferring step-free living, or owners building in phases — completing a comfortable 2BHK or 3BHK now and adding an upper floor later when budget or family size grows.",
      "ACIPL builds ground floor independent houses across Bangalore with clean ventilation, thoughtful plumbing, proper waterproofing and structural options to support future vertical expansion.",
    ],
    context: {
      heading: "Build the foundation once — expand later without regret",
      body: [
        "Even if you only need one floor today, ask upfront whether you may build a first or second floor later. Designing stronger footings, plinth beams and an exterior staircase stub now is far more practical than retrofitting columns later.",
        "Single-floor houses also benefit from wider doors, minimal level changes, generous daylight and cool roof insulation or waterproofing.",
      ],
    },
    details: [
      {
        heading: "Key decisions for a ground floor house",
        bullets: [
          "Deciding foundation load capacity: ground-only versus expansion-ready for G+1 / G+2.",
          "Step-free entry ramp, wider doorways and comfortable bathroom layouts for long-term accessibility.",
          "Staircase placement along a setback or side wall if an upper floor is planned later.",
          "Cross-ventilation, overhang sunshades and terrace waterproofing for cooler interiors.",
        ],
      },
    ],
    trustHeading: "Why homeowners build single-floor homes with ACIPL",
    faqHeading: "Ground floor house construction: common questions",
    faqs: [
      {
        question: "Can I add a first floor years later?",
        answer: "Yes, provided the footings, columns and soil bearing capacity are designed for the extra floors during initial construction.",
      },
      {
        question: "Do you handle senior-friendly bathroom and doorway planning?",
        answer: "Yes. Anti-slip tiling, grab-bar backing, walk-in showers without high ledges and wider doors can be designed right into the floor plan.",
      },
      {
        question: "Do you also execute the kitchen and wardrobes?",
        answer: "Yes. As a design-and-build firm we take the home straight through modular kitchen, wardrobes, electrical, painting and handover.",
      },
    ],
    related: [
      { label: "G+1 House Construction in Bangalore", href: "/g-plus-1-house-construction-in-bangalore" },
      { label: "Senior-Friendly Home Interior in Bangalore", href: "/senior-friendly-home-interior-in-bangalore" },
      { label: "30x40 House Construction in Bangalore", href: "/30x40-house-construction-in-bangalore" },
      { label: "Independent House Construction in Bangalore", href: "/independent-house-construction-in-bangalore" },
    ],
    enquiryCard: "Building a single-floor home?",
    enquiry: "Hi, I'd like a quote for ground floor house construction in Bangalore from ACIPL.",
    closing: "Planning a ground floor house?",
  },
  {
    slug: "pg-building-construction-in-bangalore",
    service: "construction",
    serviceType: "PG Building Construction",
    primaryKeyword: "pg building construction in bangalore",
    breadcrumbLabel: "PG Building Construction in Bangalore",
    title: "PG Building Construction Contractors in Bangalore | ACIPL",
    description:
      "PG and co-living building construction in Bangalore: high-efficiency room layouts, attached baths, dining, water and power planning. Call +91 99000 94942.",
    h1: "PG & Co-Living Building Construction in Bangalore",
    badge: BLR,
    subtitle: "High-occupancy PG and student/IT housing engineered for low maintenance and durable finishes.",
    image: "houseFourStorey",
    introHeading: "Built for room yield, water reliability and low upkeep",
    intro: [
      "A paying guest (PG) or co-living building around IT corridors like Electronic City, Whitefield, Marathahalli, Hebbal, Manyata Tech Park, Koramangala or Yelahanka student belts works like a small hospitality property. Heavy daily water use, constant turnover, shared dining and rooftop laundry require smarter engineering than a regular residential block.",
      "ACIPL designs and constructs PG and co-living buildings across Bangalore — optimising room dimensions for single/twin/triple sharing, attached bath shafts, durable finishes, plumbing manifolds, solar water heating provisions, lift cores and fire-safe circulation.",
    ],
    context: {
      heading: "Where PG buildings succeed or run into maintenance trouble",
      body: [
        "Cutting corners on bathroom waterproofing, plumbing pipe sizing, electrical load or stair widths creates constant complaints once rooms are occupied. We design accessible plumbing shafts, oversized hot-water/solar lines, heavy-duty anti-slip flooring and individual room MCBs.",
        "Every floor count and room layout is checked against applicable local bylaws, setbacks, ventilation and fire-safety requirements before work begins.",
      ],
    },
    details: [
      {
        heading: "Key features we plan in a PG building",
        table: {
          columns: ["System", "Practical design focus"],
          rows: [
            ["Room layout", "Flexible room widths supporting single, double or triple sharing with wardrobe niches and daylight"],
            ["Bathrooms and shafts", "Attached baths with full waterproofing, external service shafts and easy maintenance access"],
            ["Common zones", "Reception/security desk, dining hall, commercial-style pantry, washing area and two-wheeler parking"],
            ["Electrical and Wi-Fi", "Adequate room circuits, ceiling AP conduits, CCTV wiring, inverter/DG backup and solar provisions"],
            ["Durable finishes", "Vitrified tiles, washable corridor paint, sturdy metal railings, aluminium/uPVC windows and lockable wardrobes"],
          ],
        },
      },
    ],
    trustHeading: "Why rental investors build PG projects with ACIPL",
    faqHeading: "PG building construction: common questions",
    faqs: [
      {
        question: "Can you build turnkey including wardrobes, beds and kitchen?",
        answer: "Yes. After civil construction finishes, our interior and joinery team can fit durable modular wardrobes, study ledges, dining tables and pantry units under one contract.",
      },
      {
        question: "Do you handle co-living conversions of older buildings?",
        answer: "Yes. We assess structure, plumbing, electrical load and waterproofing first, then plan room partitioning, bathroom additions and common-area upgrades.",
      },
      {
        question: "How do you prevent bathroom seepage in high-use PG buildings?",
        answer: "Sunken-slab waterproofing, proper floor slopes, quality concealed plumbing tested under pressure before tiling, and sealed joints keep seepage down long term.",
      },
    ],
    related: [
      { label: "Rental Building Construction in Bangalore", href: "/rental-building-construction-in-bangalore" },
      { label: "Apartment Building Construction in Bangalore", href: "/apartment-building-construction-in-bangalore" },
      { label: "Stilt Parking House Construction in Bangalore", href: "/stilt-parking-house-construction-in-bangalore" },
      { label: "House Construction in Electronic City", href: "/house-construction-in-electronic-city" },
    ],
    enquiryCard: "Building a PG or co-living property?",
    enquiry: "Hi, I'd like to discuss PG building construction in Bangalore with ACIPL.",
    closing: "Planning a PG or co-living project?",
  },
  {
    slug: "corner-plot-house-construction-in-bangalore",
    service: "construction",
    serviceType: "Corner Plot House Construction",
    primaryKeyword: "corner plot house construction in bangalore",
    breadcrumbLabel: "Corner Plot House Construction in Bangalore",
    title: "Corner Plot House Construction in Bangalore | Dual Facade | ACIPL",
    description:
      "Corner plot house construction in Bangalore: dual-road elevation design, cross-ventilation, separate rental entries and setback planning. Call +91 99000 94942.",
    h1: "Corner Plot House Construction in Bangalore",
    badge: BLR,
    subtitle: "Turning two-side road frontage into standout elevation, daylight and smarter access.",
    image: "houseTimber",
    introHeading: "Two open facades deserve two-sided architecture",
    intro: [
      "A corner plot is one of the most valuable residential sites in Bangalore — it offers natural light on two sides, strong cross-ventilation, flexible gate placement and dramatic street presence. Too many corner houses waste that advantage with a blank side wall and cramped parking.",
      "ACIPL designs and builds corner plot homes and mixed-use buildings across Bangalore, treating both road-facing sides as finished elevations and planning gates, setbacks, balconies and entries cleanly.",
    ],
    context: {
      heading: "Using two road sides for privacy and income",
      body: [
        "If you are building a family duplex plus rental floors — or a small home-office or retail ground floor where zoning permits — a corner site lets tenants and family enter from different roads, giving complete privacy.",
        "We also plan corner compound walls, sightline clearance at the road junction, stormwater drains and shading so afternoon sun on west or south-facing corner glass is controlled.",
      ],
    },
    details: [
      {
        heading: "Corner-plot planning advantages",
        bullets: [
          "Two-sided architectural elevation combining balconies, fins, louvres and glazing.",
          "Superior daylight and cross-ventilation across bedrooms, kitchens and stairwells.",
          "Option for separate pedestrian/car gates or independent entry for rental tenants.",
          "Careful Vastu orientation flexibility for north-east, north-west, south-east or south-west corners.",
          "External solar/heat-gain management through deep chajjas, cladding and insulated windows.",
        ],
      },
    ],
    trustHeading: "Why corner-plot owners build with ACIPL",
    faqHeading: "Corner plot house construction: common questions",
    faqs: [
      {
        question: "How do setbacks work on a corner plot?",
        answer: "Corner plots face road-facing setback norms on both open sides depending on your planning authority and road widths. We verify exact setbacks during feasibility before drafting plans.",
      },
      {
        question: "Does a corner house cost more to finish?",
        answer: "Because two sides are exposed as finished elevations with more windows and balconies, facade cladding, glazing and exterior paint quantities are typically higher than an interior plot. We itemise that clearly in your estimate.",
      },
      {
        question: "Can we place a staircase or lift at the corner or blind wall?",
        answer: "Usually placing service cores along the blind interior walls keeps the two bright road-facing sides free for living rooms, balconies and main bedrooms.",
      },
    ],
    related: [
      { label: "Odd Site House Construction in Bangalore", href: "/odd-site-house-construction-in-bangalore" },
      { label: "Vastu Compliant House Construction in Bangalore", href: "/vastu-compliant-house-construction-in-bangalore" },
      { label: "Exterior Elevation and Cladding in Bangalore", href: "/exterior-elevation-and-cladding-in-bangalore" },
      { label: "House Plan and Elevation Design in Bangalore", href: "/house-plan-and-elevation-design-in-bangalore" },
    ],
    enquiryCard: "Own a corner plot?",
    enquiry: "Hi, I'd like to discuss corner plot house construction in Bangalore with ACIPL.",
    closing: "Ready to design your corner-plot home?",
  },
  {
    slug: "odd-site-house-construction-in-bangalore",
    service: "construction",
    serviceType: "Odd-Size Plot House Construction",
    primaryKeyword: "odd site house construction in bangalore",
    breadcrumbLabel: "Odd-Size Plot House Construction in Bangalore",
    title: "Odd-Size Plot House Construction in Bangalore | ACIPL",
    description:
      "Custom house construction on odd-shaped, narrow and irregular plots in Bangalore: surveyed plans, zero-waste layouts and turnkey build. Call +91 99000 94942.",
    h1: "Odd-Size & Irregular Plot House Construction in Bangalore",
    badge: BLR,
    subtitle: "Custom floor plans that square off usable rooms and turn awkward angles into smart storage or courtyards.",
    image: "villaRoof",
    introHeading: "Standard templates fail on irregular Bangalore plots",
    intro: [
      "Tapered sites, trapezoidal corners, L-shaped leftovers and odd-dimension layouts (like 27x43, 33x48 or angled road-widening plots) are common across older Bangalore neighbourhoods and private layouts. Downloading a standard rectangular floor plan wastes prime floor area in awkward triangular corners.",
      "ACIPL starts every odd-site project with an exact physical site survey, then drafts custom architectural and structural plans that keep main living spaces square and turn irregular edges into gardens, parking pockets, wardrobes, pooja niches or utility yards.",
    ],
    context: {
      heading: "Where angled edges actually help",
      body: [
        "Instead of squeezing bedrooms into skewed walls, we anchor living rooms, kitchens and bedrooms on a clean orthogonal grid and push the diagonal boundary into setbacks, planters, stair landings or external storage.",
        "Structural grids are carefully engineered so beams and columns stay neat, hidden inside walls, and economical to build.",
      ],
    },
    details: [
      {
        heading: "How we approach an irregular plot",
        bullets: [
          "Total-station or measured boundary survey checking actual site dimensions against title documents.",
          "Zoning square habitable rooms first and allocating angled leftovers to shafts, parking, utility or greenery.",
          "Practical Vastu alignment where requested without sacrificing daylight or usable room widths.",
          "Tailored structural column placement to avoid awkward projections inside rooms.",
        ],
      },
    ],
    trustHeading: "Why owners of irregular sites choose ACIPL",
    faqHeading: "Odd-site construction: common questions",
    faqs: [
      {
        question: "Do you verify the plot dimensions before drawing plans?",
        answer: "Yes. We measure the actual boundaries on site (and recommend a survey check where walls differ from documents) before locking architectural drawings.",
      },
      {
        question: "Will odd-shaped rooms make furniture and interiors difficult?",
        answer: "Because we square off the main bedrooms, kitchen and living spaces and push angled edges into utility or landscape zones, standard and modular interiors fit cleanly.",
      },
      {
        question: "Can you build duplex or rental homes on an odd site?",
        answer: "Yes, subject to applicable road width and local setback bylaws. We test both single-family and mixed rental options during planning.",
      },
    ],
    related: [
      { label: "Corner Plot House Construction in Bangalore", href: "/corner-plot-house-construction-in-bangalore" },
      { label: "House Plan and Elevation Design in Bangalore", href: "/house-plan-and-elevation-design-in-bangalore" },
      { label: "Structural Design Services in Bangalore", href: "/structural-design-services-in-bangalore" },
      { label: "Building Contractors in Bangalore", href: "/building-contractors-in-bangalore" },
    ],
    enquiryCard: "Have an irregular or odd-size plot?",
    enquiry: "Hi, I'd like to discuss building on an odd-size plot in Bangalore with ACIPL.",
    closing: "Let's turn your tricky plot into a great home",
  },
  {
    slug: "luxury-house-construction-in-bangalore",
    service: "construction",
    serviceType: "Luxury House Construction",
    primaryKeyword: "luxury house construction in bangalore",
    breadcrumbLabel: "Luxury House Construction in Bangalore",
    title: "Luxury House Construction Company in Bangalore | ACIPL",
    description:
      "Bespoke luxury house and villa construction in Bangalore: elevations, double-height spaces, home lifts and turnkey interiors. Call +91 99000 94942.",
    h1: "Luxury House Construction in Bangalore",
    badge: BLR,
    subtitle: "Architectural residences executed with disciplined supervision, fine finishes and seamless interiors.",
    image: "villaGarden",
    introHeading: "Precision execution from foundation to final lighting scene",
    intro: [
      "What separates a luxury home from an ordinary big house is not just marble or expensive taps — it is proportion, ceiling height, natural light, acoustic calm, crisp tile and stone junctions, concealed services and zero clutter.",
      "ACIPL executes bespoke luxury homes and villas across Bangalore — Whitefield, Devanahalli, Yelahanka, Sahakar Nagar, Sadashivanagar, Indiranagar, Koramangala, Jayanagar and Sarjapur Road — integrating architectural design, structural engineering, facade finishes, landscaping and complete interior execution under one accountable team.",
    ],
    context: {
      heading: "Detailing that happens long before tiles arrive",
      body: [
        "Flush skirting, recessed curtain pelmets, concealed AC diffusers, shadow-gap ceilings, lift shafts and home-automation conduits all have to be planned during the civil stage. Fixing them later compromises finishes.",
        "We coordinate every material sample, mock-up and lighting layer with you in advance and document specifications by brand and grade inside the contract.",
      ],
    },
    details: [
      {
        heading: "Hallmarks of our luxury residential builds",
        table: {
          columns: ["Element", "Design and build focus"],
          rows: [
            ["Architecture and volumes", "Double-height living areas, skylights, courtyards, cantilevered slabs and private terraces"],
            ["Facade and glazing", "Natural stone, timber-finish cladding, custom louvres, large-span aluminium or uPVC glazing"],
            ["MEP and comfort", "VRV/ductable AC coordination, home lift shaft, heat-pump/solar provisions and automation conduits"],
            ["Flooring and bathrooms", "Large-format stone/vitrified laying, precision waterproofing, glass enclosures and vanity millwork"],
            ["Integrated interiors", "In-house execution of kitchens, walk-in wardrobes, pooja rooms, lounges and entertainment suites"],
          ],
        },
      },
    ],
    trustHeading: "Why discerning homeowners build with ACIPL",
    faqHeading: "Luxury house construction: common questions",
    faqs: [
      {
        question: "Can we choose our own marble, sanitaryware and architectural fittings?",
        answer: "Yes. Contracts specify material allowances transparently so you can hand-pick stone slabs, tiles, sanitaryware, lighting and hardware from showrooms.",
      },
      {
        question: "Do you work alongside our independent architect if we already have one?",
        answer: "Yes. We can execute turnkey from your architect's GFC drawings or provide complete in-house architectural, structural and interior design.",
      },
      {
        question: "How do you maintain finish quality on site?",
        answer: "A dedicated site engineer oversees daily execution, material checks, curing, waterproofing tests and mock-ups, with regular photo updates shared with you.",
      },
    ],
    related: [
      { label: "Villa Construction in Bangalore", href: "/villa-construction-in-bangalore" },
      { label: "Luxury Interior Designers in Bangalore", href: "/luxury-interior-designers-in-bangalore" },
      { label: "50x80 House Construction in Bangalore", href: "/50x80-house-construction-in-bangalore" },
      { label: "Villa Interior Design in Bangalore", href: "/villa-interior-design-in-bangalore" },
    ],
    enquiryCard: "Planning a bespoke luxury home?",
    enquiry: "Hi, I'd like to discuss luxury house construction in Bangalore with ACIPL.",
    closing: "Building a signature residence in Bangalore?",
  },
  {
    slug: "duplex-plus-rental-house-construction-in-bangalore",
    service: "construction",
    serviceType: "Duplex and Rental House Construction",
    primaryKeyword: "duplex with rental house construction bangalore",
    breadcrumbLabel: "Duplex Plus Rental House Construction in Bangalore",
    title: "Duplex + Rental House Construction in Bangalore | ACIPL",
    description:
      "Build a family duplex plus rental floors in Bangalore: separate stairs, parking, independent meters and privacy-first planning. Call +91 99000 94942.",
    h1: "Duplex + Rental Floor House Construction in Bangalore",
    badge: BLR,
    subtitle: "Live comfortably upstairs while keeping steady rental floors completely separate below.",
    image: "houseFourStorey",
    introHeading: "Combining your dream home with long-term rental income",
    intro: [
      "Across Bangalore — from Yelahanka and Thanisandra to JP Nagar, Banashankari, Vijayanagar and KR Puram — one of the smartest ways homeowners use a 30x40, 30x50 or 40x60 plot is combining one or two rental floors with a spacious owner's duplex above.",
      "ACIPL plans and constructs duplex-plus-rental homes so the family residence never feels like a tenant block: separate circulation, independent water/power metering, sound-isolated floor slabs, smart parking and bright upper-floor living.",
    ],
    context: {
      heading: "Privacy, parking and plumbing planned independently",
      body: [
        "Good rental-plus-owner plans avoid shared balconies, overlapping front doors and noisy stairwells running past owner bedrooms. External or semi-enclosed stairs serve rental floors while an internal stair — or lift with access control — serves the owner's duplex.",
        "Individual BESCOM meters, water control valves, dedicated geyser/AC lines and clearly marked parking slots keep tenant management effortless.",
      ],
    },
    details: [
      {
        heading: "Popular combinations across Bangalore plot sizes",
        table: {
          columns: ["Plot size", "Common owner + rental mix"],
          rows: [
            ["30x40", "Ground parking + 1BHK/2BHK rental unit(s), private duplex on upper floors"],
            ["30x50", "Parking + full 2BHK rental floor, spacious 3BHK duplex above"],
            ["40x60", "Stilt parking + two rental floors, penthouse-style 3BHK/4BHK owner floor with lift"],
          ],
        },
        note: "Permissible floor counts and setbacks depend on road width and local authority rules.",
      },
    ],
    trustHeading: "Why Bangalore families choose ACIPL",
    faqHeading: "Duplex + rental construction: common questions",
    faqs: [
      {
        question: "Can we finish our duplex to a higher spec than the rental floors?",
        answer: "Yes. We quote finishing allowances separately for owner floors and rental floors so you spend premium budgets only where your family lives.",
      },
      {
        question: "Can a lift stop on all floors with key or access control?",
        answer: "Yes. Many owners install a compact lift stopping at stilt parking and rental floors, with key/card restriction on the private top duplex.",
      },
      {
        question: "Do you handle interiors for both the duplex and rental kitchens?",
        answer: "Yes. We deliver bespoke interiors for the owner's duplex alongside practical, durable modular kitchens and wardrobes for rental units.",
      },
    ],
    related: [
      { label: "Rental Building Construction in Bangalore", href: "/rental-building-construction-in-bangalore" },
      { label: "Duplex House Construction in Bangalore", href: "/duplex-house-construction-in-bangalore" },
      { label: "30x40 House Construction in Bangalore", href: "/30x40-house-construction-in-bangalore" },
      { label: "Stilt Parking House Construction in Bangalore", href: "/stilt-parking-house-construction-in-bangalore" },
    ],
    enquiryCard: "Planning a duplex + rental home?",
    enquiry: "Hi, I'd like to discuss duplex plus rental house construction in Bangalore with ACIPL.",
    closing: "Design your family home and rental income together",
  },
  {
    slug: "bungalow-construction-in-bangalore",
    service: "construction",
    serviceType: "Bungalow Construction",
    primaryKeyword: "bungalow construction in bangalore",
    breadcrumbLabel: "Bungalow Construction in Bangalore",
    title: "Bungalow Construction Company in Bangalore | Custom | ACIPL",
    description:
      "Custom bungalow construction in Bangalore: timeless facades, wide verandahs, landscaped gardens, turnkey execution and interiors. Call +91 99000 94942.",
    h1: "Bungalow Construction in Bangalore",
    badge: BLR,
    subtitle: "Spacious, character-rich bungalows tailored for privacy, greenery and multi-generational comfort.",
    image: "villaWhite",
    introHeading: "Classic Bangalore bungalow comfort engineered for today",
    intro: [
      "Whether you prefer a pitched tiled-roof bungalow, a courtyard-centred heritage look or a clean contemporary residence set inside a garden, building a bungalow requires careful attention to site grading, roof drainage, shading, proportions and outdoor living.",
      "ACIPL designs and constructs custom bungalows across Bangalore, Devanahalli, Yelahanka, Sarjapur and surrounding villa layouts — handling soil testing, plans, approvals support, structure, roofing, glazing and full interior finishing.",
    ],
    context: {
      heading: "Indoor-outdoor flow built for Bangalore weather",
      body: [
        "Bangalore's climate rewards deep verandahs, shaded sit-outs, operable windows that catch cross-breezes and gardens visible from living and dining spaces. We design these passive-comfort elements into the structure rather than treating them as add-ons.",
        "Sloped roofs, pergolas and terrace sit-outs are detailed with careful flashing and multi-layer waterproofing so monsoons never become a headache.",
      ],
    },
    details: [
      {
        heading: "What a custom bungalow build covers",
        bullets: [
          "Architectural layouts celebrating verandahs, courtyards, gardens and privacy.",
          "Structural engineering for sloped roofs, wide overhangs, double-height spaces and pergolas.",
          "Durable exterior finishes, natural stone, wood-look cladding and uPVC or aluminium doors/windows.",
          "Compound wall, driveway paving, rainwater harvesting, sump and garden lighting provisions.",
          "Complete turnkey interior design and execution by ACIPL's own team.",
        ],
      },
    ],
    trustHeading: "Why bungalow owners build with ACIPL",
    faqHeading: "Bungalow construction: common questions",
    faqs: [
      {
        question: "Do you build traditional Mangalore-tile sloped-roof bungalows?",
        answer: "Yes. We engineer RCC sloped slabs or steel-framed roofs with proper waterproofing and tile fixing, blending classic aesthetics with low maintenance.",
      },
      {
        question: "Can you build a bungalow on a larger plot near Devanahalli or Sarjapur?",
        answer: "Yes. We construct bungalows and farmhouses inside and outside city limits, verifying the relevant planning authority rules during feasibility.",
      },
      {
        question: "Are interiors quoted separately or together?",
        answer: "We can quote civil/finishing and full modular interiors together or as separate clear schedules so you see every cost clearly.",
      },
    ],
    related: [
      { label: "Villa Construction in Bangalore", href: "/villa-construction-in-bangalore" },
      { label: "Farmhouse Construction in Bangalore", href: "/farmhouse-construction-in-bangalore" },
      { label: "50x80 House Construction in Bangalore", href: "/50x80-house-construction-in-bangalore" },
      { label: "Villa Interior Design in Bangalore", href: "/villa-interior-design-in-bangalore" },
    ],
    enquiryCard: "Planning a custom bungalow?",
    enquiry: "Hi, I'd like to discuss bungalow construction in Bangalore with ACIPL.",
    closing: "Ready to design your Bangalore bungalow?",
  },
]
