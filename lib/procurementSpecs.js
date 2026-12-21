// Procurement data for the product pages.
//
// Every value in this file was supplied by the factory. Nothing here is
// inferred from the marketing copy: if a figure was not confirmed, the row is
// left out rather than filled with a plausible number, because these tables are
// read by buyers and quoted back in RFQs.
//
// Two layers:
//   sharedSupplyTerms  — commercial terms, identical across every series
//   procurementSpecs   — per-series technical rows, because the nine series are
//                        built from different systems (pivot vs steel vs
//                        thermal-break aluminum vs rated assemblies) and a single
//                        generic table would be wrong for at least seven of them.

// MOQ by series/category (factory-confirmed 2026-12-21). Model pages pass
// their own value, computed by moqForDesign below.
export const moqBySeries = {
  "pivot-doors": "1 door",
  "pivot-project": "1 door",
  "steel-entry-doors": "5 doors for a single steel door; 1 door for double or sidelight custom configurations",
  "steel-project": "5 doors for a single steel door; 1 door for double or sidelight custom configurations",
  "essential-entrance-doors": "5 doors for a single steel door; 1 door for double or sidelight custom configurations",
  "elegant-steel-doors": "5 doors for a single steel door; 1 door for double or sidelight custom configurations",
  "steel-core-armored-doors": "3 doors for a single armored door; 1 door for double doors",
  "armored-project": "3 doors for a single armored door; 1 door for double doors",
  "aluminum-entry-doors": "1 door",
  "aluminum-project": "1 door",
  "modern-front-doors": "1 door",
  "modern-aluminum-front-doors": "1 door",
  "double-entry-doors": "1 door",
  "front-doors-with-glass": "1 door",
  "front-doors-with-sidelights": "1 door",
  "front-doors-with-glass-and-sidelights": "1 door",
  "doors-with-lites": "1 door",
  "arched-front-doors": "1 door for aluminum or thermal-break arched doors",
  "fire-rated-doors": "8 doors",
  "thermal-break-aluminum-doors": "1 door",
  "thermal-break-project": "1 door",
  "ventilation-doors": "5 doors",
  "ventilation-2130": "5 doors",
  "ventilation-jt-6004": "5 doors",
  "black-front-doors": "1 door"
};

export const moqSummary =
  "MOQ: 1 door for pivot, double, thermal-break, aluminum and glass/sidelight custom configurations; 5 doors for a single steel door; 3 doors for a single steel-core armored door; 8 doors for fire-rated doors; 5 doors for ventilation doors.";

/**
 * MOQ for one model page (factory-confirmed 2026-12-21): a single steel door
 * is 5 and a single armored door is 3; double and sidelight custom
 * configurations are 1 even in steel/armored; pivot, thermal-break and
 * aluminum are 1.
 */
export function moqForDesign(design) {
  const collections = design.collections ?? [];
  const material = String(design.params?.material ?? "").toLowerCase();
  const configuration = String(design.params?.configuration ?? "").toLowerCase();
  const isDoubleOnly = /double/.test(configuration) && !/single or double/.test(configuration);
  const hasSidelight = /sidelight|sidelite/.test(configuration);
  if (collections.includes("pivot-doors") || design.specSeries === "pivot-project") return "1 door";
  if (material.includes("thermal break") || design.specSeries === "thermal-break-project") return "1 door";
  const isArmored = collections.includes("steel-core-armored-doors") || design.specSeries === "armored-project" || material.includes("armored");
  if (isArmored) return isDoubleOnly ? "1 door" : "3 doors";
  const isSteel = material.includes("steel");
  if (isSteel) return isDoubleOnly || hasSidelight ? "1 door" : "5 doors";
  return "1 door";
}

