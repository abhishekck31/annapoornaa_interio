import type { BlogPost } from "./types"

export const apartmentRenovationChecklist: BlogPost = {
  slug: "apartment-renovation-checklist-bangalore",
  title: "Apartment Renovation Checklist for Bangalore Homes",
  h1: "Apartment Renovation Checklist for Bangalore: Before, During and After",
  description:
    "A practical checklist for renovating a Bangalore apartment: association permissions, seepage checks, wiring, plumbing, working hours and handover.",
  excerpt:
    "Association rules, seepage into the flat below, old wiring and the order of work — what to sort out before the first wall is broken.",
  category: "Renovation",
  published: "2026-12-14",
  updated: "2026-12-14",
  image: "/Updated-renovation.png",
  imageAlt: "Apartment renovation in progress in Bangalore by ACIPL",

  intro: [
    "Renovating an apartment is different from renovating an independent house. You share walls, slabs, pipes and a lift with your neighbours, and the association has rules about what you can do and when. Most of the trouble in apartment renovations comes from skipping the planning steps, not from the work itself.",
    "Use this checklist whether you are refreshing a resale flat before moving in or reworking a home you have lived in for years. It follows the order in which decisions should be made.",
  ],

  sections: [
    {
      heading: "Before you start: paperwork and permissions",
      bullets: [
        "Read your association's bye-laws on renovation: permitted working hours, Sunday and holiday rules, and noise restrictions",
        "Submit the renovation application the association asks for, with the scope of work and contractor details",
        "Check whether a refundable security deposit is required and what it covers",
        "Book the service lift for material delivery and debris removal, if the building requires it",
        "Confirm where debris can be stored and when it must be cleared",
        "Provide the security desk with a list of workers, if the building issues passes",
        "Never cut, drill into or remove a structural column, beam or shear wall; check with the association and a structural engineer before removing any wall",
      ],
    },
    {
      heading: "Inspect what is behind the walls",
      paragraphs: [
        "In apartments from the early 2000s and before, the problems that cost money are usually hidden. Inspect before you design, so the quote reflects the real condition of the flat.",
      ],
      bullets: [
        "Seepage: look for damp patches, peeling paint or efflorescence near bathrooms, the kitchen sink wall and external walls",
        "Ask the neighbour below whether they have seepage under your bathrooms — this is the most common apartment dispute",
        "Wiring: check the age of the distribution board, whether there is an earth leakage breaker (RCCB/ELCB), and whether circuits can take air conditioners, a geyser and an induction hob",
        "Plumbing: older galvanised iron lines corrode from the inside; low pressure or rusty water is a sign",
        "Floor level: check for hollow-sounding tiles and uneven areas before deciding whether to lay over or remove",
        "Windows: check for leaks at the frame during or after rain",
      ],
    },
    {
      heading: "Plan the scope in the right order",
      paragraphs: [
        "Renovation work has a natural order. Doing it out of sequence means breaking finished work to fix something underneath.",
      ],
      bullets: [
        "Civil changes and demolition",
        "Waterproofing of bathrooms and balconies, with a water-ponding test before tiling",
        "Plumbing and electrical rough-in: new lines, points and conduits",
        "Plastering and wall repairs",
        "Flooring and wall tiling",
        "False ceiling",
        "Carpentry and modular furniture installation",
        "Painting, then final electrical fixtures and sanitaryware",
        "Deep cleaning and snag list",
      ],
    },
    {
      heading: "Bathrooms: the part you cannot skimp on",
      paragraphs: [
        "If you are retiling a bathroom, remove the old tiles down to the slab, re-do the waterproofing (including up the walls in the shower area), and test it by flooding the floor before new tiles go on. Check that the floor slopes towards the drain. Tiling over an old floor without fixing the waterproofing is the most common cause of seepage into the flat below.",
      ],
    },
    {
      heading: "Kitchen: decide the layout before you order anything",
      paragraphs: [
        "Moving the sink or hob in an apartment depends on where the drain and gas lines run. Confirm with a plumber whether the drain can be extended with enough slope, and whether the building's gas pipeline can be rerouted, before you finalise a new layout. Plan electrical points for the chimney, hob, microwave, fridge, water purifier and any built-in appliances at this stage too.",
      ],
    },
    {
      heading: "Electrical: plan for how you live now",
      paragraphs: [
        "Most older apartments were wired for fewer appliances than a household uses today. If you are opening walls anyway, it is the right time to replace old wiring, add circuits for air conditioners and kitchen appliances, add earthing where it is missing and fit a new distribution board with RCCB protection. Mark every switch and socket on the drawings before the electrician starts.",
      ],
    },
    {
      heading: "If you are living in the flat during the work",
      bullets: [
        "Phase the work room by room and agree the sequence in advance",
        "Keep one bathroom working at all times",
        "Seal off work areas with sheets to contain dust",
        "Store furniture and valuables in a room that is not being worked on, or off site",
        "Expect the job to take longer than it would in an empty flat",
      ],
    },
    {
      heading: "At handover",
      bullets: [
        "Walk through every room with the contractor and write down a snag list",
        "Run every tap and check every drain; look under sinks for leaks",
        "Switch on every light and socket, and test the RCCB",
        "Open and close every shutter, drawer and window",
        "Collect warranty cards, brand names and paint shade codes",
        "Get the association's no-objection or deposit refund once debris is cleared",
      ],
    },
  ],

  faqs: [
    {
      question: "Do I need permission from my apartment association to renovate?",
      answer:
        "Most Bangalore apartment associations require a renovation application, and many ask for a refundable deposit and fix working hours. Read your bye-laws and apply before work starts.",
    },
    {
      question: "Can I remove a wall in my apartment?",
      answer:
        "Only if it is not structural. Columns, beams and shear walls must not be cut or removed. Check the building's structural drawings, the association's rules and a structural engineer's opinion before removing any wall.",
    },
    {
      question: "How do I stop seepage into the flat below my bathroom?",
      answer:
        "Remove the old tiles to the slab, redo the waterproofing including the lower part of the walls, ponding-test it for leaks, and only then retile with a proper slope to the drain.",
    },
    {
      question: "Does ACIPL renovate apartments while the owners are living in them?",
      answer:
        "Yes. We can phase the work room by room and keep one bathroom working. The quote says which approach we are pricing and how it affects the schedule.",
    },
  ],

  related: [
    { label: "Apartment renovation in Bangalore", href: "/apartment-renovation-in-bangalore" },
    { label: "Home renovation in Bangalore", href: "/home-renovation-in-bangalore" },
    { label: "Bathroom renovation in Bangalore", href: "/bathroom-renovation-in-bangalore" },
    { label: "Kitchen renovation in Bangalore", href: "/kitchen-renovation-in-bangalore" },
    { label: "Home renovation in Yelahanka", href: "/home-renovation-in-yelahanka" },
  ],
  ctaService: "Apartment Renovation",
}
