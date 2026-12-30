import DoorBuyingSteps from "@/components/DoorBuyingSteps";
import EntranceDoorGuide from "@/components/EntranceDoorGuide";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import ProcurementSpec from "@/components/ProcurementSpec";
import SeriesEditorial from "@/components/SeriesEditorial";
import { createPageMetadata } from "@/lib/metadata";
import { doorDesigns } from "@/lib/data";
import shared from "../products.module.css";
import styles from "./page.module.css";
import { sizeAttrs } from "@/lib/imageSizes";
import JsonLd from "@/components/JsonLd";
import YouTubeVideoSection from "@/components/YouTubeVideoSection";
import { breadcrumbSchema, collectionServiceSchema, faqPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Modern Front Doors & Aluminum Entry Doors",
  description:
    "Custom modern front doors and modern entry doors in aluminum and steel-core armored systems. Compare aluminum entry doors, contemporary front doors and armored front door options, made to project dimensions.",
  keywords: ["modern front door", "modern front doors", "contemporary front door", "contemporary front doors", "mid century modern front door", "luxury front doors", "minimalist front door", "modern entrance doors", "modern front door", "modern entry doors", "modern entry door", "aluminum entry doors", "aluminum front door", "aluminum front doors", "modern aluminum front doors", "contemporary front doors", "custom modern front doors", "modern front doors with glass", "modern double front doors", "armored front door", "armored door", "steel core armored doors", "modern armored door", "aluminium front doors", "wood look aluminum doors"],
  path: "/products/modern-aluminum-front-doors"
});

const configurations = [
  { title: "Choosing a Modern Front Door", text: "Compare modern entrance doors by panel layout, material, glazing and handle design, with each entrance built around project dimensions." },
  { title: "Modern Aluminum Front Doors", text: "Clean aluminum entrance systems for modern residential and architectural projects, including wood-look and fluted finishes." },
  { title: "Modern Front Doors with Glass", text: "Integrated glass configurations and sidelights for natural light and contemporary entrances.", href: "/products/front-doors-with-glass-and-sidelights" },
  { title: "Modern Double Front Doors", text: "Double-door configurations for wider modern entrance openings.", href: "/products/double-entry-doors" },
  { title: "Custom Aluminum Entry Doors", text: "Project-specific aluminum entry doors built around size, finish and configuration requirements, including large single and double layouts." },
  { title: "Armored Front Doors", text: "Modern designs built as steel-core armored doors when security construction matters more than aluminum weight. See the armored collection for panelled and fluted designs.", href: "/products/steel-core-armored-doors" },
  { title: "Contemporary Front Doors", text: "Contemporary designs combine clean panels, slim glazing and restrained hardware, with finishes specified for each project." },
  { title: "Black Modern Front Doors", text: "Matte black modern front doors in aluminum and steel, including the PZ-02 black pivot leaf and black fluted JT-6008.", href: "/products/black-front-doors" }
];

const customizations = [
  { label: "Size", text: "Custom-built to your opening dimensions." },
  { label: "Door System", text: "Pivot or hinged configurations." },
  { label: "Material", text: "Aluminum, steel or steel-core armored systems. Aluminum models are not armored; the armored option uses a steel core." },
  { label: "Security", text: "Multi-point locking as standard; steel-core armored construction and anti-drill cylinders on armored designs." },
  { label: "Glass", text: "Clear, Low-E, frosted or laminated options." },
  { label: "Finish", text: "Wood-look, powder-coated and custom colors." },
  { label: "Configuration", text: "Single, double, glass and sidelight layouts." }
];


// Grey-background studio card images for this category page only;
// detail-page hero images and door-designs cutouts stay unchanged.
const greyCardImages = {
  "j-0555-anthracite-aluminum-front-door-with-sidelight": {
    img: "/assets/images/products/modern-aluminum/j-0555-modern-aluminum-card-grey.webp",
    alt: "J-0555 modern aluminum front door with anthracite finish and glazed sidelight"
  },
  "j-4244-arched-aluminum-front-door-with-glass": {
    img: "/assets/images/products/modern-aluminum/j-4244-modern-aluminum-card-grey.webp",
    alt: "J-4244 arched modern aluminum front door with patterned glass"
  },
  "jt-6008-black-fluted-aluminum-front-door": {
    img: "/assets/images/products/modern-aluminum/jt-6008-modern-aluminum-card-grey.webp",
    alt: "JT-6008 black fluted modern aluminum front door"
  },
  "sp-01-aluminum-front-door-with-sidelights": {
    img: "/assets/images/products/modern-aluminum/sp-01-modern-aluminum-card-grey.webp",
    alt: "SP-01 modern aluminum front door with glazed sidelights"
  },
  "sp-02-black-aluminum-front-door-with-glass": {
    img: "/assets/images/products/modern-aluminum/sp-02-modern-aluminum-card-grey.webp",
    alt: "SP-02 black modern aluminum front door with glass"
  }
};