export const sharedSupplyTerms = [
  ["Sample lead time", "25 days"],
  ["Production lead time", "30–45 days"],
  ["Container loading", "Approx. 300 doors per 40HQ (2050 × 950 mm single leaf)"],
  ["Factory inspection", "Third-party factory inspection welcome"],
  ["Trade terms", "FOB Shanghai / Ningbo; Yiwu warehouse handover; DDP available"],
  [
    "Warranty",
    "3 years on structure; 1 year on hardware and electronic lock components"
  ]
];

export const procurementSpecs = {
  "pivot-doors": {
    heading: "Pivot Door Specifications and Ordering",
    lead: "A pivot leaf carries its whole weight on two floor-and-head pivots, so the hardware has to be matched to the finished leaf rather than picked from a catalogue. These are the standard build figures we quote from; anything outside them is priced as a custom variant.",
    rows: [
      ["Leaf and frame", "95 mm leaf, 95 mm frame, 2.0 mm aluminum wall"],
      ["Sill", "20 mm drop sill as standard; custom sill profiles on request"],
      ["Leaf weight", "300–500 kg per leaf"],
      ["Pivot hardware", "MSTI Italian Shaft System, FritsJurgens M+ or MENDOCK PL-01 by Olang, selected to the final leaf size and weight"],
      ["Leaf facing", "Aluminum sheet, sintered stone or ballistic steel"],
      ["Glazing", "Tempered, Low-E, frosted, ice-pattern, laminated or insulated units"],
      ["Maximum overall frame size", "2440 × 3550 mm (single pivot configuration)"]
    ]
  },

  "steel-entry-doors": {
    heading: "Steel Entry Door Specifications and Ordering",
    lead: "Steel entry doors are quoted by sheet thickness, frame build and core, because those three numbers decide the weight, the security performance and the freight cost per door.",
    rows: [
      ["Door leaf", "1.0 mm galvanized steel sheet"],
      ["Frame", "2.0 mm galvanized steel"],
      [
        "Core",
        "Aluminum honeycomb or water-based polyurethane foam as standard; fire-rated MGO board for project orders"
      ],
      ["Configuration", "Single or double leaf, with or without glass"],
      ["Glazing", "Clear, Low-E, frosted or laminated"],
      ["Finish", "Wood-grain transfer, powder coat or custom finish"]
    ]
  },

  "aluminum-entry-doors": {
    heading: "Aluminum Entry Door Specifications and Ordering",
    lead: "Aluminum systems are specified by profile wall thickness and thermal barrier. Both are stated below so a specifier can check them against a project's thermal and structural requirements before requesting a quotation.",
    rows: [
      ["Profile wall", "2.5 mm aluminum"],
      ["Thermal break", "PA66 nylon thermal barrier"],
      ["Configuration", "Single leaf, double leaf or pivot entry"],
      ["Glazing", "Specified per project"]
    ]
  },

  "double-entry-doors": {
    heading: "Double Entry Door Specifications and Ordering",
    lead: "Double doors are limited by overall width first and by leaf split second — the split decides which leaf carries the lock and how the two leaves meet at the centre.",
    rows: [
      ["Overall frame size", "See the confirmed construction-family and leaf-configuration limits above; additional sidelights require a project drawing"],
      ["Leaf split", "Equal or unequal leaves to project requirement"],
      ["Operation", "Hinged, active and inactive leaf"],
      ["Material", "Aluminum or steel"],
      ["Glazing", "Optional in one or both leaves"]
    ]
  },

  "front-doors-with-glass": {
    heading: "Glass Entrance Door Specifications and Ordering",
    lead: "Glazing is quoted as a full make-up rather than a single glass name, since the cavity and pane build decide the thermal and acoustic result as much as the glass type does.",
    rows: [
      ["Standard glazing", "5 + 9A + 5 + 9A + 5 triple glazing, 33 mm total"],
      ["Glass types", "Clear, Low-E, frosted, ice-pattern, laminated or insulated units"],
      ["Layout", "Vertical lite, full-height panel, or door plus sidelight"],
      ["Operation", "Hinged or pivot"],
      ["Material", "Aluminum or steel"]
    ]
  },

  "front-doors-with-sidelights": {
    heading: "Entrance System Specifications and Ordering",
    lead: "A door with sidelights is measured as one assembly, not as a door plus two extras. The overall width and the U-value below both refer to the complete entrance set.",
    rows: [
      ["Sidelight glazing", "5 + 25A + 5 tempered insulated glass"],
      ["Sidelight width", "Up to 1800 mm per sidelight"],
      [
        "Sidelight height",
        "Matches the maximum door height of the series specified, so the head line stays level"
      ],
      ["U-value", "0.26 W/(m²·K)"],
      ["Overall frame size", "See the confirmed construction-family and leaf-configuration limits above; additional sidelights require a project drawing"],
      ["Configuration", "Single or double sidelight, with or without transom"],
      ["Material", "Aluminum or steel"]
    ]
  },

  "modern-front-doors": {
    heading: "Modern Entrance Door Specifications and Ordering",
    lead: "On a flush modern leaf the surface finish is the design, so the finish process is specified explicitly rather than left as a colour reference.",
    rows: [
      [
        "Surface finish",
        "3D-printed texture, fluorocarbon coating, powder coating or wood-grain transfer"
      ],
      ["Material", "Aluminum or steel"],
      ["Configuration", "Single leaf, double leaf or pivot"],
      ["Glazing", "Optional; clear, Low-E, frosted or laminated"]
    ]
  },

  "arched-front-doors": {
    heading: "Arched Door Specifications and Ordering",
    lead: "The arch is formed from a rolled tube rather than cut from a flat sheet, which is what allows a radius to follow the head of an existing opening instead of a fixed catalogue curve.",
    rows: [
      ["Arch construction", "Aluminum tube rolled to radius, then welded"],
      ["Arch profiles", "Semicircular, segmented, elliptical or bespoke radius"],
      [
        "Maximum overall height",
        "3.5 m including the arch. Taller or non-standard arches are reviewed individually — email info@jmrhabitat.com"
      ],
      ["Material", "Steel or aluminum, including thermal-break aluminum"],
      ["Glazing", "Arched or rectangular glazing per design"],
      [
        "Finish",
        "Powder coat, fluorocarbon coating, wood-grain transfer or hand-applied patina"
      ]
    ]
  },

  "fire-rated-doors": {
    heading: "Fire Rated Door Specifications and Ordering",
    lead: "A rated entrance is certified as a complete assembly — leaf, frame, seals, closer and glazing together. The rating below applies to the assembly we build, not to a leaf bought on its own.",
    rows: [
      ["Certified rating", "UL 10C, 120 minutes (steel assembly)"],
      ["Certified build", "Steel, 1.6 mm frame, 1.0 mm leaf"],
      ["Core", "Fire-rated MGO board"],
      ["Other materials / standards", "Discussed per project; required test and certification can be arranged"],
      ["Configuration", "Single or double leaf"],
      [
        "Rated assembly",
        "Leaf, frame, intumescent seals, self-closing hardware and glazing supplied as one tested set"
      ]
    ]
  }
};

