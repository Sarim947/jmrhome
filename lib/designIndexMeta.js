// Per-design metadata used only by the /door-designs index grid.
//
// Two things live here that the product data does not carry in a usable form:
// a normalised model label (the `name` field mixes "Jmr-2003" and "J-5843")
// and three search phrases per design, taken from that design's own specification
// rather than from a shared list.
//
// Kept out of lib/data.js so the source data stays exactly as the product side
// publishes it.

export const designIndexMeta = {
  "sp-01-aluminum-front-door-with-sidelights": {model:"SP-01",keywords:["All-aluminum front door","Glazed sidelights","Horizontal metal strips"]},
  "sp-02-black-aluminum-front-door-with-glass": {model:"SP-02",keywords:["All-aluminum front door","Square glass openings","Horizontal grooves"]},
"ht-03-thermal-break-aluminum-front-door-with-sidelight": {"model": "HT-03", "keywords": ["Thermal-break aluminum", "Fixed glass sidelight", "Gold-tone recessed pull"]},
"jt-6005-classic-two-panel-steel-front-door": {"model":"JT-6005","keywords":["Steel entry door","Classic Two-Panel Steel Front Door","stock-range model"]},
"jt-6006-steel-front-door-with-fluted-accent": {"model":"JT-6006","keywords":["Steel entry door","Steel Front Door with Fluted Accent","stock-range model"]},
"jt-6007-steel-front-door-with-arched-molding": {"model":"JT-6007","keywords":["Steel entry door","Steel Front Door with Arched Moulding","stock-range model"]},
"jt-6008-black-fluted-aluminum-front-door": {"model":"JT-6008","keywords":["Aluminum entrance door","Black Fluted Aluminum Front Door","stock-range model"]},
"mh-01-modern-double-steel-front-door": {"model":"MH-01","keywords":["Steel-core armored door","Contemporary textured","Equal double leaf (shown)"]},
"ht-01-thermal-break-aluminum-front-door-with-glass": {"model":"HT-01","keywords":["Aluminum entrance door","Classic glazed","Single leaf with four glass lites (shown)"]},
"ht-02-six-panel-thermal-break-aluminum-front-door": {"model":"HT-02","keywords":["Aluminum entrance door","Classic six-panel","Single leaf (shown)"]},
  "j-2211-fluted-steel-front-door-with-copper-accent": { model: "J-2211", keywords: ["steel entrance", "fine fluting", "copper-tone accent"] },
  "j-2245-steel-front-door-with-wood-look-panel": { model: "J-2245", keywords: ["steel entrance", "wood-look centre", "tall pull"] },
  "j-2218-grey-steel-front-door-with-gold-fluted-accent": { model: "J-2218", keywords: ["steel entrance", "gold-tone fluted accent", "grey finish"] },
  "jt-6001-fluted-steel-front-door": { model: "JT-6001", keywords: ["stock-range model", "steel entrance", "vertical flutes"] },
  "jt-6002-patterned-panel-steel-front-door": { model: "JT-6002", keywords: ["stock-range model", "steel entrance", "patterned panel"] },
  "jt-6003-wood-look-steel-front-door": { model: "JT-6003", keywords: ["stock-range model", "steel entrance", "wood-look finish"] },
  "jt-6004-steel-ventilation-front-door": { model: "JT-6004", keywords: ["stock-range model", "steel entrance", "slatted relief"] },
  "pz-05-modern-pivot-front-door": { model: "PZ-05", keywords: ["radial pattern", "single pivot leaf", "sculptural pull"] },
  "jt-27-steel-front-door-with-vertical-metallic-accent": { model: "JT-27", keywords: ["steel entrance", "vertical metallic accent", "recessed pull"] },
  "jmr-5801-geometric-double-steel-front-door": { model: "JMR-5801", keywords: ["geometric relief", "double leaf", "gold-tone pulls"] },
  "jmr-3701-modern-steel-front-door-with-recessed-pull": { model: "JMR-3701", keywords: ["horizontal accent", "dark texture", "recessed grip"] },
  "j-5843-thermal-break-aluminum-door-with-sidelight": {
    model: "J-5843",
    keywords: ["aluminium door with one sidelight", "fluted glass entry door", "wood grain aluminium entrance"]
  },
  "j-0555-anthracite-aluminum-front-door-with-sidelight": {
    model: "J-0555",
    keywords: ["anthracite aluminium front door", "champagne gold door pull", "aluminium front door with sidelight"]
  },
  "j-4244-arched-aluminum-front-door-with-glass": {
    model: "J-4244",
    keywords: ["arched aluminium front door with glass", "frosted glass front door", "water wave privacy glass door"]
  },
  "jt-02-wood-grain-aluminum-front-door-with-sidelight": {
    model: "JT-02",
    keywords: ["wood grain aluminium front door", "front door with one sidelight", "full height glazed sidelight"]
  },
  "j-2009-fluted-steel-front-door": {
    model: "J-2009",
    keywords: ["steel door with fluted aluminium panel", "flush pull steel front door", "vertical ribbed entrance door"]
  },
  "j-2002-wood-grain-steel-front-door": {
    model: "J-2002",
    keywords: ["heat transfer wood grain steel door", "timber look steel front door", "minimalist vertical door handle"]
  },
  "j-2006-fluted-steel-front-door": {
    model: "J-2006",
    keywords: ["fluted steel front door", "brushed gold pull handle door", "full surface vertical fluting"]
  },
  "j-2007-sandalwood-grain-steel-front-door": {
    model: "J-2007",
    keywords: ["sandalwood grain steel entrance door", "wood look steel front door", "slim vertical door pull"]
  },
  "j-2015-patterned-steel-front-door": {
    model: "J-2015",
    keywords: ["patterned steel entrance door", "horizontal rail front door", "pressed geometric steel door"]
  },
  "jmr-2003-steel-front-door-with-sculptural-pull": {
    model: "JMR-2003",
    keywords: ["sculpted handle steel entrance door", "satin metal front door", "raised architectural door pull"]
  },
  "jmr-2103-two-tone-steel-front-door": {
    model: "JMR-2103",
    keywords: ["two tone steel front door", "metal and wood grain entrance door", "steel door with wood look panel"]
  },
  "jmr-2110-steel-front-door-with-horizontal-pull": {
    model: "JMR-2110",
    keywords: ["steel front door with horizontal pull", "plain metal entrance door", "architectural bar handle door"]
  },
  "j-2008-textured-steel-front-door": {
    model: "J-2008",
    keywords: ["textured steel entrance door", "integrated architectural door pull", "steel front door with aluminium trim"]
  },
  "j-2215-flush-lock-steel-front-door": {
    model: "J-2215",
    keywords: ["flush lock steel entrance door", "steel front door with no visible lever", "textured architectural door face"]
  },
  "jmr-015-blue-grey-armored-steel-front-door": {
    model: "JMR-015",
    keywords: ["blue grey armored steel front door", "two panel steel entrance door", "matte blue gray door finish"]
  },
  "jmr-018-champagne-gold-steel-core-front-door": {
    model: "JMR-018",
    keywords: ["champagne gold steel core entrance door", "radial brushed door finish", "foam filled armored steel door"]
  },
  "jmr-3107-steel-front-door-with-house-number": {
    model: "JMR-3107",
    keywords: ["steel entrance door with house number", "full height steel front door", "integrated number plaque door"]
  },
  "j-2055-wood-grain-armored-steel-front-door": {
    model: "J-2055",
    keywords: ["wood grain armored steel door", "black pull steel entrance door", "timber look armored front door"]
  },
  "jmr-3610-fluted-armored-steel-front-door": {
    model: "JMR-3610",
    keywords: ["subtle fluted steel front door", "satin finish steel entrance door", "vertical fluting armored door"]
  },
  "jmr-3618-bronze-armored-steel-front-door": {
    model: "JMR-3618",
    keywords: ["bronze steel entrance door", "metallic bronze front door", "sculpted handle armored door"]
  },
  "jmr-3670-classic-panelled-steel-front-door": {
    model: "JMR-3670",
    keywords: ["black steel front door with ring knockers", "classic panelled steel entrance door", "single or double steel door"]
  },
  "jmr-3672-sage-green-classic-steel-front-door": {
    model: "JMR-3672",
    keywords: ["sage green steel entry door", "classic panelled green front door", "single or double panel entrance"]
  },
  "pivot-prime-5893-oversized-aluminum-pivot-front-door": {
    model: "Pivot Prime 5893",
    keywords: ["oversized aluminium pivot front door", "offset pivot entrance door", "horizontal panel pivot door"]
  },
  "j-5496-oxidized-look-aluminum-pivot-front-door": {
    model: "J-5496",
    keywords: ["oxidized look aluminium pivot door", "3d printed entrance door texture", "pivot entrance door with sidelight"]
  },
  "j-3662-steel-front-door": {
    model: "J-3662",
    keywords: ["cream steel front door", "neoclassical steel entrance door", "steel door with arched applique panel"]
  },
  "jmr-2662-unequal-double-steel-front-door": {
    model: "J-2662",
    keywords: ["unequal double steel entrance door", "arched recessed door panels", "charcoal main and secondary leaf door"]
  },
  "pz-01-wood-grain-aluminum-pivot-front-door": { model: "PZ-01", keywords: ["wood grain aluminum pivot front door", "chevron groove pivot door", "custom pivot entrance door"] },
  "pz-02-modern-black-aluminum-pivot-front-door": { model: "PZ-02", keywords: ["modern black pivot front door", "aluminum pivot entry door", "black pivot door with silver band"] },
  "pz-04-wood-grain-pivot-entry-door-with-sidelights": { model: "PZ-04", keywords: ["pivot entry door with sidelights", "wood grain pivot door", "pivot entrance door with glass"] },
  "pz-07-wood-grain-pivot-front-door-with-glass": { model: "PZ-07", keywords: ["pivot front door with glass", "light oak wood grain pivot door", "frosted glass pivot entrance door"] }
};

export function metaForDesign(slug) {
  return designIndexMeta[slug] ?? null;
}
