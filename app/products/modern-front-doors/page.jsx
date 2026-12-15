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
import { breadcrumbSchema, collectionServiceSchema, faqPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Modern Entry Doors & Contemporary Front Doors",
  description:
    "Custom modern entry doors with clean panels, glass or wood-look finishes. Compare contemporary front doors in aluminum and steel, made to project dimensions.",
  keywords: ["modern entry doors", "contemporary front doors", "modern front doors", "custom modern front doors", "minimalist entrance door"],
  path: "/products/modern-front-doors"
});

const configurations = [
  { title: "Choosing a Modern Front Door", text: "Compare modern entrance doors by panel layout, material, glazing and handle design, with each entrance built around project dimensions." },
  { title: "Modern Front Doors with Glass", text: "Integrated glass configurations for natural light and contemporary entrances.", href: "/products/front-doors-with-glass-and-sidelights" },
  { title: "Modern Double Front Doors", text: "Double-door configurations for wider modern entrance openings.", href: "/products/double-entry-doors" }
];

const customizations = [
  { label: "Size", text: "Custom-built to your opening dimensions." },
  { label: "Door System", text: "Pivot or hinged configurations." },
  { label: "Material", text: "Aluminum or steel systems." },
  { label: "Glass", text: "Clear, Low-E, frosted or laminated options." },
  { label: "Finish", text: "Wood-look, powder-coated and custom colors." },
  { label: "Configuration", text: "Single, double, glass and sidelight layouts." }
];

const catalogImages = {
  "jt-27-steel-front-door-with-vertical-metallic-accent": { img: "/assets/images/products/jt-27/card-01-jt-27-studio.webp", alt: "JT-27 dark textured entrance door with a vertical metallic accent and recessed pull detail" },
  "jmr-5801-geometric-double-steel-front-door": {
    "img": "/assets/images/products/jmr-5801/card-01-jmr-5801-studio.webp",
    "alt": "JMR-5801 geometric relief entrance door with paired gold-tone pulls"
  },
  "jmr-3701-modern-steel-front-door-with-recessed-pull": {
    "img": "/assets/images/products/jmr-3701/card-01-jmr-3701-studio.webp",
    "alt": "JMR-3701 dark textured entrance door with a horizontal gold-tone accent"
  },
  "pz-05-modern-pivot-front-door": {
    "img": "/assets/images/products/pz-05/card-01-pz-05-studio.webp",
    "alt": "PZ-05 radial panel entrance door with a sculptural pull"
  }
};

const designs = doorDesigns
  .filter((design) => design.collections.includes("modern-front-doors"))
  .map(({ name, img, altText, shortDesc, slug }) => ({ name, img: catalogImages[slug]?.img ?? img, alt: catalogImages[slug]?.alt ?? altText, desc: shortDesc, slug }));

const faqs = [
  {
    question: "Can modern front doors be custom sized?",
    answer: "Yes. Each modern entrance door is built to your opening dimensions."
  },
  {
    question: "What materials are available for modern entry doors?",
    answer: "Modern entry doors are available in aluminum and steel systems, with wood-look, powder-coated and custom finishes."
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
  }
];

const structuredData = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Modern Front Doors", path: "/products/modern-front-doors" }
  ]),
  collectionServiceSchema({
    name: "Modern Front Doors",
    description:
      "Custom modern front doors built to project dimensions, with clean architectural lines, custom finishes and aluminum or steel entrance systems.",
    path: "/products/modern-front-doors"
  }),
  faqPageSchema(faqs)
];

export default function ModernFrontDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={structuredData} />
      <main>
        {/* SECTION 1 — Hero */}
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Modern Entry Doors</h1>
                <p className={shared.lead}>
                  Custom modern front doors built to project dimensions, with clean architectural lines, custom
                  finishes and aluminum or steel entrance systems.
                </p>
                <p className={styles.heroAux}>Custom sizes · Aluminum and steel systems · Glass options · Custom finishes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                    Send Your Dimensions
                  </Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img
                  width={1251} height={939} src="/assets/images/products/armored/jmr3610.jpg"
                  alt="JMR-3610 modern entrance door" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — Configurations */}
        <SeriesEditorial series="modern-front-doors" part="anatomy" />
        <section className={styles.sectionTight}>
          <div className="container">
            <span className={shared.eyebrow}>Configurations</span>
            <h2 className={shared.heading}>Modern Front Door Designs</h2>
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

        {/* SECTION 3 — Customization */}
        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Built to Your Project</span>
            <h2 className={shared.heading}>Custom Modern Entry Doors</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              Send us your opening dimensions, drawings or reference images. We manufacture modern entrance doors
              around the dimensions, materials and design requirements of your project.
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
              Specifying smart hardware? Read{" "}
              <Link href="/blog/smart-entry-door-future" className={shared.inlineLink}>
                the future of smart entry doors
              </Link>
              .
            </p>
          </div>
        </section>

        {/* SECTION 4 — Designs */}
        <EntranceDoorGuide topic="modern-front-doors" />

        <ProcurementSpec series="modern-front-doors" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Designs</span>
            <h2 className={shared.heading}>Modern Entrance Door Designs</h2>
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
        <SeriesEditorial series="modern-front-doors" part="specify" muted />
        <SeriesEditorial series="modern-front-doors" part="install" />
        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Modern Front Doors FAQ</h2>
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
            <h2 className={shared.heading}>Have a Modern Entrance Door Project?</h2>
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