// The four multi-design collection pages mix systems, so each one borrows the
// specification of the leaf system that dominates its product mix.
export const collectionSpecMap = {
  "essential-entrance-doors": "steel-entry-doors",
  "elegant-steel-doors": "steel-entry-doors",
  "doors-with-lites": "front-doors-with-glass",
  "steel-core-armored-doors": "steel-entry-doors"
};

export const specificationNote =
  "Figures above are our standard build. Where a project falls outside them, we quote a custom variant against your drawings rather than build to the nearest catalogue size.";

/**
 * A door design can belong to several collections, and a few of them list a
 * design-family slug alongside the real ones. Walk the list and return the first
 * value that resolves to a specification, so the block never disappears because
 * of ordering in the data file.
 */
export function resolveSpecSeries(candidates = []) {
  for (const candidate of candidates) {
    if (procurementSpecs[candidate]) return candidate;
    if (collectionSpecMap[candidate]) return collectionSpecMap[candidate];
  }
  return null;
}

// Project-specific construction is confirmed on the drawing; do not borrow steel-series thicknesses.
procurementSpecs["armored-project"] = {
  heading: "Steel-Core Armored Door Specifications and Ordering",
  lead: "Choose the pictured design, then confirm the opening dimensions, construction and hardware on your project drawing.",
  rows: [
    ["Material", "Steel-core armored door"],
    ["Leaf and frame thickness", "Confirmed on the project drawing"],
    ["Finish", "Colour and texture confirmed against the selected sample"],
    ["Hardware", "Pull and locking configuration confirmed before production"]
  ]
};

