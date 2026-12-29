import { planningDesigns } from "./planningDesigns.js";
import { productStandards, formatFrameSize, sizeFamilyFor } from "./productStandards.js";

export const doorDesigns = [
  {
    id: "j-5843-thermal-break-aluminum-door-with-sidelight",
    slug: "j-5843-thermal-break-aluminum-door-with-sidelight",
    name: "J-5843",
    seoTitle: "Fluted Glass Sidelight Aluminum Door | J-5843 | JMR Habitat",
    seoDescription: "J-5843 pairs a thermal break aluminum door with one fluted glass sidelight and a wood-grain finish. Made to your opening dimensions.",
    shortDesc: "Thermal break system, glass integration, natural light.",
    img: "/assets/images/products/hires/fusion-5843.webp",
    altText: "Thermal break aluminum entrance door with integrated glass",
    params: {
      style: "Modern Eco-Industrial",
      material: "Thermal Break Aluminum + Glass",
      configuration: "Single door with sidelite",
      leaf: "90 mm",
      frame: "90 mm",
      locking: "Stainless steel multi-point lock",
      glass: "5+25A+5 tempered double glazing on the sidelite",
      smartLock: "Fingerprint lock ready"
    },
    description: "A thermal break aluminum and glass entrance system combining fluted glass, wood-grain warmth and metal accents.",
    highlights: [
      "Thermal break aluminum frame keeps the entrance energy-efficient",
      "Fluted glass brings soft daylight without exposing the interior",
      "Wood-grain finish warms the metal-and-glass composition"
    ],
    faqs: [
      {
        question: "Does the thermal break really insulate?",
        answer: "Yes. The aluminum frame is split by an insulating thermal break, which reduces heat transfer through the frame and helps keep the entrance comfortable year-round."
      },
      {
        question: "Can I choose the glass texture?",
        answer: "Fluted, frosted, water-wave and rain textures are available for the glass panel, so you can tune the balance of light and privacy."
      },
      {
        question: "Can this design include a sidelight?",
        answer: "Yes. It is offered as a single door with a sidelight and can be built to your opening dimensions."
      },
      {
        question: "Which finishes are available?",
        answer: "Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify it for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "front-doors-with-glass",
      "front-doors-with-sidelights",
      "thermal-break-aluminum-doors"
    ]
  },
  {
    id: "j-0555-anthracite-aluminum-front-door-with-sidelight",
    slug: "j-0555-anthracite-aluminum-front-door-with-sidelight",
    name: "J-0555",
    seoTitle: "Anthracite Aluminum Front Door with Gold Pull | J-0555 | JMR Habitat",
    seoDescription: "J-0555 pairs an anthracite aluminum front door and long champagne-gold pull with a glazed sidelight. Custom finish and entrance layout.",
    shortDesc: "Modern Minimalist",
    img: "/assets/images/products/hires/j-0555.webp",
    altText: "Aluminum entry door with matte anthracite finish",
    params: {
      style: "Modern Minimalist",
      material: "Aluminum",
      configuration: "Door with glazed sidelight; leaf arrangement to project drawing",
      leaf: "90 mm",
      frame: "90 mm",
      locking: "Stainless steel multi-point lock",
      smartLock: "Fingerprint lock ready",
      glass: "Glazed sidelight; glass build-up to project specification"
    },
    description: "J-0555 combines a matte anthracite aluminum entrance door, a long champagne-gold pull and a glazed sidelight. Confirm the sidelight position and overall assembly dimensions on the project drawing.",
    highlights: [
      "Matte anthracite finish for a calm, contemporary facade",
      "Long vertical brushed champagne-gold handle as the focal accent",
      "Clean slab front with no visible hardware clutter"
    ],
    faqs: [
      {
        question: "Which finishes are available?",
        answer: "Matte anthracite and charcoal are the signature options, with powder-coated colours, wood-look and metallic finishes available on request."
      },
      {
        question: "Can it be built as a double door?",
        answer: "Yes. It is offered in single or double configuration, both with a 90 mm leaf and frame profile."
      },
      {
        question: "What security does it include?",
        answer: "A stainless steel multi-point lock is standard, and the door is prepared for a fingerprint smart lock option."
      },
      {
        question: "What size is available?",
        answer: "It is engineered to a maximum of the applicable construction-family limit shown below, with additional sidelights confirmed on the project drawing, built to your exact opening dimensions."
      },
      {
        question: "How do I specify this door?",
        answer: "Send the opening dimensions, a reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "modern-front-doors",
      "aluminum-entry-doors",
      "front-doors-with-sidelights",
      "front-doors-with-glass"
    ]
  },
  {
    id: "j-4244-arched-aluminum-front-door-with-glass",
    slug: "j-4244-arched-aluminum-front-door-with-glass",
    name: "J-4244",
    seoTitle: "Arched Aluminum Front Door with Patterned Glass | J-4244 | JMR Habitat",
    seoDescription: "J-4244 is a true arched aluminum front door with patterned glass in the leaf, a matte black frame and no sidelight. Wood-look finishes are optional.",
    shortDesc: "French Classical",
    img: "/assets/images/products/hires/j-4244.webp",
    altText: "Arched aluminum front door with patterned glass",
    params: {
      style: "French Classical",
      material: "Non-thermally broken aluminum",
      configuration: "Single or Double",
      leaf: "85 mm",
      frame: "120 mm",
      locking: "Stainless steel multi-point lock",
      smartLock: "Fingerprint lock ready",
      thermalBreak: "Non-thermally broken",
      glass: "5+25A+5 tempered insulated glazing available within the door leaf; no sidelight"
    },
    description: "J-4244 is a true arched aluminum front door with glazing in the door leaf and no sidelight. The standard finish is matte black, with wood-look finishes available. Its non-thermally broken construction uses an 85 mm leaf and 120 mm frame. A flat-top door with decorative arched detailing is also available as a separate configuration.",
    highlights: [
      "True arched head; decorative arch on a flat-top door also available",
      "Patterned glass within the leaf, with no sidelight",
      "85 mm leaf and 120 mm non-thermally broken aluminum frame",
      "Matte black standard finish; wood-look options"
    ],
    faqs: [
      {
        question: "Where is the glass, and which build-up is available?",
        answer: "The glass is within the door leaf, not a sidelight. A 5+25A+5 tempered insulated glass unit can be specified."
      },
      {
        question: "Which privacy glass textures can I choose?",
        answer: "Fluted (reeded), frosted, rain and water-wave textures are available. Approve the selected glass sample before production."
      },
      {
        question: "Is the door truly arched?",
        answer: "Yes. J-4244 is available with a true arched head. A flat-top door with decorative arched detailing is another option."
      },
      {
        question: "Is the aluminum frame thermally broken?",
        answer: "No. J-4244 uses non-thermally broken aluminum, with an 85 mm door leaf and 120 mm frame depth."
      },
      {
        question: "Which finishes are available?",
        answer: "Matte black is the standard shown finish. Wood-look finishes can also be selected."
      }
    ],
    collections: [
      "front-doors-with-glass",
      "arched-front-doors",
      "aluminum-entry-doors"
    ]
  },
  {
    id: "jt-02-wood-grain-aluminum-front-door-with-sidelight",
    slug: "jt-02-wood-grain-aluminum-front-door-with-sidelight",
    seoTitle: "Wood-Grain Aluminum Door with One Sidelight | JT-02 | JMR Habitat",
    seoDescription: "JT-02 is a wood-grain aluminum front door with one full-height glazed sidelight. Thermal break framing, made to suit your entrance opening.",
    name: "JT-02",
    shortDesc: "A wood-look aluminum entrance door with an integrated full-height sidelight for narrow plots.",
    img: "/assets/images/products/hires/jt-02.webp",
    altText: "Wood-Grain Aluminum Door with Sidelight",
    params: {
      style: "Scandinavian",
      material: "Thermal break aluminum with glazed sidelight",
      configuration: "Single door with sidelight",
      leaf: "90 mm",
      frame: "90 mm",
      glass: "Clear or frosted single glazing in the sidelight",
      locking: "Stainless steel multi-point lock",
      smartLock: "Fingerprint lock ready"
    },
    description: "JT-02 is the entry for tight frontages: a wood-grain aluminum leaf plus a full-height sidelight that brings daylight into the hall without widening the door leaf. Built to order in thermal break aluminum with glazed sidelight, JT-02 takes its 90 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated or wood-look finish approved on a physical sample.",
    highlights: [
      "Full-height sidelight glazed to match the leaf",
      "Heat-transfer wood grain that never needs re-oiling",
      "Essentials build for multi-unit and rental projects"
    ],
    faqs: [
      {
        question: "Can the sidelight sit on either side?",
        answer: "Yes, the assembly is handed at manufacture, so specify left or right on your opening drawing."
      },
      {
        question: "Is the wood grain a veneer?",
        answer: "No, it is a heat-transfer finish on aluminum that will not lift or fade."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in thermal break aluminum with glazed sidelight. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "front-doors-with-sidelights",
      "essential-entrance-doors",
      "thermal-break-aluminum-doors"
    ]
  },
  {
    id: "j-2009-fluted-steel-front-door",
    slug: "j-2009-fluted-steel-front-door",
    seoTitle: "Steel Front Door with Fluted Aluminum Panel | J-2009 | JMR Habitat",
    seoDescription: "J-2009 combines a steel entrance door with a vertical fluted aluminum panel and flush pull. A 70 mm leaf with a multi-point lock, custom sized.",
    name: "J-2009",
    shortDesc: "A steel entrance door with a vertical fluted aluminum panel and a flush pull.",
    img: "/assets/images/products/hires/j-2009.webp",
    altText: "Fluted Steel Entry Door with Aluminum Panel",
    params: {
      style: "Modern fluted",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2009 runs a vertical fluted aluminum panel down the centre of a steel leaf, so the entrance shows a fine ribbed shadow at close range and a clean edge from the street. J-2009 is manufactured as a single door on a steel system with an aluminum trim. Nothing is cut until the opening is surveyed, and the powder-coated steel with a lacquered or wood-grain face is signed off against a sample.",
    highlights: [
      "Vertical fluting pressed at constant depth",
      "Flush pull leaves the ribbing uninterrupted",
      "Steel core for apartment and townhouse entrances"
    ],
    faqs: [
      {
        question: "Does the fluting collect dust?",
        answer: "The ribs are pressed into the panel and coated with the face, so they wipe clean."
      },
      {
        question: "Can the fluted panel be full height?",
        answer: "Yes, the panel can run the full leaf height or stop at a horizontal rail; specify on the drawing."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors",
      "essential-entrance-doors"
    ]
  },
  {
    id: "j-2002-wood-grain-steel-front-door",
    slug: "j-2002-wood-grain-steel-front-door",
    seoTitle: "Heat-Transfer Wood-Grain Steel Front Door | J-2002 | JMR Habitat",
    seoDescription: "J-2002 is a steel front door with a heat-transfer wood-grain finish and minimalist vertical handle. A timber look on a 70 mm steel-system leaf.",
    name: "J-2002",
    shortDesc: "A steel entrance door finished in a heat-transfer wood grain for a warm, low-maintenance frontage.",
    img: "/assets/images/products/hires/j-2002.webp",
    altText: "Steel Entry Door with Wood Grain Finish",
    params: {
      style: "Warm modern",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2002 gives a steel leaf the warmth of timber through a heat-transfer grain, so the entrance reads residential while keeping steel's stability in sun and rain. Each J-2002 is made to the project opening: 70 mm leaf, 90 mm frame, steel system with an aluminum trim. The powder-coated steel with a lacquered or wood-grain face can be matched to the existing facade before production.",
    highlights: [
      "Heat-transfer wood grain bonded to the steel face",
      "Grain tone matched across door and frame",
      "No sanding, staining or seasonal re-coating"
    ],
    faqs: [
      {
        question: "Will the grain fade outdoors?",
        answer: "The finish is UV-stable and bonded to a powder-coated steel face, so it holds colour on a west or south elevation."
      },
      {
        question: "Can it match an existing timber door?",
        answer: "Send a photo or a timber offcut and we will match the grain tone and direction."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors",
      "essential-entrance-doors"
    ]
  },
  {
    id: "j-2006-fluted-steel-front-door",
    slug: "j-2006-fluted-steel-front-door",
    seoTitle: "Fluted Steel Front Door with Gold Pull | J-2006 | JMR Habitat",
    seoDescription: "J-2006 features full-surface vertical fluting and a brushed gold pull on a steel entrance door. Custom dimensions, a 70 mm leaf and multi-point locking.",
    name: "J-2006",
    shortDesc: "A steel entrance door with a full-surface fluted texture and a brushed gold pull handle.",
    img: "/assets/images/products/hires/j-2006.webp",
    altText: "Fluted Steel Door with Brushed Gold Handle",
    params: {
      style: "Deco modern",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2006 covers the whole leaf in fluting and sets a brushed gold pull against it, so the entrance gains a vertical rhythm and a single warm accent at the hand. Built to order in steel system with aluminum trim, J-2006 takes its 70 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated steel with a lacquered or wood-grain face approved on a physical sample.",
    highlights: [
      "Full-surface fluting, floor to head",
      "Brushed gold pull as the only decorative element",
      "Texture reads as shadow rather than applied trim"
    ],
    faqs: [
      {
        question: "Is the gold handle solid brass?",
        answer: "The pull is stainless steel with a brushed gold PVD finish, which keeps its colour outdoors."
      },
      {
        question: "Can the handle position be moved?",
        answer: "Yes, handle height and offset are set from your drawing and the project's accessibility requirement."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors",
      "essential-entrance-doors"
    ]
  },
  {
    id: "j-2007-sandalwood-grain-steel-front-door",
    slug: "j-2007-sandalwood-grain-steel-front-door",
    seoTitle: "Sandalwood-Grain Steel Entrance Door | J-2007 | JMR Habitat",
    seoDescription: "J-2007 pairs a sandalwood-grain finish with a slim vertical pull on a steel entrance door. Wood-look detailing with a 70 mm leaf and aluminum trim.",
    name: "J-2007",
    shortDesc: "A steel entrance door in a sandalwood wood-grain finish with a slim vertical pull.",
    img: "/assets/images/products/hires/j-2007.webp",
    altText: "Sandalwood grain steel entry door with a warm mid-tone face",
    params: {
      style: "Warm minimal",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2007 uses a sandalwood grain to warm a minimal steel leaf, giving a mid-tone frontage that sits easily beside brick, render or stone. J-2007 is manufactured as a single door on a steel system with an aluminum trim. Nothing is cut until the opening is surveyed, and the powder-coated steel with a lacquered or wood-grain face is signed off against a sample.",
    highlights: [
      "Sandalwood grain with visible linear figure",
      "Slim vertical pull keeps the face quiet",
      "Mid-tone finish suits brick and render facades"
    ],
    faqs: [
      {
        question: "How close is the grain to real sandalwood?",
        answer: "The transfer film reproduces the linear figure of sandalwood; send a reference and we will match the tone."
      },
      {
        question: "Is this door suitable for coastal sites?",
        answer: "Yes, the steel is powder-coated before the grain is applied, which is the correct build for salt-air locations."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors",
      "essential-entrance-doors"
    ]
  },
  {
    id: "j-2015-patterned-steel-front-door",
    slug: "j-2015-patterned-steel-front-door",
    seoTitle: "Patterned Steel Door with Horizontal Rails | J-2015 | JMR Habitat",
    seoDescription: "J-2015 is a steel entrance door with a pressed geometric pattern and horizontal dividing rails. Custom sized with a 70 mm leaf and multi-point lock.",
    name: "J-2015",
    shortDesc: "A steel entrance door with a pressed geometric pattern and clean horizontal dividing lines.",
    img: "/assets/images/products/hires/j-2015.webp",
    altText: "Pressed-pattern steel entry door with horizontal dividing rails",
    params: {
      style: "Graphic modern",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2015 presses a repeating pattern into the steel face and separates it with horizontal rails, so the door reads as a composed elevation rather than a flat panel. Each J-2015 is made to the project opening: 70 mm leaf, 90 mm frame, steel system with an aluminum trim. The powder-coated steel with a lacquered or wood-grain face can be matched to the existing facade before production.",
    highlights: [
      "Repeating pressed pattern, no applied mouldings",
      "Horizontal rails divide the leaf into readable bands",
      "Pattern depth survives coating and cleaning"
    ],
    faqs: [
      {
        question: "Can the pattern be scaled?",
        answer: "Yes, the repeat can be enlarged or reduced to suit the door width."
      },
      {
        question: "Does the pressed pattern weaken the leaf?",
        answer: "No, the pattern is formed into the steel skin over a continuous core, so structural performance is unchanged."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors",
      "essential-entrance-doors"
    ]
  },
  {
    id: "jmr-2662-unequal-double-steel-front-door",
    slug: "jmr-2662-unequal-double-steel-front-door",
    seoTitle: "Unequal Double Steel Door with Arched Panels | J-2662 | JMR Habitat",
    seoDescription: "J-2662 combines a wide main leaf and narrow secondary leaf in matte charcoal steel, with arched recessed panels. A 90 mm leaf and frame, custom sized.",
    name: "J-2662",
    shortDesc: "A steel unequal double door: a wide main leaf and a narrow secondary leaf, both carrying arched recessed panels in matte charcoal.",
    img: "/assets/images/products/cutouts/jmr-2662.webp",
    altText: "Unequal Double Steel Entrance Door with Arched Panels",
    params: {
      style: "Arched panel",
      material: "Steel system with aluminum trim",
      configuration: "Unequal double leaf",
      leaf: "90 mm",
      frame: "90 mm",
      glass: "None, solid panels",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2662 is an unequal double door: a wide main leaf that takes the handle and the lock, closed against a narrow secondary leaf. The two leaves share one panel rhythm — an arched head over a rectangular field on the main leaf, repeated at reduced width on the narrow leaf — so the pair reads as a single elevation rather than a door with a panel added beside it. The leaf is 90 mm in a steel system and the frame is closed with an aluminium trim line; both faces are finished in matte charcoal and every panel is solid.",
    highlights: [
      "Unequal leaf pair: wide main leaf, narrow secondary leaf",
      "90 mm steel leaf closed with an aluminium trim line",
      "Arched recessed head carried across both leaves"
    ],
    faqs: [
      {
        question: "What does unequal double leaf mean?",
        answer: "One wide leaf carries the handle and lock, and a narrower leaf closes against it. It lets a wide opening keep a full-size main leaf instead of splitting the width into two equal halves."
      },
      {
        question: "Can the split between the leaves be changed?",
        answer: "Yes. The proportion between the main leaf and the narrow leaf is set on the drawing to suit the opening width and where the hardware has to land."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors",
      "essential-entrance-doors"
    ]
  },
  {
    id: "jmr-2003-steel-front-door-with-sculptural-pull",
    slug: "jmr-2003-steel-front-door-with-sculptural-pull",
    seoTitle: "Steel Entrance Door with Sculpted Pull | JMR-2003 | JMR Habitat",
    seoDescription: "JMR-2003 is a steel entrance door with a sculptural raised pull and satin metal face. A 70 mm leaf with aluminum trim, built to project dimensions.",
    name: "Jmr-2003",
    shortDesc: "An entrance door with a sculptural raised pull handle and a satin metal face.",
    img: "/assets/images/products/elegant collection/jmr2003.jpg",
    altText: "Entrance Door with Sculptural Pull Handle",
    params: {
      style: "Sculptural modern",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-2003 treats the pull as the design: a sculpted handle stands proud of a quiet satin face, so the entrance gets one strong gesture and nothing competing with it. Built to order in steel system with aluminum trim, Jmr-2003 takes its 70 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated steel with a lacquered or wood-grain face approved on a physical sample.",
    highlights: [
      "Sculpted pull cast as a single raised form",
      "Quiet satin face behind the handle",
      "Elegant Steel collection detailing and trim"
    ],
    faqs: [
      {
        question: "Can the pull be specified in another finish?",
        answer: "Yes, the pull is available in satin, matte black and brushed bronze."
      },
      {
        question: "Is the pull comfortable for daily use?",
        answer: "The form is sized for a full hand grip and sits clear of the leaf face."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "elegant-steel-doors"
    ]
  },
  {
    id: "jmr-2103-two-tone-steel-front-door",
    slug: "jmr-2103-two-tone-steel-front-door",
    seoTitle: "Two-Tone Wood-Grain Steel Front Door | JMR-2103 | JMR Habitat",
    seoDescription: "JMR-2103 pairs mixed metal sections with a wood-grain panel on a steel front door. A two-tone entrance with a 70 mm leaf and aluminum trim.",
    name: "JMR-2103",
    shortDesc: "An entrance door that integrates mixed metal sections with a wood-grain panel.",
    img: "/assets/images/products/elegant collection/jmr2103.jpg",
    altText: "Mixed Metal and Wood Grain Entrance Door",
    params: {
      style: "Mixed-material",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, mixed panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-2103 divides the leaf into metal and wood-grain fields, so the entrance carries two materials at once without a visible joint line at the hand. Jmr-2103 is manufactured as a single door on a steel system with an aluminum trim. Nothing is cut until the opening is surveyed, and the powder-coated steel with a lacquered or wood-grain face is signed off against a sample.",
    highlights: [
      "Metal and wood-grain fields in one leaf",
      "Joint lines aligned with the panel grid",
      "Trim detail from the Elegant Steel range"
    ],
    faqs: [
      {
        question: "Are the two materials different thicknesses?",
        answer: "The fields are set flush, so the face reads as one plane with a change of finish only."
      },
      {
        question: "Can the wood-grain field be repositioned?",
        answer: "Yes, the split line is set from your elevation drawing."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "elegant-steel-doors"
    ]
  },
  {
    id: "jmr-2110-steel-front-door-with-horizontal-pull",
    slug: "jmr-2110-steel-front-door-with-horizontal-pull",
    seoTitle: "Steel Front Door with Horizontal Pull | JMR-2110 | JMR Habitat",
    seoDescription: "JMR-2110 sets a long horizontal statement pull across a plain metal face. A steel front door with a 70 mm leaf, aluminum trim and custom dimensions.",
    name: "Jmr-2110",
    shortDesc: "An entrance door with a long horizontal statement pull across a plain metal face.",
    img: "/assets/images/products/elegant collection/jmr2110.jpg",
    altText: "Entrance Door with Horizontal Statement Pull",
    params: {
      style: "Statement modern",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-2110 uses one long horizontal pull to set the proportion of the whole entrance, so a plain face gains a measured, architectural line at hand height. Built to order in steel system with aluminum trim, Jmr-2110 takes its 70 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated steel with a lacquered or wood-grain face approved on a physical sample.",
    highlights: [
      "Full-width horizontal pull as the proportion line",
      "Plain face, no panel divisions",
      "Pull length scaled to the leaf width"
    ],
    faqs: [
      {
        question: "Can the pull span the full leaf?",
        answer: "Yes, the bar length is set from the leaf width, up to the full face."
      },
      {
        question: "Is a back-to-back pull available?",
        answer: "Yes, an internal matching bar can be fitted for double-sided operation."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "elegant-steel-doors"
    ]
  },
  {
    id: "j-2008-textured-steel-front-door",
    slug: "j-2008-textured-steel-front-door",
    seoTitle: "Textured Steel Door with Architectural Pull | J-2008 | JMR Habitat",
    seoDescription: "J-2008 combines a textured steel entrance door with an integrated architectural pull. Custom sized with a 70 mm leaf, aluminum trim and multi-point lock.",
    name: "J-2008",
    shortDesc: "A textured steel entrance door with an integrated architectural pull.",
    img: "/assets/images/products/elegant collection/jmrDH01.jpg",
    altText: "Textured Steel Door with Architectural Handle",
    params: {
      style: "Architectural textured",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, textured panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2008 gives the leaf a fine surface texture and pairs it with an architectural pull, so the entrance holds detail at close range and stays quiet from the kerb. J-2008 is manufactured as a single door on a steel system with an aluminum trim. Nothing is cut until the opening is surveyed, and the powder-coated steel with a lacquered or wood-grain face is signed off against a sample.",
    highlights: [
      "Fine surface texture across the full leaf",
      "Architectural pull aligned with the texture grain",
      "Steel build suited to exposed elevations"
    ],
    faqs: [
      {
        question: "What does the texture feel like?",
        answer: "A fine, even grain that reads as matte from a distance and as detail at hand height."
      },
      {
        question: "Can the texture be used on the frame too?",
        answer: "Yes, the frame can be finished to match so the reveal reads continuous."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "elegant-steel-doors"
    ]
  },
  {
    id: "j-2215-flush-lock-steel-front-door",
    slug: "j-2215-flush-lock-steel-front-door",
    seoTitle: "Textured Steel Door with Flush Lock | J-2215 | JMR Habitat",
    seoDescription: "J-2215 features a textured steel face and flush architectural lock system with no visible lever. A 70 mm leaf with aluminum trim, made to your opening.",
    name: "J-2215",
    shortDesc: "A textured steel entrance door with a flush architectural lock system and no visible lever.",
    img: "/assets/images/products/elegant collection/jmrDH02.jpg",
    altText: "Textured Steel Door with Flush Lock System",
    params: {
      style: "Architectural flush",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, textured panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2215 removes the lever entirely: a flush lock system sits inside the textured face, so the entrance presents an unbroken plane with hardware released only on operation. Each J-2215 is made to the project opening: 70 mm leaf, 90 mm frame, steel system with an aluminum trim. The powder-coated steel with a lacquered or wood-grain face can be matched to the existing facade before production.",
    highlights: [
      "Flush lock system, no surface lever",
      "Textured face runs unbroken past the lock",
      "Steel build with anti-drill cylinder"
    ],
    faqs: [
      {
        question: "How is the door opened from outside?",
        answer: "A flush cylinder and a concealed pull release the latch; the leaf then swings on its hinges or pivot."
      },
      {
        question: "Can a smart lock be fitted?",
        answer: "Yes, the flush housing accepts a smart lock body on request."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "elegant-steel-doors",
      "steel-entry-doors"
    ]
  },
  {
    id: "jmr-015-blue-grey-armored-steel-front-door",
    slug: "jmr-015-blue-grey-armored-steel-front-door",
    seoTitle: "Blue-Gray Panelled Armored Steel Door | JMR-015 | JMR Habitat",
    seoDescription: "JMR-015 is a matte blue-gray armored steel entrance door with double-panel detailing. A single 70 mm leaf with aluminum trim and multi-point locking.",
    name: "Jmr-015",
    shortDesc: "A double-panel armored steel entrance door in a matte blue-gray finish.",
    img: "/assets/images/products/armored/jmr015.jpg",
    altText: "Armored Steel Door in Blue-Gray",
    params: {
      style: "Armored classic",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, double panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-015 sets two shallow panels into an armored steel leaf and finishes the whole assembly in matte blue-gray, so a heavy door reads as a calm, flat frontage. Built to order in steel system with aluminum trim, Jmr-015 takes its 70 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated steel with a lacquered or wood-grain face approved on a physical sample.",
    highlights: [
      "Two shallow panels, no raised mouldings",
      "Matte blue-gray finish with low reflection",
      "Armored core for exposed or high-traffic entrances"
    ],
    faqs: [
      {
        question: "How thick is the armored core?",
        answer: "The leaf is built to the Steel Core Armored specification, sized for the opening and the security requirement."
      },
      {
        question: "Is the blue-gray a standard colour?",
        answer: "It is a stocked finish; other RAL colours are available to order."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors"
    ]
  },
  {
    id: "jmr-018-champagne-gold-steel-core-front-door",
    slug: "jmr-018-champagne-gold-steel-core-front-door",
    seoTitle: "Champagne-Gold Radial Steel-Core Door | JMR-018 | JMR Habitat",
    seoDescription: "JMR-018 combines radial brushing and a champagne-gold finish with an armored steel core and steel frame. Foam filled, with a thermal-break upgrade available.",
    name: "Jmr-018",
    shortDesc: "An entrance door with a radial brushed texture and a champagne-gold finish.",
    img: "/assets/images/products/armored/jmr018.jpg",
    altText: "Radial-Texture Door in Champagne Gold",
    params: {
      style: "Radial deco",
      material: "Steel-core armored door with steel frame",
      configuration: "Single door",
      leaf: "90 mm",
      frame: "90 mm",
      glass: "None, textured panel",
      locking: "Stainless steel multi-point lock",
      smartLock: "Fingerprint lock ready",
      core: "Foam filling as standard; aluminum honeycomb selectable",
      thermalBreak: "Thermal-break upgrade available on request"
    },
    description: "JMR-018 pairs a radial brushed champagne-gold face with a steel-core armored leaf and steel frame. Foam filling is standard, aluminum honeycomb is selectable, and a thermal-break upgrade is available on request. Confirm the selected construction on the project drawing.",
    highlights: [
      "Radial brushing centred on the leaf",
      "Champagne-gold finish with a warm low sheen",
      "Texture replaces applied decoration entirely"
    ],
    faqs: [
      {
        question: "Which way is the radial centre aligned?",
        answer: "The centre is set from the leaf proportions and can be raised or lowered to suit the handle line."
      },
      {
        question: "Does the finish show marks?",
        answer: "The brushed texture diffuses fingerprints, which is why it suits a daily-use entrance."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "JMR-018 has a steel frame and armored steel core, with foam filling as standard. Aluminum honeycomb and a thermal-break upgrade can be specified. The shown finish is radial brushed champagne gold."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors"
    ]
  },
  {
    id: "jmr-3107-steel-front-door-with-house-number",
    slug: "jmr-3107-steel-front-door-with-house-number",
    seoTitle: "Full-Height Steel Door with Number Plaque | JMR-3107 | JMR Habitat",
    seoDescription: "JMR-3107 is a full-height steel entrance door with an integrated house number plaque. Custom dimensions with a 70 mm leaf, aluminum trim and multi-point lock.",
    name: "Jmr-3107",
    shortDesc: "A full-height armored entrance door with an integrated house number plaque.",
    img: "/assets/images/products/armored/jmr3107.jpg",
    altText: "Full-Height Armored Door with Number Plaque",
    params: {
      style: "Armored minimal",
      material: "Steel system with aluminum trim",
      configuration: "Single door, full height",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-3107 runs the leaf to full height and sets the house number into the face, so the entrance carries its own signage without a separate plate on the wall. Each Jmr-3107 is made to the project opening: 70 mm leaf, 90 mm frame, steel system with an aluminum trim. The powder-coated steel with a lacquered or wood-grain face can be matched to the existing facade before production.",
    highlights: [
      "Full-height leaf, no transom joint",
      "House number integrated into the door face",
      "Concealed hinges keep the reveal clean"
    ],
    faqs: [
      {
        question: "Can the plaque carry a name as well as a number?",
        answer: "Yes, the plaque is machined to your text and finish before assembly."
      },
      {
        question: "Is a full-height leaf heavy to use?",
        answer: "The leaf runs on concealed heavy-duty hinges sized for the height, with an optional closer."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors"
    ]
  },
  {
    id: "j-2055-wood-grain-armored-steel-front-door",
    slug: "j-2055-wood-grain-armored-steel-front-door",
    seoTitle: "Wood-Grain Armored Steel Door with Black Pull | J-2055 | JMR Habitat",
    seoDescription: "J-2055 combines a wood-grain finish with an elongated black pull on an armored steel door. A timber-look entrance with a 70 mm leaf and aluminum trim.",
    name: "J-2055",
    shortDesc: "A natural wood-grain armored entrance door with an elongated black pull handle.",
    img: "/assets/images/products/armored/jmr3358.jpg",
    altText: "Wood-Grain Armored Door with Black Pull",
    params: {
      style: "Warm armored",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, wood-grain panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "J-2055 wraps an armored leaf in a natural wood grain and sets a long black pull against it, so the entrance gains the warmth of timber with the weight of steel. Built to order in steel system with aluminum trim, J-2055 takes its 70 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated steel with a lacquered or wood-grain face approved on a physical sample.",
    highlights: [
      "Natural wood-grain wrap on an armored leaf",
      "Elongated black pull sets the vertical line",
      "Grain continues across the frame reveal"
    ],
    faqs: [
      {
        question: "Is the wood grain real timber?",
        answer: "It is a heat-transfer grain on a coated steel face, so it will not lift or need refinishing."
      },
      {
        question: "Can the grain run horizontally?",
        answer: "Yes, the direction is a manufacture decision and can be rotated."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors"
    ]
  },
  {
    id: "jmr-3610-fluted-armored-steel-front-door",
    slug: "jmr-3610-fluted-armored-steel-front-door",
    seoTitle: "Satin Steel Door with Subtle Vertical Fluting | JMR-3610 | JMR Habitat",
    seoDescription: "JMR-3610 is a satin-finish steel front door with subtle vertical fluting. A 70 mm leaf with aluminum trim and multi-point lock, built to your dimensions.",
    name: "JMR-3610",
    shortDesc: "An armored entrance door with subtle vertical fluting and a satin finish.",
    img: "/assets/images/products/armored/jmr3610.jpg",
    altText: "Armored Door with Subtle Vertical Fluting",
    params: {
      style: "Quiet fluted",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, fluted panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-3610 keeps the fluting shallow and the finish satin, so the armored leaf shows a soft vertical rhythm instead of a hard decorative pattern. Jmr-3610 is manufactured as a single door on a steel system with an aluminum trim. Nothing is cut until the opening is surveyed, and the powder-coated steel with a lacquered or wood-grain face is signed off against a sample.",
    highlights: [
      "Shallow fluting that reads as texture",
      "Satin finish across leaf and frame",
      "Armored build with a quiet face"
    ],
    faqs: [
      {
        question: "How does this differ from J-2009?",
        answer: "J-2009 presses a deeper fluted aluminum panel into a steel leaf; Jmr-3610 flutes the armored face itself at a shallower depth."
      },
      {
        question: "Can the flute pitch be widened?",
        answer: "Yes, pitch is set from the leaf width so the pattern closes out cleanly at the edges."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors"
    ]
  },
  {
    id: "jmr-3618-bronze-armored-steel-front-door",
    slug: "jmr-3618-bronze-armored-steel-front-door",
    seoTitle: "Bronze Steel Door with Sculpted Handle | JMR-3618 | JMR Habitat",
    seoDescription: "JMR-3618 pairs a metallic bronze finish with a sculptural handle on a steel entrance door. A 70 mm leaf with aluminum trim, made to project dimensions.",
    name: "Jmr-3618",
    shortDesc: "An armored entrance door in a metallic bronze finish with a sculptural handle.",
    img: "/assets/images/products/armored/jmr3618.jpg",
    altText: "Metallic bronze armored door with a sculpted pull handle",
    params: {
      style: "Bronze sculptural",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, solid panel",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-3618 gives the armored leaf a metallic bronze finish and a sculpted handle, so weight and ornament sit on the same door without a classical panel layout. Each Jmr-3618 is made to the project opening: 70 mm leaf, 90 mm frame, steel system with an aluminum trim. The powder-coated steel with a lacquered or wood-grain face can be matched to the existing facade before production.",
    highlights: [
      "Metallic bronze finish with directional sheen",
      "Sculpted handle as the single ornament",
      "Armored core sized to the opening"
    ],
    faqs: [
      {
        question: "Will the bronze finish patinate?",
        answer: "The finish is a stable coated metallic, so it holds its tone rather than developing a live patina."
      },
      {
        question: "Can it be paired with a matching side panel?",
        answer: "Yes, matching fixed panels are made from the same coated stock."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors"
    ]
  },
  {
    id: "jmr-3670-classic-panelled-steel-front-door",
    slug: "jmr-3670-classic-panelled-steel-front-door",
    seoTitle: "Black Steel Front Door with Ring Knockers | JMR-3670 | JMR Habitat",
    seoDescription: "JMR-3670 is a deep black steel front door with classical panels and ring knockers. Single or double configuration with a 70 mm leaf and aluminum trim.",
    name: "JMR-3670",
    shortDesc: "A classic panelled steel entrance door in deep black with decorative ring knockers.",
    img: "/assets/images/products/armored/jmr3670.jpg",
    altText: "Classic Armored Door with Ring Knockers",
    params: {
      style: "Classical panel",
      material: "Steel system with aluminum trim",
      configuration: "Single or double door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, panelled face",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-3670 builds a traditional panel layout into an armored leaf and finishes it in deep black, with ring knockers that give the entrance its period reference. Built to order in steel system with aluminum trim, Jmr-3670 takes its 70 mm leaf and 90 mm frame from the opening survey rather than a stock size, with the powder-coated steel with a lacquered or wood-grain face approved on a physical sample.",
    highlights: [
      "Classical panel layout, armored core",
      "Ring knockers in a matched metal finish",
      "Available as a single or double assembly"
    ],
    faqs: [
      {
        question: "Are the knockers functional?",
        answer: "They are working knockers with a strike plate, not applied ornament."
      },
      {
        question: "Can the panel mouldings be simplified?",
        answer: "Yes, moulding depth and count are set from your reference elevation."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors",
      "double-entry-doors"
    ]
  },
  {
    id: "jmr-3672-sage-green-classic-steel-front-door",
    slug: "jmr-3672-sage-green-classic-steel-front-door",
    seoTitle: "Sage-Green Classic Steel Entry Door | JMR-3672 | JMR Habitat",
    seoDescription: "JMR-3672 combines classical panel detailing with a sage-green finish on a steel entry door. Single or double configuration, custom sized with a 70 mm leaf.",
    name: "Jmr-3672",
    shortDesc: "A classic panelled entrance door in a soft sage green finish.",
    img: "/assets/images/products/armored/jmr3672.jpg",
    altText: "Classic Panelled Door in Sage Green",
    params: {
      style: "Classical panel",
      material: "Steel system with aluminum trim",
      configuration: "Single or double door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "None, panelled face",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "Jmr-3672 takes the same classical panel layout as Jmr-3670 and sets it in sage green, so a traditional entrance sits comfortably beside planting and pale render. Jmr-3672 is manufactured as a single or double door on a steel system with an aluminum trim. Nothing is cut until the opening is surveyed, and the powder-coated steel with a lacquered or wood-grain face is signed off against a sample.",
    highlights: [
      "Classical panel layout in a soft mid-green",
      "Satin finish that holds its tone in daylight",
      "Single or double assembly from the same tooling"
    ],
    faqs: [
      {
        question: "Is sage green a stocked colour?",
        answer: "It is a stocked finish; any RAL equivalent can be matched."
      },
      {
        question: "Does the panel layout differ from Jmr-3670?",
        answer: "The layout is shared; only the finish and hardware differ between the two designs."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-core-armored-doors",
      "double-entry-doors"
    ]
  },

  {
    id: "pivot-prime-5893-oversized-aluminum-pivot-front-door",
    slug: "pivot-prime-5893-oversized-aluminum-pivot-front-door",
    name: "Pivot Prime #5893",
    seoTitle: "Oversized Aluminum Pivot Front Door | Pivot Prime 5893 | JMR Habitat",
    seoDescription: "Pivot Prime 5893 is an oversized aluminum pivot front door with an offset axis and clean horizontal lines, built to project dimensions and finish selections.",
    shortDesc: "An oversized aluminum pivot entrance door with an offset axis and clean horizontal lines.",
    img: "/assets/images/products/hires/pivot-prime-5893.webp",
    altText: "Oversized Aluminum Pivot Entrance Door",
    params: {
      style: "Oversized pivot",
      material: "Non-thermally broken aluminum",
      configuration: "Single pivot door",
      leaf: "95 mm",
      frame: "95 mm",
      glass: "None, solid panel",
      locking: "Stainless steel multi-point lock",
      smartLock: "Fingerprint lock ready",
      thermalBreak: "Non-thermally broken"
    },
    description: "Pivot Prime 5893 is an oversized aluminum pivot front door with an offset axis and horizontal lines. The non-thermally broken system has a 95 mm leaf and 95 mm frame. Maximum overall frame dimensions are 2440 mm wide by 3550 mm high; confirm the finished opening and sidelight layout on the approved project drawing.",
    highlights: [
      "Offset pivot axis carries a wide, tall leaf",
      "No visible hinges at the reveal",
      "Horizontal lines held level across the full height"
    ],
    faqs: [
      {
        question: "How wide can a pivot leaf go?",
        answer: "Leaf width is set by the pivot hardware rating and the opening; send the dimensions and we will confirm the axis position."
      },
      {
        question: "Does a pivot door need a floor plate?",
        answer: "The pivot set is floor-mounted with a top guide, finished to match the threshold."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "The leaf and frame use non-thermally broken aluminum. Finish and glazing selections are confirmed for the project before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "pivot-doors",
      "pivot-prime-5893-oversized-aluminum-pivot-front-door"
    ]
  },
  {
    id: "j-5496-oxidized-look-aluminum-pivot-front-door",
    slug: "j-5496-oxidized-look-aluminum-pivot-front-door",
    seoTitle: "Oxidized-Look Aluminum Pivot Door | J-5496 | JMR Habitat",
    seoDescription: "J-5496 pairs an oxidized-look aluminum pivot door with a glazed sidelight. A non-thermal 95 mm leaf and frame, made to project dimensions.",
    name: "J-5496",
    shortDesc: "An oxidized-look aluminum pivot entrance door with a glazed sidelight and printed surface texture.",
    img: "/assets/images/products/hires/j-5496.webp",
    altText: "Faux-Oxidized Pivot Door with 3D Texture",
    params: {
      style: "Faux-oxidized",
      material: "Non-thermally broken aluminum",
      configuration: "Single pivot door with glazed sidelight; layout to project drawing",
      leaf: "95 mm",
      frame: "95 mm",
      glass: "Glazed sidelight; glass build-up to project specification",
      locking: "Stainless steel multi-point lock",
      smartLock: "Fingerprint lock ready",
      thermalBreak: "Non-thermally broken"
    },
    description: "J-5496 combines an oxidized-look printed finish with an aluminum pivot door and glazed sidelight. The non-thermally broken system has a 95 mm leaf and 95 mm frame. Maximum overall frame dimensions are 2440 mm wide by 3550 mm high; confirm the finished opening and sidelight layout on the approved project drawing.",
    highlights: [
      "3D-printed oxidized texture, repeatable across a project",
      "Pivot operation for a wide single leaf",
      "Finish sealed so the texture does not continue to oxidize"
    ],
    faqs: [
      {
        question: "Will the texture keep changing outdoors?",
        answer: "No, the printed texture is sealed under a clear coat, so the appearance is fixed at manufacture."
      },
      {
        question: "Can the pattern be matched across several doors?",
        answer: "Yes, the print file is reused, so units in the same project match."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "The leaf and frame use non-thermally broken aluminum. Finish and glazing selections are confirmed for the project before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "pivot-doors",
      "doors-with-lites",
      "front-doors-with-sidelights",
      "front-doors-with-glass"
    ]
  },
  {
    id: "j-3662-steel-front-door",
    slug: "j-3662-steel-front-door",
    seoTitle: "Cream Steel Front Door with Arched Applique | J-3662 | JMR Habitat",
    seoDescription: "J-3662 is a cream-lacquered steel front door with a decorative arched applique panel and brass detailing. A custom single steel leaf with aluminum trim.",
    name: "J-3662",
    shortDesc: "A cream lacquered steel entrance door with a decorative arched applique panel and brass detailing.",
    img: "/assets/images/products/hires/arched-neoclassical.webp",
    altText: "J-3662 cream steel front door with decorative arched applique panel",
    params: {
      style: "Neoclassical with arched applique panel",
      material: "Steel system with aluminum trim",
      configuration: "Single door",
      leaf: "70 mm",
      frame: "90 mm",
      glass: "Glazing options confirmed per project drawing",
      locking: "Multi-point lock with anti-drill cylinder",
      smartLock: "Smart lock compatible",
      core: "Aluminum honeycomb or foam filling, selectable"
    },
    description: "The J-3662 is a rectangular steel front door carrying a decorative arched applique panel on the leaf, so the neoclassical arch reads as applied detailing rather than a curved door head. Each J-3662 is made to the project opening: 70 mm leaf, 90 mm frame, steel system with an aluminum trim. The powder-coated steel with a lacquered or wood-grain face can be matched to the existing facade before production.",
    highlights: [
      "Decorative arched applique panel on a rectangular steel leaf",
      "Cream lacquer with brass detailing",
      "Delivered for a Paris residential project"
    ],
    faqs: [
      {
        question: "Is the J-3662 an arched door?",
        answer: "No. The J-3662 is a rectangular steel front door; the arch is a decorative applique panel applied to the leaf face, not a curved head or frame."
      },
      {
        question: "Can the applique design be changed?",
        answer: "The decorative arch panel detailing can be adjusted on the production drawing, which is confirmed with you before manufacturing."
      },
      {
        question: "Can this design be custom sized?",
        answer: "Yes. Every JMR Habitat door is built to the opening dimensions on your survey or drawing, including non-standard widths and heights."
      },
      {
        question: "Which materials and finishes are available?",
        answer: "This design is built in Steel system with aluminum trim. Powder-coated colours, wood-look and metallic finishes are available, and a physical sample can be approved before production."
      },
      {
        question: "How do I specify this door for a project?",
        answer: "Send the opening dimensions, a drawing or reference image and your finish direction through the inquiry form; the team returns a specification and drawing for approval."
      }
    ],
    collections: [
      "steel-entry-doors"
    ]
  },
  ...planningDesigns
];

// One confirmed source for frame-size limits; configurations still require drawings.
for (const design of doorDesigns) {
  const family = sizeFamilyFor(design);
  // A complete assembly with fixed glazing needs its own overall frame dimensions.
  design.sizeFamily = design.frameSizeNote ? null : family;
  const limits = productStandards[family];
  design.params.size = design.frameSizeNote ?? `Single: ${formatFrameSize(limits.single)}; unequal double: ${limits.singleOnly ? "not offered" : formatFrameSize(limits.unequal)}; equal double: ${limits.singleOnly ? "not offered" : formatFrameSize(limits.double)} (overall frame; family limits)`;
}

export const featuredProducts = [
  { ...doorDesigns.find((design) => design.slug === "jmr-2103-two-tone-steel-front-door"), id: 1, series: "Steel" },
  { ...doorDesigns.find((design) => design.slug === "jmr-3670-classic-panelled-steel-front-door"), id: 2, series: "Armored" },
  {
    id: 3,
    name: "Pivot Prime #5893",
    series: "Minimalist",
    shortDesc: "Offset pivot, minimalist lines, grand entrance.",
    img: "/assets/images/products/hires/pivot-prime-5893.webp",
    altText: "Oversized aluminum pivot entrance door with clean horizontal lines",
    params: {
      style: "Ultra Modern",
      material: "High-grade Aluminum",
      configuration: "Single pivot door",
      smartLock: "Optional",
      size: "See the confirmed construction-family size limits"
    },
    description:
      "An offset pivot door designed for maximum use of large spaces, featuring clean horizontal lines for high-end residential entries."
  },
  { ...doorDesigns[0], id: 4, series: "Luminous" },
  {
    id: 5,
    name: "Neoclassical #2250",
    href: "/products/steel-core-armored-doors",
    series: "Neoclassical",
    shortDesc: "Tiered moldings, refined regency aesthetics.",
    img: "/assets/images/products/British panel door.jpg",
    altText: "Steel entrance door with tiered moldings in deep blue satin lacquer",
    params: {
      style: "Modern British Neoclassical",
      material: "Steel + Aluminum profile",
      configuration: "Single door",
      smartLock: "Optional + Round knob",
      size: "See the confirmed construction-family size limits"
    },
    description:
      "A sophisticated modern regency design featuring dual recessed panels with tiered moldings, finished in a deep petroleum blue satin lacquer."
  },
  { ...doorDesigns.find((design) => design.slug === "jmr-3610-fluted-armored-steel-front-door"), id: 6, series: "Minimalist" }
];

export const productCollections = [
  {
    slug: "essential-entrance-doors",
    title: "Essentials Collection",
    shortDesc: "Multi-family housing, refined finishes.",
    seoTitle: "Essentials Collection: Steel & Aluminum Entrance Doors",
    seoDescription: "Explore Essentials steel and aluminum entrance doors: wood-grain finishes, fluted panels, a glazed sidelight design and an unequal double-leaf option.",
    h1: "Essentials: Steel & Aluminum Entrance Doors",
    img: "/assets/images/products/hires/j-2009.webp",
    items: [
      productItem("J-2009", "/assets/images/products/hires/j-2009.webp", "Vertical fluted aluminum panel.", "A modern steel entrance door featuring vertical fluted aluminum accents.", "Steel entrance door with vertical fluted aluminum panel"),
      productItem("J-2002", "/assets/images/products/hires/j-2002.webp", "Heat transfer wood grain.", "A mid-range steel entrance door featuring premium heat transfer wood grain and a vertical minimalist handle.", "Steel entrance door with heat transfer wood grain finish"),
      productItem("J-2006", "/assets/images/products/hires/j-2006.webp", "Vertical fluted textures, brushed gold handle.", "A premium steel entrance door with full-surface vertical fluted textures and a striking brushed gold handle.", "Steel entrance door with vertical fluted texture and brushed gold handle"),
      productItem("J-2007", "/assets/images/products/hires/j-2007.webp", "Sandalwood wood grain.", "A premium steel entrance door distinguished by its rich sandalwood wood grain finish.", "Steel entrance door with sandalwood wood grain finish"),
      productItem("J-2015", "/assets/images/products/hires/j-2015.webp", "Pressed pattern, timeless design.", "A versatile steel entrance door featuring a subtle pressed pattern for a clean, timeless design.", "Steel entrance door with pressed pattern and clean horizontal lines")
    ,
      {
        id: "jt-02-wood-grain-aluminum-front-door-with-sidelight",
        name: "JT-02",
        shortDesc: " Scandinavian Wood Grain Finish",
        img: "/assets/images/products/hires/jt-02.webp",
        altText: "Modern Entry Door with Sidelight & Wood Grain Finish",
        params: {
          style: "Minimalist Modern",
          material: "Aluminum",
          configuration: "Single or Double",
          smartLock: "Optional",
          size: "See the confirmed construction-family size limits"
        },
        description: "The main panel features a large area of warm wood grain finish. Its delicate and inviting horizontal textures break the icy coldness of traditional steel or iron doors. The surface is partitioned by evenly parallel, micro-grooved horizontal lines, visually expanding the door's width and giving the entire facade a more solid, grounded, and dignified presence."
      },
      {
        id: "jmr-2662-unequal-double-steel-front-door",
        slug: "jmr-2662-unequal-double-steel-front-door",
        name: "J-2662",
        shortDesc: "Unequal double leaf, arched recessed panels.",
        img: "/assets/images/products/cutouts/jmr-2662.webp",
        altText: "Unequal Double Steel Entrance Door with Arched Panels",
        params: {
          style: "Arched panel",
          material: "Steel system with aluminum trim",
          configuration: "Unequal double leaf",
          smartLock: "Smart lock compatible",
          size: "See the confirmed construction-family size limits"
        },
        description: "A steel unequal double door: a wide main leaf carries the arched recessed panel and the lock, and a narrow secondary leaf repeats the panel rhythm at reduced width instead of reading as a bolted-on side panel. 90 mm leaf, closed with an aluminium trim line."
      }]
  },
  {
    slug: "elegant-steel-doors",
    title: "Elegant Steel Doors",
    shortDesc: "Classical splicing, elegant three-grid design.",
    seoTitle: "Elegant Steel Door Collection: Sculpted Handles & Textures",
    seoDescription: "Explore the Elegant steel entrance door collection, including sculptural pulls, mixed metal and wood-grain panels, textured faces and flush-lock detailing.",
    h1: "Elegant Steel Entrance Door Collection",
    img: "/assets/images/products/armored/jmr3670.jpg",
    items: [
      productItem("Jmr-2003", "/assets/images/products/elegant collection/jmr2003.jpg", "Sculptural raised pull handle.", "Modern steel entrance door with sculptural aluminum handle and textured architectural metal detailing.", "Aluminum entrance door with sculptural raised pull handle"),
      productItem("Jmr-2103", "/assets/images/products/elegant collection/jmr2103.jpg", "Mixed metal finish integration.", "Combining wood transfer finishes, metallic coatings, aluminum panels, and steel into a refined multi-material composition.", "Entrance door with mixed metal and wood grain finish integration"),
      productItem("Jmr-2110", "/assets/images/products/elegant collection/jmr2110.jpg", "Horizontal statement pull handle.", "A horizontal architectural handle and precision fluted aluminum detailing.", "Aluminum entrance door with horizontal statement pull handle"),
      productItem("J-2008", "/assets/images/products/elegant collection/jmrDH01.jpg", "Textured steel, refined handle pairing.", "Modern steel entrance door with integrated sculptural handle and brushed architectural metal detailing.", "Textured steel entrance door with integrated architectural handle"),
      productItem("J-2215", "/assets/images/products/elegant collection/jmrDH02.jpg", "Architectural flush lock system.", "Layered textured surfaces and a refined horizontal metallic accent.", "Textured steel entrance door with flush architectural lock system")
    ]
  },
  {
    slug: "doors-with-lites",
    title: "Doors with lites",
    shortDesc: "Glass integration, natural light.",
    seoTitle: "Aluminum Door Collection: Glass Lites & Sidelights",
    seoDescription: "Compare aluminum entrance designs in the Doors with Lites collection, with fluted glass sidelights, patterned glazing in the leaf and pivot entrance layouts.",
    h1: "Aluminum Entrance Doors with Glass Lites & Sidelights",
    img: "/assets/images/products/hires/fusion-5843.webp",
    items: [doorDesigns[0], doorDesigns[3], doorDesigns[2], doorDesigns[1],
      doorDesigns.find((design) => design.slug === "j-5496-oxidized-look-aluminum-pivot-front-door")]
  },
  {
    slug: "steel-core-armored-doors",
    title: "Steel Core Armored",
    shortDesc: "Tiered moldings, refined regency aesthetics.",
    seoTitle: "Armored Doors & High Security Steel Front Doors",
    seoDescription: "Explore armored doors and high security steel front doors: panelled, wood-grain, carved and metallic steel-core designs built to project size. Compare construction and finish.",
    h1: "Armored Doors: Steel-Core High Security Front Doors",
    img: "/assets/images/products/British panel door.jpg",
    items: [
      productItem("Jmr-015", "/assets/images/products/armored/jmr015.jpg", "Double-panel, blue-gray finish.", "Classic double-panel detailing and a smooth matte blue-gray finish.", "Double-panel steel entrance door in matte blue-gray finish"),
      productItem("Jmr-018", "/assets/images/products/armored/jmr018.jpg", "Radial textured, integrated sculptural handle.", "Intricate radial textured detailing with a monochromatic champagne-gold finish.", "Aluminum entrance door with radial texture and champagne-gold finish"),
      productItem("Jmr-3107", "/assets/images/products/armored/jmr3107.jpg", "Customizable house number plaque, concealed handles.", "Full-height wall panel design with integrated brushed gold detailing.", "Full-height armored entrance door with integrated house number plaque"),
      productItem("J-2055", "/assets/images/products/armored/jmr3358.jpg", "Natural woodgrain, elongated pull handle.", "Rich natural woodgrain finishes with contrasting matte black metal accents.", "Natural wood grain entrance door with elongated black pull handle"),
      productItem("Jmr-3610", "/assets/images/products/armored/jmr3610.jpg", "Subtle vertical fluted detailing.", "Sleek monochromatic finish with subtle vertical fluted detailing.", "Satin aluminum entrance door with subtle vertical fluted detailing"),
      productItem("Jmr-3618", "/assets/images/products/armored/jmr3618.jpg", "Metallic bronze finish, artistic handle.", "Warm metallic bronze finish with sculptural artistic handle.", "Entrance door in metallic bronze finish with sculptural handle"),
      productItem("Jmr-3670", "/assets/images/products/armored/jmr3670.jpg", "Classic panel detailing, decorative ring knockers.", "Elegant classic panel detailing in a deep matte black finish.", "Classic panel steel entrance door with decorative ring knockers"),
      productItem("Jmr-3672", "/assets/images/products/armored/jmr3672.jpg", "Classical panel detailing in soft sage green.", "Refined classical panel detailing in a soft sage green finish.", "Classic panel entrance door in soft sage green finish")
    ]
  }
];

// Keep the armored collection linked to the same canonical product pages.
for (const collection of productCollections) {
  collection.items.push(...planningDesigns.filter((design) => design.collections.includes(collection.slug)));
}

// Keep every card/modal aligned with the canonical model and confirmed sizes.
for (const card of [...featuredProducts, ...productCollections.flatMap((collection) => collection.items)]) {
  const slug = designSlugFor(card);
  const design = doorDesigns.find((item) => item.slug === slug);
  if (design && card !== design) {
    card.params = { ...design.params };
    card.description = design.description;
    card.altText = design.altText;
  } else if (card.href === "/products/steel-core-armored-doors") {
    const limits = productStandards.armored;
    card.params.size = `Single: ${formatFrameSize(limits.single)}; unequal double: ${formatFrameSize(limits.unequal)}; equal double: ${formatFrameSize(limits.double)} (overall frame)`;
  }
}

export const productCategories = [
  {
    title: "Pivot Doors",
    slug: "pivot-doors",
    shortDesc: "Large-format pivot entrance doors built to project dimensions.",
    img: "/assets/images/products/hires/pivot-prime-5893.webp",
    href: "/products/pivot-doors"
  },
  {
    title: "Modern Aluminum Front Doors",
    slug: "modern-aluminum-front-doors",
    shortDesc: "Modern front doors and aluminum entry doors, with steel-core armored options, clean lines and custom finishes.",
    img: "/assets/images/products/armored/jmr3610.jpg",
    href: "/products/modern-aluminum-front-doors"
  },
  {
    title: "Front Doors with Glass and Sidelights",
    slug: "front-doors-with-glass-and-sidelights",
    shortDesc: "Custom entrance doors with integrated glass, single or double sidelights and transoms.",
    img: "/assets/images/products/hires/fusion-5843.webp",
    href: "/products/front-doors-with-glass-and-sidelights"
  },
  {
    title: "Double Entry Doors",
    slug: "double-entry-doors",
    shortDesc: "Custom double-door systems for wider entrances.",
    img: "/assets/images/products/armored/jmr3670.jpg",
    href: "/products/double-entry-doors"
  },
  {
    title: "Thermal Break Doors",
    slug: "thermal-break-aluminum-doors",
    shortDesc: "Thermal break aluminum entrance doors with a PA66 polyamide insulating strip for cold regions and heated homes.",
    img: "/assets/images/products/ht-03/studio-v1.webp",
    href: "/products/thermal-break-aluminum-doors"
  },
  {
    title: "Steel Entry Doors",
    slug: "steel-entry-doors",
    shortDesc: "Custom steel entrance doors with strength and design flexibility.",
    img: "/assets/images/products/hires/j-2009.webp",
    href: "/products/steel-entry-doors"
  },
  {
    title: "Arched Front Doors",
    slug: "arched-front-doors",
    shortDesc: "Custom arched entrance doors built to your opening dimensions.",
    img: "/assets/images/products/hires/j-4244.webp",
    href: "/products/arched-front-doors"
  },
  {
    title: "Ventilation Doors",
    slug: "ventilation-doors",
    shortDesc: "Ventilated front doors with openable panels, door ventilation grilles and removable washable screen mesh.",
    img: "/assets/images/products/ventilation/ventilation-door-2130-porch.webp",
    href: "/products/ventilation-doors"
  },
  {
    title: "Fire Rated Doors",
    slug: "fire-rated-doors",
    shortDesc: "Rated entrance assemblies built to project specifications.",
    img: "/assets/images/products/hires/j-2015.webp",
    href: "/products/fire-rated-doors"
  }
];

export const dailyWorks = [
  {
    id: 107,
    name: "Ocean Wave Smart LED",
    date: "2026-06-10",
    description: "An ultra-modern dual-panel-crafted ocean wave metal relief. Equipped with horizontal handles integrated with ambient blue LED illumination.",
    realImg: "/assets/images/daily/2026-06-10-ocean-wave-smart-led-real-mqpywamj.webp",
    renderImg: "/assets/images/daily/2026-06-10-ocean-wave-smart-led-render-mqpywajs.webp",
    altText: "Modern Ocean Wave Texture Armored Entrance Door with LED Handle",
    designPhilosophy: "\"Rhythm of Water\" - Inspired by the natural flow of ocean waves. The fluid textures symbolize wealth and flexibility, while the embedded blue light ray provides a guiding beacon of home and advanced security.",
    structure: "Steel Core Armored",
    surfaceFinish: "Metallic Painting"
  },
  {
    id: 106,
    name: "Diamond Armor Elite",
    date: "2026-06-23",
    description: "Armored entrance door featuring a stunning, precision-cut diamond geometric pattern on bronze relief. ",
    realImg: "/assets/images/daily/2026-06-23-diamond-armor-elite-real-mqpxnkgj.webp",
    renderImg: "/assets/images/daily/2026-06-23-diamond-armor-elite-render-mqpxnkdz.webp",
    altText: "Luxury Diamond Pattern Armored Entrance Door",
    designPhilosophy: "\"Eternal Brilliance\" - Inspired by the architectural brilliance of diamond cutting. The geometric facets catch light from every angle, symbolizing unyielding security and timeless luxury.",
    structure: "Full Aluminum Profile",
    surfaceFinish: "Brushed champagne gold by metallic painting"
  },
  {
    id: 101,
    name: "Anthracite Tech Dual",
    date: "2026-04-1",
    description: "Modern German industrial entrance with symmetrical vertical fluting and integrated architectural casing.",
    realImg: "/assets/images/daily/Modern industrial door real.jpg",
    renderImg: "/assets/images/daily/Modern industrial door render.jpg",
    altText: "Anthracite steel entrance door with vertical fluting and architectural casing",
    designPhilosophy: "Technical minimalist approach emphasizing armored security and architectural permanence through clean geometry.",
    structure: "Steel",
    surfaceFinish: "Fine-textured metallic fluorocarbon coating"
  },
  {
    id: 102,
    name: "Ethereal Impression",
    date: "2026-05-11",
    description: "An artistic avant-garde entrance featuring a seamless landscape mural and a bespoke sculptural butterfly handle.",
    realImg: "/assets/images/daily/Fine Art door real.jpg",
    renderImg: "/assets/images/daily/Fine Art door render.jpg",
    altText: "Matte black aluminum entrance door with fine art mural and sculptural handle",
    designPhilosophy: "Simplicity meets sophistication - where every detail is meticulously crafted for the modern urban dweller.",
    structure: "Full Aluminum profile system",
    surfaceFinish: "Textured matte black with anti-fingerprint coating"
  },
  {
    id: 103,
    name: "Walnut Accent Elite",
    date: "2025-04-5",
    description: "An asymmetrical Italian-inspired entrance balancing expansive natural wood textures with a bold vertical metallic band.",
    realImg: "/assets/images/daily/Walnut Accent Elite real.jpg",
    renderImg: "/assets/images/daily/Walnut Accent Elite render.jpg",
    altText: "Walnut wood grain entrance door with a matte carbon steel vertical band",
    designPhilosophy: "Merging the organic warmth of timber with the structural precision of carbon-toned metal for a sophisticated residential facade.",
    structure: "Steel Core Armored",
    surfaceFinish: "Walnut wood grain paired with Matte Carbon Grey fluorocarbon-coated steel"
  },
  {
    id: 104,
    name: "Arch Neoclassical",
    date: "2025-04-9",
    description: "A refined French-European entrance featuring elegant arched moldings and personalized brass detailing.",
    realImg: "/assets/images/daily/Arch new classic door real.jpg",
    renderImg: "/assets/images/daily/Arch new classic door render.jpg",
    altText: "Cream lacquered steel arched entrance door with brass detailing",
    designPhilosophy: "Bridging 19th-century European architectural grace with 21st-century smart security functionality.",
    structure: "Steel",
    surfaceFinish: "Satin-finish lacquer in Creamy Off-White on a high-density smooth substrate"
  },
  {
    id: 105,
    name: "Celestial Bronze",
    date: "2025-5-27",
    description: "A sculptural luxury entry defined by radiant bronze textures and minimalist architectural framing.",
    realImg: "/assets/images/daily/Bronze Relic real.jpg",
    renderImg: "/assets/images/daily/Bronze Relic render.jpg",
    altText: "Patinated bronze entrance door with sunburst relief texture",
    designPhilosophy: "Blending gallery-scale spatial composition with artisanal bronze craftsmanship, creating an immersive arrival experience.",
    structure: "Thermal break",
    surfaceFinish: "Handcrafted patinated bronze with sculpted sunburst relief texture"
  }
];

export const projectCases = [
  {
    id: "dubai-villa-pivot-entry",
    title: "Modern Villa Pivot Entrance",
    category: "Villa",
    doorType: "Pivot Door",
    location: "Dubai, UAE",
    date: "2026.05",
    img: "/assets/images/daily/Modern industrial door real.jpg",
    description: "Oversized dark metal entrance with architectural casing for a private villa facade."
  },
  {
    id: "hangzhou-art-villa-entry",
    title: "Artistic Villa Entrance",
    category: "Villa",
    doorType: "Art Door",
    location: "Hangzhou, China",
    date: "2026.04",
    img: "/assets/images/daily/Fine Art door real.jpg",
    description: "Custom artistic surface and sculptural handle designed as a residential focal point."
  },
  {
    id: "riyadh-walnut-residence",
    title: "Walnut Accent Residence",
    category: "Residential",
    doorType: "Armored Door",
    location: "Riyadh, Saudi Arabia",
    date: "2025.11",
    img: "/assets/images/daily/Walnut Accent Elite real.jpg",
    description: "Warm wood grain and carbon metal pairing for a high-end private residential project."
  },
  {
    id: "paris-arched-townhouse",
    title: "Arched Townhouse Entry",
    category: "Residential",
    doorType: "Classic Door",
    location: "Paris, France",
    date: "2025.09",
    img: "/assets/images/products/hires/arched-neoclassical.webp",
    description: "Neoclassical steel entrance with decorative arched applique detailing and smart security hardware."
  },
  {
    id: "doha-bronze-hotel-suite",
    title: "Bronze Luxury Suite Entry",
    category: "Hotel",
    doorType: "Luxury Door",
    location: "Doha, Qatar",
    date: "2025.08",
    img: "/assets/images/daily/Bronze Relic real.jpg",
    description: "Bronze textured statement door developed for a premium hospitality interior."
  },
  {
    id: "melbourne-apartment-steel",
    title: "Apartment Steel Door Upgrade",
    category: "Apartment",
    doorType: "Steel Door",
    location: "Melbourne, Australia",
    date: "2025.07",
    img: "/assets/images/products/hires/j-2009.webp",
    description: "Multi-unit apartment entrance upgrade with durable steel structure and refined finish."
  },
  {
    id: "singapore-commercial-glass",
    title: "Commercial Glass Entry",
    category: "Commercial",
    doorType: "Glass Door",
    location: "Singapore",
    date: "2025.06",
    img: "/assets/images/products/hires/fusion-5843.webp",
    description: "Thermal break aluminum and glass system for a modern commercial entrance."
  },
  {
    id: "california-custom-armored",
    title: "Custom Armored Residence",
    category: "Villa",
    doorType: "Armored Door",
    location: "California, USA",
    date: "2025.05",
    img: "/assets/images/products/armored/jmr3670.jpg",
    description: "Classical armored entrance with deep matte finish and decorative hardware details."
  }
];

export const blogCategories = [
  { id: "company-news", label: "Company News" },
  { id: "industry", label: "Industry" },
  { id: "guides", label: "Guides" }
];

export const blogPosts = [
  { id: 241, category: "guides", title: "Custom Front Doors: Materials, Ordering, MOQ and Lead Times", date: "2026-12-29", excerpt: "Choose materials and configurations, then plan drawings, minimum quantities, production and shipping for a custom door order.", img: "/assets/images/blog/custom-front-doors/complete-entry.webp", cardAlt: "Custom front door with glazed panels and a sidelight", href: "/blog/custom-front-doors", tags: ["Custom Front Doors", "Custom Entry Doors", "Made to Measure Front Doors"] },
  { id: 240, category: "guides", title: "Wrought Iron Front Doors: A Buyer's Guide to Design, Materials and Sourcing", date: "2026-12-28", excerpt: "A practical guide to iron door materials, finishes, configurations and custom sourcing.", img: "/assets/images/blog/wrought-iron-front-doors/iron-entry-enhanced.webp", cardAlt: "Wrought iron entrance door with scrollwork and sidelights", href: "/blog/wrought-iron-front-doors", tags: ["Wrought Iron Front Doors", "Iron Front Door", "Wrought Iron Double Doors"] },
  {
  "id": 206,
  "category": "guides",
  "section": "guides",
  "guideTopic": "Measuring your entrance",
  "title": "How to Measure an Entry Door: Slab, Frame and Rough Opening",
  "date": "2026-12-10",
  "excerpt": "Follow illustrated steps to measure the door slab, outside frame, rough opening and wall depth.",
  "img": "/assets/images/guides/measurement-opening-card-v2.webp",
  "cardAlt": "Three-dimensional doorway illustrations showing width, height and wall-depth measuring positions",
  "href": "/blog/how-to-measure-an-entry-door"
},
  {
  "id": 207,
  "category": "guides",
  "section": "guides",
  "guideTopic": "Opening direction",
  "title": "Inswing vs Outswing Doors: Confirm Handing",
  "date": "2026-12-10",
  "excerpt": "Four cutaway-room illustrations show the opening direction and hinge side from outside, with a checklist for approving your door drawing.",
  "img": "/assets/images/guides/swing-room-card.webp",
  "cardAlt": "Cutaway-room illustrations comparing an outward and inward opening entrance door",
  "href": "/blog/entry-door-swing-and-handing"
},
  {
    id: 208,
    category: "guides",
    title: "Standard Front Door Width & Sizes: 36×80, 32×80, Double Doors & Sidelights",
    date: "2026-12-10",
    excerpt: "The most common standard front door size in the United States is 36 × 80 inches (914 × 2,032 mm) for a single door slab.",
    img: "/assets/images/blog/standard-front-door-sizes/standard-door-size.webp",
    cardAlt: "Standard front door size diagram for a 36 by 80 inch single door",
    href: "/blog/standard-front-door-sizes",
    tags: ["Front Door Sizes", "Entry Door Sizes", "Sidelights", "Rough Opening"]
  },
  {
    id: 209,
    category: "guides",
    title: "Steel vs All-Aluminum vs Thermal-Break Aluminum Front Doors",
    date: "2026-12-10",
    excerpt: "There are three common metal entrance-door structures, not two: steel, all-aluminum and thermal-break aluminum doors.",
    img: "/assets/images/blog/steel-vs-aluminum/steel-door-jt6005.png",
    cardAlt: "Steel front door compared with all-aluminum and thermal-break aluminum doors",
    href: "/blog/steel-vs-all-aluminum-vs-thermal-break-doors",
    tags: ["Steel Doors", "Aluminum Doors", "Thermal Break", "Door Comparison"]
  },
  {
    id: 210,
    category: "guides",
    title: "What Is a Thermal Break Door? Condensation, U-Value & Cold Climates",
    date: "2026-12-10",
    excerpt: "A thermal break door contains an insulating barrier that separates the inside surface from the outside surface.",
    img: "/assets/images/blog/thermal-break-door/thermal-break-structure-en.jpg",
    cardAlt: "Thermal break door structure with insulating strip, front and back panels and threshold",
    href: "/blog/what-is-a-thermal-break-door",
    tags: ["Thermal Break", "Condensation", "U-Value", "Cold Climate Doors"]
  },
  {
    id: 211,
    category: "guides",
    title: "What Determines Custom Front Door Cost? Size, Material, Glass & Hardware",
    date: "2026-12-10",
    excerpt: "Custom front door cost is determined mainly by size, material system, glass, hardware and finish.",
    img: "/assets/images/blog/custom-front-door-cost/three-door-structures.webp",
    cardAlt: "Three custom front door structures that affect project cost",
    href: "/blog/custom-front-door-cost-factors",
    tags: ["Custom Front Door", "Door Cost Factors", "Glass", "Hardware"]
  },
  {
    id: 212,
    category: "guides",
    title: "Single vs Double Front Door: Everyday Width, Sealing & When Each Wins",
    date: "2026-12-10",
    excerpt: "A single front door usually gives a wider everyday passage and simpler sealing than one leaf of a double door.",
    img: "/assets/images/blog/single-vs-double-front-door/door-sidelights-transom.webp",
    cardAlt: "Front door with sidelights and transom compared with double front doors",
    href: "/blog/single-vs-double-front-door",
    tags: ["Single Front Door", "Double Front Door", "Sidelights", "Door Sealing"]
  },
  {
    id: 213,
    category: "guides",
    title: "What Is a Pivot Door and How Does It Work? Offset, Weight & Clearance",
    date: "2026-12-10",
    excerpt: "A pivot door rotates on pivot points at the top and bottom, rather than swinging from side hinges.",
    img: "/assets/images/blog/what-is-a-pivot-door/pivot-door-pz05.png",
    cardAlt: "Pivot entrance door showing offset pivot design",
    href: "/blog/what-is-a-pivot-door",
    tags: ["Pivot Door", "Offset Pivot", "Entrance Door", "Door Clearance"]
  },
  { id: 214, category: "guides", title: "Front Door Sidelights: Pros, Cons, Privacy and Security", date: "2026-12-12", excerpt: "Should you add sidelights beside your front door? Light, privacy, security, insulation, sizing and glass choices explained.", img: "/assets/images/blog/front-door-sidelights-pros-and-cons/wood-grain-door-frosted-sidelight.webp", cardAlt: "Wood-grain front door with a full-height frosted glass sidelight by JMR Habitat", href: "/blog/front-door-sidelights-pros-and-cons", tags: ["Front Door Sidelights", "Sidelight Privacy", "Entry Door Glass"] },
  { id: 215, category: "guides", title: "Low-E vs Tempered vs Laminated Glass for Front Doors", date: "2026-12-12", excerpt: "Low-E, tempered and laminated glass do different jobs. How coatings, safety glass and interlayers combine.", img: "/assets/images/blog/low-e-vs-tempered-vs-laminated-glass-front-door/white-four-lite-glass-front-door.webp", cardAlt: "White front door with four divided glass lites on a light-sided house", href: "/blog/low-e-vs-tempered-vs-laminated-glass-front-door", tags: ["Low-E Glass", "Tempered Glass", "Laminated Glass"] },
  { id: 216, category: "guides", title: "Most Secure Front Door Material: Steel, Aluminum or Armored?", date: "2026-12-12", excerpt: "Which front door material is most secure? Leaf construction, locks, hinges, frame fixing and glass compared.", img: "/assets/images/blog/most-secure-front-door-material/black-armored-door-gold-band.webp", cardAlt: "Black armored front door with a gold horizontal band on a modern villa entrance", href: "/blog/most-secure-front-door-material", tags: ["Secure Front Door", "Armored Door", "Steel Door"] },
  { id: 217, category: "guides", title: "Do Metal Front Doors Get Hot in Summer? Steel & Aluminum Explained", date: "2026-12-12", excerpt: "How insulation, thermal breaks, color, shade and glass keep a metal entrance door comfortable.", img: "/assets/images/blog/do-metal-front-doors-get-hot-in-summer/steel-door-shaded-sunlit-wall.webp", cardAlt: "Charcoal steel front door beside a sunlit beige wall with tree shade", href: "/blog/do-metal-front-doors-get-hot-in-summer", tags: ["Metal Front Door", "Thermal Break", "Hot Climate"] },
  { id: 218, category: "guides", title: "UL 10C Fire Doors: 120-Minute Steel Fire Door Guide", date: "2026-12-12", excerpt: "What UL 10C means, what a 120-minute rating covers, and why the whole steel assembly matters.", img: "/assets/images/blog/ul-10c-fire-doors-120-minute-steel/classic-steel-entrance-door-stone-facade.webp", cardAlt: "Classic black steel entrance door in a stone facade with steps", href: "/blog/ul-10c-fire-doors-120-minute-steel", tags: ["UL 10C", "Steel Fire Door", "120 Minute Fire Door"] },
  { id: 219, category: "guides", title: "Maximum Front Door Size by Material: Steel, Armored, Aluminum", date: "2026-12-12", excerpt: "Manufacturer maximum single-leaf sizes for steel, armored and aluminum entrance doors.", img: "/assets/images/blog/maximum-front-door-size/oversized-pivot-door-open-villa.webp", cardAlt: "Oversized grey pivot front door open at a modern villa entrance", href: "/blog/maximum-front-door-size", tags: ["Maximum Door Size", "Oversized Front Door", "Pivot Door"] },
  { id: 220, category: "industry", title: "How to Audit an OEM Entry Door Manufacturer in China", date: "2026-12-12", excerpt: "A practical audit checklist for importers and builders sourcing OEM entry doors from China: drawings, samples, materials, hardware, inspection and packing.", img: "/assets/images/blog/how-to-audit-an-oem-entry-door-manufacturer-in-china/oem-entry-door-manufacturer-china-laser-cutting.webp", cardAlt: "Laser cutting steel panels at an OEM entry door manufacturer in China", href: "/blog/how-to-audit-an-oem-entry-door-manufacturer-in-china", tags: ["OEM Entry Door Manufacturer China", "Private Label Front Door Manufacturer", "Custom Entry Door Factory Audit", "Entry Door Supplier Inspection Checklist"] },
  { id: 221, category: "industry", title: "Front Door Design Trends for 2027: Slim Frames, Warm Metals and Softer Geometry", date: "2026-12-12", excerpt: "Front door design trends for 2027: slim frames, softened arches, warm metal finishes, long pulls and privacy glass.", img: "/assets/images/blog/front-door-design-trends-2027/front-door-trends-2027-modern-entry-door-showroom.webp", cardAlt: "Modern entry door designs showing front door trends for 2027 in a showroom", href: "/blog/front-door-design-trends-2027", tags: ["Front Door Trends 2027", "Modern Entry Door Trends", "Iron Door Design Trends", "Front Door Design Ideas"] },
  { id: 222, category: "industry", title: "Powder Coating vs Paint for Metal Entry Doors: Finish Systems and Maintenance Explained", date: "2026-12-12", excerpt: "Powder coating vs paint for steel and aluminium entry doors: pretreatment, film build, UV and salt-spray exposure, touch-up, and what AAMA 2604/2605 mean.", img: "/assets/images/blog/powder-coating-vs-paint-metal-entry-doors/powder-coated-steel-entry-door-bronze-texture.webp", cardAlt: "Textured bronze finish on a powder coated steel entry door", href: "/blog/powder-coating-vs-paint-metal-entry-doors", tags: ["Powder Coated Steel Entry Door", "AAMA 2604 vs 2605", "Metal Front Door Finish Maintenance", "Do Steel Doors Need to Be Painted"] },
  { id: 223, category: "company-news", title: "The Bulletproof Door That Stopped Our Own Drills: Building PZ-06, a Pivot Front Door with a Bulletproof Steel Plate", date: "2026-12-12", excerpt: "A customer asked for a bulletproof door: a bulletproof steel plate inside a custom pivot front door. The added weight was only the first problem — our stainless drill bits could not get through it to fit the brass pull handle.", img: "/assets/images/blog/pz-06-bulletproof-door-story/bulletproof-door-pivot-front-door-brass-pull-handle.webp", cardAlt: "Custom pivot entrance door with customer-requested bulletproof steel plate and oversized brushed brass pull handle at JMR Habitat factory", href: "/blog/pz-06-bulletproof-door-story", tags: ["Bulletproof Door", "Bulletproof Front Door", "Bullet Resistant Door", "Custom Pivot Entrance Door", "Brass Pull Handle", "Heavy Pivot Door"] },
  { id: 224, category: "guides", title: "Large Pivot Front Door Sizes: How Big Can a Pivot Door Be?", date: "2026-12-12", excerpt: "How large can a pivot front door be? Maximum frame sizes, leaf weight, clear passage, pivot hardware and floor loading explained with real manufacturing limits.", img: "/assets/images/blog/large-pivot-front-door-sizes/large-pivot-front-door-maximum-size.webp", cardAlt: "Large pivot front door open at a modern entrance showing oversized single leaf", href: "/blog/large-pivot-front-door-sizes", tags: ["Large Pivot Front Door", "Maximum Pivot Door Size", "Oversized Pivot Door", "Pivot Door Clear Passage"] },
  { id: 225, category: "industry", title: "Aluminum Pivot Door Manufacturer in China", date: "2026-12-12", excerpt: "JMR Habitat manufactures custom aluminum pivot doors in Wuyi, Jinhua, China since 2012. 15,000 m² factory, 300+ team, orders from 1 door, samples in 25 days.", img: "/assets/images/blog/aluminum-pivot-door-manufacturer-china/aluminum-pivot-door-manufacturer-factory-china.webp", cardAlt: "Aerial view of the JMR Habitat entrance door factory in Wuyi Jinhua China", href: "/blog/aluminum-pivot-door-manufacturer-china", tags: ["Aluminum Pivot Door Manufacturer", "Pivot Door Manufacturer China", "Custom Aluminum Pivot Door", "OEM Pivot Door Factory"] },
  { id: 226, category: "guides", title: "Double Front Doors: Sizes, Equal vs Unequal Double Door Guide", date: "2026-12-12", excerpt: "Double entrance doors explained: equal vs unequal pairs, common sizes, active and inactive leaves, centre sealing and how to choose for your opening.", img: "/assets/images/blog/double-entrance-doors-guide/equal-double-entrance-door-front.webp", cardAlt: "Equal double entrance door with symmetrical glazed leaves meeting in the centre", href: "/blog/double-entrance-doors-guide", tags: ["Double Entrance Door", "Unequal Double Front Door", "Double Entry Door Sizes", "Double Front Doors With Sidelights"] },
  { id: 227, category: "industry", title: "Steel Entrance Door Manufacturer in China", date: "2026-12-12", excerpt: "JMR Habitat manufactures custom steel entrance doors in Wuyi, Jinhua, China since 2012. 1.0 mm galvanized steel leaf, 2.0 mm frame, single steel doors from 5 doors.", img: "/assets/images/blog/steel-entrance-door-manufacturer-china/steel-entrance-door-manufacturer-china-front.webp", cardAlt: "Custom steel entrance door with fluted panel design at a residence", href: "/blog/steel-entrance-door-manufacturer-china", tags: ["Steel Entrance Door Manufacturer China", "Steel Front Door Manufacturer", "Custom Steel Entry Door", "Armored Steel Door"] },
  { id: 228, category: "guides", title: "Arched and Round-Top Front Doors: Eyebrow vs Full Arch", date: "2026-12-12", excerpt: "Eyebrow arch vs full round-top front doors: how the shapes differ, how to measure the radius, and what to check for sealing, glass and frame construction.", img: "/assets/images/blog/arched-and-round-top-front-doors/arched-panel-front-door-entrance.webp", cardAlt: "White front door with tall arched raised panel design", href: "/blog/arched-and-round-top-front-doors", tags: ["Arched Front Door", "Round-Top Front Door", "Eyebrow Arch Door", "Full Arch Entrance Door"] },
  { id: 229, category: "guides", title: "Best Front Door Material for Coastal Homes: Rust Prevention and Structure", date: "2026-12-12", excerpt: "Best front door material for coastal homes: how salt air attacks steel, aluminum and hardware, why one-piece all-aluminum frames resist rust, and the coating, lock and drainage details to specify.", img: "/assets/images/blog/best-front-door-material-coastal-homes/all-aluminum-door-profile-core-section.webp", cardAlt: "All-aluminum door profile section showing insulated core", href: "/blog/best-front-door-material-coastal-homes", tags: ["Best Front Door Material For Coastal Homes", "Coastal Front Door", "Front Door Rust Prevention", "Aluminum Front Door Salt Air"] },
  { id: 230, category: "guides", title: "Pivot Entry Door Cost Factors: Hardware, Weight, Glass and Finish", date: "2026-12-14", excerpt: "What drives pivot entry door cost: leaf weight, MSTI, FritsJurgens System M+ and MENDOCK PL-01 hardware, glass and finish.", img: "/assets/images/blog/pivot-entry-door-cost-factors/pivot-entry-door-cost-factors-pz04.webp", cardAlt: "Wood-look aluminum pivot entry door with long pull handle", href: "/blog/pivot-entry-door-cost-factors", tags: ["Pivot Entry Door Cost", "Pivot Door Hardware", "FritsJurgens System M+", "Custom Pivot Door"] },
  { id: 231, category: "guides", title: "Custom Front Door Lead Time: Drawing, Production and Shipping", date: "2026-12-14", excerpt: "Drawing in 48 hours, sample 25 days, production 30-45 days from deposit, sea freight from Ningbo explained.", img: "/assets/images/blog/custom-front-door-lead-time/custom-front-door-laser-cutting.webp", cardAlt: "Laser cutting steel panels for a custom front door", href: "/blog/custom-front-door-lead-time", tags: ["Custom Front Door Lead Time", "Made To Order Front Door", "Front Door Production Time", "Ningbo Sea Freight"] },
  { id: 232, category: "guides", title: "Aluminum Carved Ventilation Door vs Wrought Iron Door", date: "2026-12-14", excerpt: "Wrought iron's rustic three-dimensional relief vs fine, fully custom carved aluminum: relative cost, weight, rust, openable panel and removable washable mesh.", img: "/assets/images/blog/aluminum-carved-ventilation-door-vs-wrought-iron/aluminum-carved-ventilation-door-vs-wrought-iron.webp", cardAlt: "Aluminum carved ventilation door with geometric panel and screen mesh", href: "/blog/aluminum-carved-ventilation-door-vs-wrought-iron", tags: ["Ventilation Door", "Ventilated Front Door", "Aluminum Carved Door", "Wrought Iron Door", "Wrought Iron vs Aluminum", "Custom Carved Pattern", "Removable Washable Screen Mesh", "Ventilation Front Door"] },
  {
    id: 205,
    category: "guides",
    title: "Historic Front Door Replacement: Keep the Original Look, Add Modern Performance",
    date: "2026-10-02",
    excerpt:
      "How historic front doors can retain traditional proportions, panels, glass and hardware while adding modern insulation, sealing and security.",
    img: "/assets/images/blog/historic-front-doors-modern-performance/larimer-square-historic-district.webp",
    cardAlt: "Historic front door replacement with modern performance",
    href: "/blog/historic-front-doors-modern-performance",
    tags: ["Historic Front Doors", "Door Replacement", "Thermal Break", "Traditional Doors"]
  },
  {
    id: 204,
    category: "industry",
    title: "The Future of Smart Entry Doors: Will the Key Become Impossible to Copy or Disappear?",
    date: "2026-07-31",
    excerpt:
      "Two smart entry door paths are shaping the future: stronger biometric identity verification and seamless ecosystem-based digital access.",
    img: "/assets/images/blog/smart-entry-door-future/jmr-smart-entry-door-card.webp",
    cardAlt: "Smart entry door technology and digital key access",
    href: "/blog/smart-entry-door-future",
    tags: ["Smart Entry Doors", "Biometric Lock", "Digital Key", "Matter Smart Home"]
  },
  {
  id: 202,
  category: "guides",
  title: "Wood-Look Aluminum and Steel vs Solid Wood",
  date: "2026-05-11",
  excerpt:
    "Compare aluminum and steel base materials, physical grain samples and care requirements before choosing a wood-look entrance.",
  img: "/assets/images/blog/wood-look-aluminum-entry-doors/hero.jpg",
  cardAlt: "Wood-look aluminum entry doors versus solid wood",
  href: "/blog/wood-look-aluminum-entry-doors"
},
  {
    id: 201,
    category: "guides",
    title: "Pivot Door vs Hinged Door: Difference, Pros, Cons & Cost",
    date: "2026-04-1",
    excerpt:
      "Understand the offset axis, clear passage, swing space, installation and cost factors before choosing a pivot entrance.",
    img: "/assets/images/blog/card-pivot.jpg",
    cardAlt: "Pivot doors versus traditional hinged front doors",
    href: "/blog/pivot-door-vs-hinged-door"
  },
  {
    id: 203,
    category: "company-news",
    title: "Middle East Showcase: Two 18 sqm Booths in Dubai and Riyadh",
    date: "2026-01-12",
    excerpt:
      "Four entrance door systems, more than 200 visitors per booth, and a place on UAE developers' procurement lists — what came out of HOMELIFE UAE and SAUDI ARABIA BDEXPO.",
    img: "/assets/images/blog/middle-east-showcase/showcase-1.jpg",
    cardAlt: "JMR Habitat entrance door display at HOMELIFE UAE and SAUDI ARABIA BDEXPO",
    href: "/blog/middle-east-door-exhibition-showcase"
}  ,{
    id: 233,
    category: "guides",
    title: "How to Choose an Insulated Entry Door: Materials, Glass & Sealing",
    date: "2026-12-22",
    excerpt: "A practical guide to insulated entry doors: thermal breaks, door cores, glass, seals, K-values and the specifications dealers should request before quoting.",
    img: "/assets/images/products/hires/fusion-5843.webp",
    cardAlt: "Thermal break aluminum insulated entry door with glass sidelight",
    href: "/blog/insulated-entry-door",
    tags: ["Insulated Entry Door", "Thermal Break", "Aluminum Entry Doors", "K-Value"]
  }

];

// Inspiration 图片更新说明：
// 1. 把新图片放到 public/assets/images/inspiration/ 文件夹。
// 2. src 写成 /assets/images/inspiration/图片文件名。
// 3. hoverText 是鼠标悬停时右下角黑色 bar 显示的两个词。
// 4. altText 是给搜索引擎和无障碍阅读器看的图片描述，建议写清楚门型、材质、场景。
// 5. layout 可选 hero、wide、tall、square、normal，用来标记图片类型。
// 6. span 控制图片宽度，当前是 12 列网格：3 小图，4 普通，5 中图，6 大图，7 主视觉。
// 7. 想调整页面顺序，直接调整数组里的图片顺序，不会随机排序。
export const inspirationImages = [
  {
    id: "inspiration-20260613-01",
    src: "/assets/images/inspiration/20260613_1_final.webp",
    title: "Entry Study 01",
    doorType: "Pivot Door",
    project: "Inspiration",
    hoverText: "Pivot Door",
    altText: "Pivot door inspiration for a modern luxury entrance facade",
    layout: "hero",
    span: 7
  },
  {
    id: "inspiration-20260613-02",
    src: "/assets/images/inspiration/20260613_2_final.webp",
    title: "Entry Study 02",
    doorType: "Armored Door",
    project: "Inspiration",
    hoverText: "Armored Door",
    altText: "Armored entrance door inspiration with a refined architectural facade",
    layout: "wide",
    span: 5
  },
  {
    id: "inspiration-arch-classic",
    src: "/assets/images/inspiration/Arch new classic door render.jpg",
    title: "Arch Neoclassical",
    doorType: "Classic Door",
    project: "Paris Townhouse",
    hoverText: "Classic Door",
    altText: "Classic arched cream entrance door on a Paris townhouse stone facade",
    layout: "square",
    span: 3
  },
  {
    id: "inspiration-20260613-03",
    src: "/assets/images/inspiration/20260613_3_final.webp",
    title: "Entry Study 03",
    doorType: "Walnut Entry",
    project: "Inspiration",
    hoverText: "Walnut Entry",
    altText: "Walnut entry door inspiration for a warm contemporary residence",
    layout: "normal",
    span: 4
  },
  {
    id: "inspiration-fine-art",
    src: "/assets/images/inspiration/Fine Art door render.jpg",
    title: "Ethereal Impression",
    doorType: "Art Door",
    project: "Gallery Villa",
    hoverText: "Art Door",
    altText: "Art entrance door with decorative surface design for a gallery villa",
    layout: "square",
    span: 3
  },
  {
    id: "inspiration-20260613-04",
    src: "/assets/images/inspiration/20260613_4_final.webp",
    title: "Entry Study 04",
    doorType: "Glass Door",
    project: "Inspiration",
    hoverText: "Glass Door",
    altText: "Glass entrance door inspiration for a clean modern exterior",
    layout: "wide",
    span: 5
  },
  {
    id: "inspiration-20260613-05",
    src: "/assets/images/inspiration/20260613_5_final.webp",
    title: "Entry Study 05",
    doorType: "Pivot Door",
    project: "Inspiration",
    hoverText: "Pivot Door",
    altText: "Modern pivot door inspiration for a high-end residential entrance",
    layout: "normal",
    span: 4
  },
  {
    id: "inspiration-bronze",
    src: "/assets/images/inspiration/Bronze Relic render.jpg",
    title: "Celestial Bronze",
    doorType: "Bronze Door",
    project: "Hotel Suite",
    hoverText: "Bronze Door",
    altText: "Bronze luxury entrance door with sculptural surface detailing",
    layout: "square",
    span: 3
  },
  {
    id: "inspiration-20260613-06",
    src: "/assets/images/inspiration/20260613_6_final.webp",
    title: "Entry Study 06",
    doorType: "Armored Door",
    project: "Inspiration",
    hoverText: "Armored Door",
    altText: "Armored door inspiration for a premium villa entrance",
    layout: "wide",
    span: 6
  },
  {
    id: "inspiration-walnut",
    src: "/assets/images/inspiration/Walnut Accent Elite render.jpg",
    title: "Walnut Accent Elite",
    doorType: "Walnut Entry",
    project: "Private Residence",
    hoverText: "Walnut Entry",
    altText: "Walnut accent entrance door for a private contemporary residence",
    layout: "square",
    span: 3
  },
  {
    id: "inspiration-20260613-07",
    src: "/assets/images/inspiration/20260613_7_final.webp",
    title: "Entry Study 07",
    doorType: "Fusion Door",
    project: "Inspiration",
    hoverText: "Fusion Door",
    altText: "Fusion material entrance door inspiration with modern facade details",
    layout: "hero",
    span: 6
  },
  {
    id: "inspiration-20260613-08",
    src: "/assets/images/inspiration/20260613_8_final.webp",
    title: "Entry Study 08",
    doorType: "Steel Door",
    project: "Inspiration",
    hoverText: "Steel Door",
    altText: "Steel entrance door inspiration for a modern architectural project",
    layout: "normal",
    span: 4
  },
  {
    id: "inspiration-20260613-09",
    src: "/assets/images/inspiration/20260613_9_final.webp",
    title: "Entry Study 09",
    doorType: "Modern Door",
    project: "Inspiration",
    hoverText: "Modern Door",
    altText: "Modern entrance door inspiration with clean luxury exterior styling",
    layout: "normal",
    span: 5
  },
  {
    id: "inspiration-20260613-10",
    src: "/assets/images/inspiration/20260613_10_final.webp",
    title: "Entry Study 10",
    doorType: "Villa Door",
    project: "Inspiration",
    hoverText: "Villa Door",
    altText: "Villa entrance door inspiration for a high-end residential facade",
    layout: "wide",
    span: 7
  }
,
  {
    id: "inspiration-mr34b99g-1",
    src: "/assets/images/inspiration/ultra-high-door-1-mr34b929.webp",
    title: "Ultra High Door",
    doorType: "Aluminum Profile Door",
    project: "Inspiration",
    hoverText: "Ultra High Door",
    altText: "Ultra-tall red aluminum entrance door with slim frame profile",
    layout: "normal",
    span: 6
  },
  {
    id: "inspiration-mr34lz1t-1",
    src: "/assets/images/inspiration/classic-door-1-mr34lyxp.webp",
    title: "Classic Door ",
    doorType: "Pair Door",
    project: "Inspiration",
    hoverText: "Glassed Door",
    altText: "Classic double entrance door with divided glass lites",
    layout: "square",
    span: 4
  }];

function designIdFor(name) {
  return String(name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function designSlugFor(item) {
  if (!item) return null;
  const candidates = [item.slug, item.id, designIdFor(item.name)].filter(Boolean);
  return candidates.find((candidate) => doorDesigns.some((design) => design.slug === candidate)) ?? null;
}

function productItem(name, img, shortDesc, description, altText) {
  const id = designIdFor(name);
  const design = doorDesigns.find((item) => item.slug === id);
  return {
    id,
    slug: doorDesigns.some((design) => design.slug === id) ? id : undefined,
    name,
    shortDesc: design?.shortDesc ?? shortDesc,
    img,
    altText: design?.altText ?? altText,
    params: design ? { ...design.params } : { material: "Confirm the selected construction", size: "Confirm by configuration" },
    description: design?.description ?? description
  };
}
