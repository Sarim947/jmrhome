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
  title: "Aluminum Entry Doors in Custom Sizes",
  description:
    "Custom aluminum entry doors with glass, wood-look finishes and project-specific dimensions. Explore aluminium front doors and available frame configurations.",
  keywords: ["aluminum entry doors", "aluminium front doors", "aluminium entry doors", "aluminium entrance doors", "custom aluminium doors", "wood look aluminum doors"],
  path: "/products/aluminum-entry-doors"
});

const configurations = [
  { title: "Modern Aluminum Front Doors", text: "Clean aluminum entrance systems for modern residential and architectural projects." },
  { title: "Aluminum Doors with Glass", text: "Aluminum entrance doors incorporating glass or coordinated glazing configurations.", href: "/products/front-doors-with-glass-and-sidelights" },
  { title: "Custom Aluminum Doors", text: "Project-specific aluminum entrance systems built around size, finish and configuration requirements." }
];

const customizations = [
  { label: "Size", text: "Custom models to approved dimensions; stock-range sizes subject to confirmation." },
  { label: "Door System", text: "Single, double or pivot configurations." },
  { label: "Material", text: "Aluminum systems." },
  { label: "Glass", text: "Clear, Low-E, frosted or laminated options." },
  { label: "Finish", text: "Wood-look, powder-coated and custom colors." },
  { label: "Configuration", text: "Single, double, sidelight or project-specific layouts." }
];

const designs = doorDesigns
  .filter((design) => design.collections.includes("aluminum-entry-doors"))
  .map(({ name, img, altText, shortDesc, slug }) => ({ name, img, alt: altText, desc: shortDesc, slug }));

const faqs = [
{"question":"How do I choose between glass lites and sidelights?","answer":"HT-01 shows glass within the moving leaf. A sidelight is a separate fixed glazed panel beside the door. Choose the arrangement first, then confirm privacy texture, glazing build-up and overall frame dimensions for the selected model."},
{"question":"Are all aluminum entry doors thermally broken?","answer":"No. Aluminum describes the material, not a verified thermal-break specification. HT-01, HT-02 and HT-03 are built as thermal break aluminum doors and are grouped under Thermal Break Doors; for other models, confirm the frame and leaf system and provide any project performance requirements before quotation."},
{"question":"What measurements are needed for a custom aluminum door quote?","answer":"Send structural opening width and height, wall depth and finished floor level, marked in millimetres or inches. Include the project country, reference model, opening direction and any glass, sidelight or transom layout. Final frame dimensions and installation allowances are agreed on the drawing."},
  {
    question: "Can aluminum entry doors be custom sized?",
    answer: "Custom models can be reviewed for your opening dimensions. For stock-range designs, confirm available dimensions and quantities before ordering."
  },
  {
    question: "Can aluminum front doors include glass?",
    answer: "Yes. Glass can be integrated into an aluminum front door for natural light and architectural design."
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
  }
];

const structuredData = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Aluminum Entry Doors", path: "/products/aluminum-entry-doors" }
  ]),
  collectionServiceSchema({
    name: "Aluminum Entry Doors",
    description:
      "Custom aluminum entry doors built to project dimensions, with modern profiles, custom finishes and architectural configurations.",
    path: "/products/aluminum-entry-doors"
  }),
  faqPageSchema(faqs)
];

export default function AluminumEntryDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={structuredData} />
      <main>
        {/* SECTION 1 — Hero */}
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Aluminum Entry Doors</h1>
                <p className={shared.lead}>
                  Custom aluminum entry doors built to project dimensions, with modern profiles, custom finishes and
                  architectural configurations.
                </p>
                <p className={styles.heroAux}>Custom sizes · Aluminum systems · Glass options · Custom finishes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                    Send Your Dimensions
                  </Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img
                  width={1600} height={1200} src="/assets/images/products/hires/fusion-5843.webp"
                  alt="Aluminum entry door" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — Configurations */}
        <div className="container"><p className={shared.helper}>Construction varies by model. The technical discussion below explains system choices; confirm the quoted profile and thermal-break construction for your selected design.</p></div>
        <SeriesEditorial series="aluminum-entry-doors" part="anatomy" />
        <section className={styles.sectionTight}>
          <div className="container">
            <span className={shared.eyebrow}>Configurations</span>
            <h2 className={shared.heading}>Aluminum Entry Door Configurations</h2>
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
            <h2 className={shared.heading}>Custom Aluminum Entry Doors</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              Send the opening width and height, units, wall depth, finished floor level and project country. Include a reference model, opening direction and preferred finish. Show any glass, sidelights or transom separately so the quoted assembly matches the opening.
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
              . Comparing frame materials? Read{" "}
              <Link href="/blog/wood-look-aluminum-entry-doors" className={shared.inlineLink}>
                wood-look aluminium versus solid wood
              </Link>
              .
            </p>
          </div>
        </section>

        {/* SECTION 4 — Designs */}
        <EntranceDoorGuide topic="aluminum-entry-doors" />

        <ProcurementSpec series="aluminum-project" sizeFamily="aluminumUnspecified" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Designs</span>
            <h2 className={shared.heading}>Aluminum Entry Door Designs</h2>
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
        <SeriesEditorial series="aluminum-entry-doors" part="install" />
        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Aluminum Entry Doors FAQ</h2>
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
            <h2 className={shared.heading}>Have an Aluminum Entry Door Project?</h2>
            <p className={shared.lead}>
              Send us your dimensions, drawing or reference image. We&apos;ll review the opening and recommend a suitable
              aluminum entrance door configuration.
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