const designs = doorDesigns
  .filter((design) => design.collections.includes("modern-front-doors") || design.collections.includes("aluminum-entry-doors"))
  .map(({ name, img, altText, shortDesc, slug }) => ({
    name,
    img: greyCardImages[slug]?.img ?? img,
    alt: greyCardImages[slug]?.alt ?? altText,
    desc: shortDesc,
    slug
  }));

const midCenturyFaqs = [
  {
    "question": "What makes a front door mid-century modern?",
    "answer": "A mid-century modern front door typically uses a flat or simply detailed panel, geometric glass or horizontal lines, and restrained hardware. Warm wood-look finishes and dark frames can complement the low, broad proportions of a ranch house."
  },
  {
    "question": "Can a mid century modern front door have sidelights?",
    "answer": "Yes. A fixed sidelight can add daylight beside the door. Show the sidelight width, glass type and total assembly dimensions on the project drawing; the layout depends on the selected door system and opening."
  },
  {
    "question": "Is a wood-look mid century front door made of solid wood?",
    "answer": "Not necessarily. JMR can use a wood-look finish on an aluminum or steel door. The finish creates the appearance of wood; the underlying door is the specified metal construction."
  }
];

const faqs = [
  {
    question: "What is the difference between modern and contemporary front doors?",
    answer: "In practice the terms overlap: contemporary and minimalist front doors all use flat panels, clean lines and slim glass. Choose by panel layout, material and finish rather than the label; each design here is built to project dimensions."
  },
  {
    question: "Can modern front doors be custom sized?",
    answer: "Yes. Each modern entrance door is built to your opening dimensions."
  },
  {
    question: "What materials are available for modern entry doors?",
    answer: "Modern entry doors are available in aluminum and steel systems, including steel-core armored construction, with wood-look, powder-coated and custom finishes."
  },
  {
    question: "Can modern front doors include glass?",
    answer: "Yes. Glass configurations can be integrated into modern front doors for natural light and a contemporary look."
  },
  {
    question: "Can you make modern double front doors?",
    answer: "Yes. Modern double front doors are available for wider entrance openings."
  },
  {
    question: "Can modern entrance doors include sidelights?",
    answer: "Yes. Sidelights can be combined with a modern entrance door in single or double layouts."
  },
  {
    question: "Are all aluminum entry doors thermally broken?",
    answer: "No. Aluminum describes the material, not a verified thermal-break specification. HT-01, HT-02 and HT-03 are built as thermal break aluminum doors; for other models, confirm the frame and leaf system and provide any project performance requirements before quotation."
  },
  {
    question: "What measurements are needed for a custom aluminum door quote?",
    answer: "Send structural opening width and height, wall depth and finished floor level, marked in millimetres or inches. Include the project country, reference model, opening direction and any glass, sidelight or transom layout. Final frame dimensions and installation allowances are agreed on the drawing."
  },
  {
    question: "What finishes are available for aluminum entry doors?",
    answer: "Aluminum entry doors are available with wood-look, powder-coated and custom finishes."
  },
  {
    question: "Can aluminum entry doors have a wood-look finish?",
    answer: "Yes. Aluminum entry doors can be produced with a wood-look finish."
  },
  {
    question: "Can aluminum entry doors be made for large openings?",
    answer: "Yes. Aluminum entry doors can be configured for wider openings, including double-door layouts."
  },
  {
    question: "What is an armored front door?",
    answer: "An armored front door is an entrance door built around a reinforced steel core with multi-point locking, rather than a standard hollow leaf. At JMR Habitat the armored option is a steel-core system; it is specified by leaf and frame construction on the project drawing, not by a marketing label."
  },
  {
    question: "Is an aluminum front door the same as an armored door?",
    answer: "No. Aluminum front doors use aluminum profile systems chosen for weight, large sizes and corrosion resistance. Armored doors use steel-core construction chosen for security. The same modern design language can be built either way, but the material system must be confirmed before quotation."
  },
  {
    question: "Can a modern front door be built as an armored door?",
    answer: "Yes. Modern designs in the steel-core armored collection use fluted, panelled or wood-grain faces with the same custom sizing process; the designs shown on this page are aluminum, and armored models are grouped in their own collection."
  }
];

const structuredData = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Modern Aluminum Front Doors", path: "/products/modern-aluminum-front-doors" }
  ]),
  collectionServiceSchema({
    name: "Modern Aluminum Front Doors",
    description:
      "Custom modern front doors and aluminum entry doors built to project dimensions, with clean architectural lines, custom finishes and aluminum, steel or steel-core armored entrance systems.",
    path: "/products/modern-aluminum-front-doors"
  }),
  faqPageSchema([...faqs, ...midCenturyFaqs])
];