procurementSpecs["pivot-project"] = {
  "heading": "Pivot Entrance Specifications and Ordering",
  "lead": "Confirm the selected design, opening dimensions and hardware on the project drawing before production.",
  "rows": [
    [
      "Material",
      "Pivot entrance system; final profile to project specification"
    ],
    [
      "Leaf and frame thickness",
      "Confirmed on the approved project drawing"
    ],
    [
      "Finish",
      "Confirmed against the selected sample"
    ],
    [
      "Hardware",
      "Selected for the final leaf arrangement and project requirements"
    ]
  ]
};

procurementSpecs["steel-project"] = {
  "heading": "Steel Entrance Specifications and Ordering",
  "lead": "Confirm the selected design, opening dimensions and hardware on the project drawing before production.",
  "rows": [
    [
      "Material",
      "Steel entry door"
    ],
    [
      "Leaf and frame thickness",
      "Confirmed on the approved project drawing"
    ],
    [
      "Finish",
      "Confirmed against the selected sample"
    ],
    [
      "Hardware",
      "Selected for the final leaf arrangement and project requirements"
    ]
  ]
};

procurementSpecs["aluminum-project"] = {
  "heading": "Aluminum Entrance Specifications and Ordering",
  "lead": "Confirm the pictured design, dimensions and project construction before production.",
  "rows": [
    [
      "Material",
      "Aluminum entrance door"
    ],
    [
      "Profile and thermal-break construction",
      "Confirmed on the approved project drawing"
    ],
    [
      "Leaf and frame thickness",
      "Confirmed on the approved project drawing"
    ],
    [
      "Finish",
      "Confirmed against the selected sample"
    ],
    [
      "Hardware and glazing",
      "Selected for the final configuration and project requirements"
    ]
  ]
};

procurementSpecs["thermal-break-project"] = {
  "heading": "Thermal Break Aluminum Door Specifications and Ordering",
  "lead": "Thermal break aluminum entrance doors for cold regions and heated homes. The insulating strip is built into the profile; confirm the pictured design, dimensions, glass build-up and project construction before production.",
  "rows": [
    [
      "Material",
      "Thermal break aluminum entrance door"
    ],
    [
      "Profile construction",
      "Aluminum profile with a PA66 polyamide thermal break strip separating the inner and outer aluminum"
    ],
    [
      "Profile wall",
      "2.5 mm aluminum (standard aluminum system; final profile confirmed on the approved project drawing)"
    ],
    [
      "Leaf core",
      "Insulated core filling confirmed on the approved project drawing"
    ],
    [
      "Leaf and frame thickness",
      "Confirmed on the approved project drawing"
    ],
    [
      "Glazing",
      "Glass build-up and thickness specified for the project (glazed designs and sidelights)"
    ],
    [
      "Sealing and threshold",
      "Confirmed on the approved project drawing"
    ],
    [
      "Finish",
      "Confirmed against the selected sample"
    ],
    [
      "Hardware",
      "Selected for the final configuration and project requirements"
    ],
    [
      "Thermal performance",
      "No generic U-value is published; the whole-door value depends on configuration, glass build-up and size and is confirmed for the project specification"
    ]
  ]
};


