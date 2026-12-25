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
  { title: "Contemporary & Mid-Century Modern Front Doors", text: "Contemporary front doors and mid-century modern front door designs use flat panels, vertical grooves, slim glass lites and long pulls; minimalist and luxury front door finishes are specified per project." },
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


const designs = doorDesigns
  .filter((design) => design.collections.includes("modern-front-doors") || design.collections.includes("aluminum-entry-doors"))
  .map(({ name, img, altText, shortDesc, slug }) => ({ name, img, alt: altText, desc: shortDesc, slug }));

const faqs = [
  {
    question: "What is the difference between modern and contemporary front doors?",
    answer: "In practice the terms overlap: contemporary front doors, mid-century modern front doors and minimalist front doors all use flat panels, clean lines and slim glass. Choose by panel layout, material and finish rather than the label; each design here is built to project dimensions."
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
  faqPageSchema(faqs)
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

        {/* SECTION 2 — Configurations */}
        <SeriesEditorial series="modern-front-doors" part="anatomy" />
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

        <section className={shared.sectionBlock}>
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