export default function ModernAluminumFrontDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={structuredData} />
      <main>
        {/* SECTION 1 — Hero */}
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Modern Front Doors &amp; Aluminum Entry Doors</h1>
                <p className={shared.lead}>
                  Custom modern front doors and modern entry doors built to project dimensions. Choose aluminum
                  entry door systems for large, light leaves, or steel-core armored construction for security,
                  with clean architectural lines and custom finishes.
                </p>
                <p className={styles.heroAux}>Custom sizes · Aluminum entry doors · Steel-core armored option · Glass options</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                    Send Your Dimensions
                  </Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img
                  width={1251} height={939} src="/assets/images/products/armored/jmr3610.jpg"
                  alt="JMR-3610 modern armored front door with fluted steel-core panel" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>
        <div className="container"><DoorBuyingSteps /><nav className="breadcrumb" aria-label="On this page"><a href="#door-designs">Designs</a><span>·</span><a href="#door-construction">Construction & specifications</a><span>·</span><a href="/inquiry">Sizes & drawings</a></nav></div>
        <section id="door-designs" style={{scrollMarginTop:100}} className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Designs</span>
            <h2 className={shared.heading}>Modern Aluminum Front Door Designs</h2>
            <div className={styles.designGrid}>
              {designs.map((item) => (
                <Link key={item.name} href={`/door-designs/${item.slug}`} className={styles.designCard}>
                    <img className={styles.designImage} {...sizeAttrs(item.img)} src={item.img} alt={item.alt} loading="lazy" />
                    <h3 className={styles.designName}>{item.name}</h3>
                    <p className={styles.designDesc}>{item.desc}</p>
                  </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="mid-century-modern-front-doors" className={shared.sectionBlock} style={{scrollMarginTop:100}}>
          <div className="container">
            <span className={shared.eyebrow}>Style guide</span>
            <h2 className={shared.heading}>Mid-Century Modern Front Doors</h2>
            <p className={shared.helper} style={{maxWidth:"54rem",marginTop:"1rem"}}>A mid century front door pairs a flat panel with horizontal lines or geometric glass, often combining a warm wood-look finish with a black frame. It suits ranch and mid-century modern homes. JMR makes custom aluminum and steel doors in this style, with wood-look finishes rather than solid wood.</p>
            <p className={shared.helper} style={{maxWidth:"54rem",marginTop:"1rem"}}>The strongest mid-century designs start with simple geometry. Mid century modern entry doors can combine a smooth leaf, horizontal accents and a restrained frame without elaborate ornament. A wood-look surface can add warmth to a low, wide ranch-house facade, while black framing gives the opening a defined edge. Send a reference photo or drawing to show the panel layout and proportions you want.</p>
            <p className={shared.helper} style={{maxWidth:"54rem",marginTop:"1rem"}}>Mid century modern front doors with glass bring daylight into the entry while preserving clean lines. Rectangular lites or a geometric glass arrangement can be incorporated into a door design; a fixed sidelight can bring additional light beside the leaf. Decide where privacy matters, then specify clear or privacy glass and show every glazed area on the drawing. Include sidelights in the overall entrance dimensions when planning the opening.</p>
            <p className={shared.helper} style={{maxWidth:"54rem",marginTop:"1rem"}}>Mid century front door colors and hardware should support the facade, not compete with it. A warm wood-look panel with a black frame is one option; a single-color panel with contrasting hardware creates a more restrained appearance. Choose the handle shape, lock position and finish alongside the panel layout. For a project order, provide finish references and identify whether the interior and exterior faces should match.</p>
            <p className={shared.helper} style={{maxWidth:"54rem",marginTop:"1rem"}}>Aluminum and steel can both carry a mid-century modern design, but they are different door systems. Aluminum does not rust like steel and can be specified with a wood-look finish. Steel offers a different construction and weight; its protective finish and maintenance matter when the entrance is exposed to weather. Compare the complete leaf, frame, glass, hardware and finish rather than the face material alone.</p>
            <p className={shared.helper} style={{maxWidth:"54rem",marginTop:"1rem"}}>A wood-look finish is a surface appearance, not solid wood. The selected aluminum or steel door provides the underlying construction; the finish creates the wood-grain effect. Mid century modern double front doors can extend the same design language across a wider entrance. Review the finish reference and complete project drawing before approving production, especially when matching multiple doors across a development.</p>
            <figure style={{border:"1px dashed #bbc7bd",borderRadius:12,padding:"2rem",margin:"2rem 0",color:"#758176"}}><figcaption>JMR project photograph · matching design and finish to be selected</figcaption></figure>
            <div className={styles.faqList}>{midCenturyFaqs.map(item => <div className={styles.faqItem} key={item.question}><h3 className={styles.faqQuestion}>{item.question}</h3><p className={styles.faqAnswer}>{item.answer}</p></div>)}</div>
            <p className={shared.helper} style={{marginTop:"1.5rem"}}>Send your reference photo or drawing for a project quotation, and read the <Link href="/blog/custom-front-doors" className={shared.inlineLink}>custom front door ordering guide</Link> for the information to prepare.</p>
          </div>
        </section>

        {/* SECTION 2 — Configurations */}
        <div id="door-construction" style={{scrollMarginTop:100}} /><SeriesEditorial series="modern-front-doors" part="anatomy" />
        <SeriesEditorial series="aluminum-entry-doors" part="anatomy" />
        <section className={styles.sectionTight}>
          <div className="container">
            <span className={shared.eyebrow}>Configurations</span>
            <h2 className={shared.heading}>Modern Front Door and Aluminum Entry Door Configurations</h2>
            <div className={styles.trioGrid}>
              {configurations.map((item) => (
                <div className={styles.trioItem} key={item.title}>
                  <h3>{item.href ? <Link href={item.href} className={shared.inlineLink}>{item.title}</Link> : item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <YouTubeVideoSection slug="aluminum-entry-doors" />

        {/* SECTION 3 — Customization */}
        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Built to Your Project</span>
            <h2 className={shared.heading}>Custom Modern Entry Doors and Aluminum Front Doors</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              Send us your opening dimensions, drawings or reference images. We manufacture modern entrance doors
              and aluminum front doors around the dimensions, materials and design requirements of your project.
              For cold regions, compare our thermal break aluminum doors; for security-led projects, the same
              modern designs can be specified as steel-core armored doors.
            </p>
            <ul className={styles.compactFeatureList}>
              {customizations.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <p className={shared.helper}>
              For cold regions and heated homes, see our{" "}
              <Link href="/products/thermal-break-aluminum-doors" className={shared.inlineLink}>
                thermal break aluminum entrance doors
              </Link>
              . Comparing finishes? Read{" "}
              <Link href="/blog/wood-look-aluminum-entry-doors" className={shared.inlineLink}>
                wood-look aluminium versus solid wood
              </Link>
              . Specifying smart hardware? Read{" "}
              <Link href="/blog/smart-entry-door-future" className={shared.inlineLink}>
                the future of smart entry doors
              </Link>
              .
            </p>
          </div>
        </section>

        {/* SECTION 3B — Armored option */}
        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Security Construction</span>
            <h2 className={shared.heading}>Armored Front Doors in Modern Designs</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              An armored door is defined by its construction, not its face design. JMR Habitat armored front
              doors use a steel core with multi-point locking and anti-drill cylinders, finished in the same
              modern fluted, panelled and wood-grain designs in the armored collection. Aluminum entry doors are a different
              system, chosen for lighter large leaves and corrosion resistance; they are not armored doors.
              Compare the full{" "}
              <Link href="/products/steel-core-armored-doors" className={shared.inlineLink}>
                steel-core armored door collection
              </Link>{" "}
              or our{" "}
              <Link href="/products/steel-entry-doors" className={shared.inlineLink}>
                steel entry doors
              </Link>{" "}
              before specifying.
            </p>
          </div>
        </section>

        {/* SECTION 4 — Designs */}
        <EntranceDoorGuide topic="modern-front-doors" />
        <EntranceDoorGuide topic="aluminum-entry-doors" />

        <ProcurementSpec series="modern-front-doors" />



        {/* SECTION 5 — FAQ */}
        <SeriesEditorial series="aluminum-entry-doors" part="specify" muted />
        <SeriesEditorial series="modern-front-doors" part="specify" muted />
        <SeriesEditorial series="modern-front-doors" part="install" />
        <SeriesEditorial series="aluminum-entry-doors" part="install" />
        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Modern Front Doors, Aluminum Entry Doors and Armored Doors FAQ</h2>
            <div className={styles.faqList}>
              {faqs.map((item) => (
                <div className={styles.faqItem} key={item.question}>
                  <h3 className={styles.faqQuestion}>{item.question}</h3>
                  <p className={styles.faqAnswer}>{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 — CTA */}
        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Start Your Project</span>
            <h2 className={shared.heading}>Have a Modern, Aluminum or Armored Entrance Door Project?</h2>
            <p className={shared.lead}>
              Send us your dimensions, drawing or reference image. We&apos;ll review your requirements and recommend a
              suitable entrance door configuration.
            </p>
            <div className={shared.ctaActions}>
              <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                Send Your Project
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