// Ventilation detail pages (2130 / JT-6004): truthful model rows only.
// Leaf construction figures are confirmed on the project drawing; do not
// borrow steel/aluminum series thicknesses for these models.
procurementSpecs["ventilation-2130"] = {
  heading: "2130 Ventilation Door Specifications and Ordering",
  lead: "The 2130 is a steel door leaf with aluminum carved ventilation panels and screen mesh, specified by its panel pattern and finish. Confirm the opening dimensions, panel pattern and hardware on the project drawing before production.",
  rows: [
    ["Material", "Steel door leaf with aluminum carved ventilation panels"],
    ["Ventilation panel", "Geometric aluminum carved panels, openable for airflow"],
    ["Screen mesh", "Removable and washable; only the mesh is removed for cleaning"],
    ["Panel pattern", "Fine carved aluminum, customizable to your drawing"],
    ["Finish", "Dark powder-coated finish as shown; other project colours by specification"],
    ["Configuration", "Custom-made to measured project dimensions"],
    ["Hardware", "Pull handle, smart lock and hinge options confirmed on the project drawing"]
  ]
};

procurementSpecs["ventilation-jt-6004"] = {
  heading: "JT-6004 Steel Ventilation Door Specifications and Ordering",
  lead: "The JT-6004 is a steel entrance door with the ventilation grille built into the leaf. Confirm the opening dimensions, finish and hardware on the project drawing before production.",
  rows: [
    ["Material", "Steel entrance door leaf"],
    ["Ventilation grille", "Vertical grille band built into the leaf, with an openable ventilation panel"],
    ["Screen mesh", "Removable and washable; only the mesh is removed for cleaning"],
    ["Finish", "Dark wood-grain finish as shown; other project colours by specification"],
    ["Configuration", "Custom-made to measured project dimensions"],
    ["Hardware", "Smart lock, pull handle and hinge options confirmed on the project drawing"]
  ]
};


// Ventilation category page: the two models share the openable-panel /
// removable-mesh construction; leaf material differs per model.
procurementSpecs["ventilation-doors"] = {
  heading: "Ventilation Door Specifications and Ordering",
  lead: "Both ventilation designs keep the entrance closed and locked while air passes through the screened panel. The 2130 is a steel leaf with aluminum carved ventilation panels; the JT-6004 is a steel leaf with a vertical ventilation grille band.",
  rows: [
    ["Models", "2130 (steel leaf, aluminum carved panels) and JT-6004 (steel leaf, ventilation grille)"],
    ["Ventilation panel", "Openable panel for airflow in both designs"],
    ["Screen mesh", "Removable and washable; only the mesh is removed for cleaning"],
    ["Panel pattern", "Fine carved aluminum patterns customizable to your drawing (2130)"],
    ["Configuration", "Custom-made to measured project dimensions"],
    ["Hardware", "Pull handle, smart lock and hinge options confirmed on the project drawing"]
  ]
};

// Black front doors: a colour collection across systems, so the rows state
// what is common to the black designs rather than one series build.
procurementSpecs["black-front-doors"] = {
  heading: "Black Front Door Specifications and Ordering",
  lead: "Black is a powder-coated colour-card finish across our steel, aluminum, thermal-break and pivot systems, so a black design is specified by its construction family first and its colour second.",
  rows: [
    ["Finish", "Matte black powder coat from the colour card; no added lead time"],
    ["Material systems", "Steel, aluminum, thermal-break aluminum and pivot systems"],
    ["Configuration", "Single, double, pivot, or with glass and sidelights, per design"],
    ["Glazing", "Black-framed glass and sidelight configurations can be made; glass build-up confirmed on the project drawing"],
    ["Hardware", "Pull and locking configuration confirmed before production"]
  ]
};
