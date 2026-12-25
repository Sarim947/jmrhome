import GlassTextureGallery from "@/components/GlassTextureGallery";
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
  title: "Glass Front Doors & Front Doors with Sidelights",
  description:
    "Glass front doors, entry doors with glass and front doors with sidelights or transoms, made to custom sizes. Compare frosted, fluted and reeded glass, one or two sidelights and exterior doors with glass.",
  keywords: ["glass front door", "glass entry doors", "entry doors with glass", "exterior doors with glass", "front door with sidelights", "front door with sidelights and transom", "front doors with glass and sidelights", "front doors with glass", "front doors with sidelights", "modern front doors with glass", "modern front door with sidelights", "frosted glass front door", "fluted glass front door", "reeded glass front door", "front door with one sidelight", "front door with two sidelights", "entry doors with sidelights", "front door with side panels", "aluminum front door with glass"],
  path: "/products/front-doors-with-glass-and-sidelights"
});

const configurations = [
  { title: "Front Door with Glass Panels", text: "For a modern glass front door, first locate the glazing: J-4244 uses patterned glass in the opening leaf; J-5843 places fluted glass in a fixed sidelight." },
  { title: "Glass Front Entrance Doors", text: "When selecting a glass front door, distinguish glazing within the opening leaf from a fixed sidelight. Compare panel position and texture, then confirm the glass build-up for the chosen model." },
  { title: "Double Front Doors with Glass", text: "Explore custom glass double-door configurations for wider entrances. Glass build-up, leaf layout and overall frame dimensions are specified for each project.", href: "/products/double-entry-doors" },
  { title: "Front Door with One Sidelight", text: "A front door with sidelights can use one fixed glass panel beside the opening leaf. Confirm the side, frame width and glass specification on the drawing." },
  { title: "Double Sidelights", text: "Glass sidelights on both sides for wider entrance openings." },
  { title: "Front Door with Sidelights and Transom", text: "A front door with sidelights and transom can be custom made, combining fixed side glass with a glazed panel above the door. Overall dimensions, glass build-up and opening arrangement are confirmed on the project drawing." },
  { title: "Black Front Door with Glass", text: "Black glass front doors and black doors with sidelights, with glass type and lite layout confirmed on the project drawing.", href: "/products/black-front-doors" }
];

const customizations = [
  { label: "Size", text: "Custom-built to your opening dimensions." },
  { label: "Glass Layout", text: "Custom glass size, position and proportions." },
  { label: "Glass", text: "Clear, frosted, fluted or reeded textures; glass build-up confirmed for the selected configuration." },
  { label: "Door System", text: "Pivot or hinged configurations." },
  { label: "Sidelights", text: "Single, double or project-specific layouts; 5+25A+5 tempered double glazing as standard on sidelights, clear, Low-E, frosted or laminated on request." },
  { label: "Frame", text: "Aluminum or steel systems." },
  { label: "Finish", text: "Wood-look, powder-coated and custom colors." }
];

const designs = doorDesigns
  .filter((design) => design.collections.includes("front-doors-with-glass") || design.collections.includes("front-doors-with-sidelights"))
  .map(({ name, img, altText, shortDesc, slug }) => ({ name, img, alt: altText, desc: shortDesc, slug }));

const faqs = [
  {
    question: "What is the difference between a glass front door and a door with sidelights?",
    answer: "In a glass front door the glazing sits inside the opening leaf. A sidelight is fixed glass beside the leaf, and a transom is fixed glass above it. Many entrances combine all three; the layout is confirmed on the project drawing."
  },
  {
    question: "Can front doors with glass be custom sized?",
    answer: "Yes. Door dimensions and glass proportions can be built around the project opening."
  },
  {
    question: "What glass can be used in a front door?",
    answer: "Clear, frosted and patterned textures, including fluted or reeded glass, can be discussed for the selected door or sidelight. Confirm the glass build-up and texture on the project drawing."
  },
  {
    question: "Can the size and position of the glass be customized?",
    answer: "Yes. Glass dimensions, position and proportions can be coordinated with the door design."
  },
  {
    question: "Can entry doors with glass include sidelights?",
    answer: "Yes. Integrated door glass can be combined with single or double sidelights."
  },
  {
    question: "Can you make modern front doors with glass?",
    answer: "Yes. Modern glass front doors can be produced in aluminum or steel systems with custom finishes."
  },
  {
    question: "Can front doors with sidelights be custom sized?",
    answer: "Yes. Each entrance is built to your opening dimensions, including the door leaf and the sidelight panels."
  },
  {
    question: "Can I have a sidelight on only one side?",
    answer: "Yes. A single sidelight can be positioned on either side of the door, or on both sides for a wider opening."
  },
  {
    question: "What glass can be used for sidelights?",
    answer: "Sidelights can use clear, Low-E, frosted or laminated glass depending on privacy and performance requirements."
  },
  {
    question: "Can sidelights be combined with a transom?",
    answer: "Yes. A front door with sidelights and transom can be custom made. Send the overall opening, preferred glass and door arrangement so the team can specify the frame and glazing for your project."
  }
];

const structuredData = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Front Doors with Glass and Sidelights", path: "/products/front-doors-with-glass-and-sidelights" }
  ]),
  collectionServiceSchema({
    name: "Front Doors with Glass and Sidelights",
    description:
      "Custom front doors with glass built to your opening dimensions, with integrated glass configurations for natural light, privacy and architectural design.",
    path: "/products/front-doors-with-glass-and-sidelights"
  }),
  faqPageSchema(faqs)
];

export default function GlassAndSidelightFrontDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={structuredData} />
      <main>
        {/* SECTION 1 — Hero */}
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Glass Front Doors with Sidelights</h1>
                <p className={shared.lead}>
                  Glass front doors, entry doors with glass and exterior doors with glass or sidelights, built to your opening dimensions. Compare glass in the
                  door leaf, one or two fixed sidelights, and transoms for natural light, privacy and architectural design.
                </p>
                <p className={styles.heroAux}>Custom sizes · Custom glass · Single or double sidelights · Aluminum and steel systems</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                    Send Your Dimensions
                  </Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img
                  width={1600} height={1200} src="/assets/images/products/hires/fusion-5843.webp"
                  alt="Front door with glass sidelight, J-5843 aluminum entrance door" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <GlassTextureGallery />

        {/* SECTION 2 — Configurations */}
        <SeriesEditorial series="front-doors-with-glass" part="anatomy" />
        <SeriesEditorial series="front-doors-with-sidelights" part="anatomy" />
        <section className={styles.sectionTight}>
          <div className="container">
            <span className={shared.eyebrow}>Configurations</span>
            <h2 className={shared.heading}>Front Door Glass and Sidelight Configurations</h2>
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
            <h2 className={shared.heading}>Custom Entry Doors with Glass and Sidelights</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              Send us your opening dimensions, drawings or reference images. We manufacture the complete entrance
              system around your project requirements, including the door, glass and frame configuration.
            </p>
            <ul className={styles.compactFeatureList}>
              {customizations.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SECTION 4 — Designs */}
        <EntranceDoorGuide topic="front-doors-with-glass" />
        <EntranceDoorGuide topic="front-doors-with-sidelights" />

        <ProcurementSpec series="front-doors-with-glass" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Designs</span>
            <h2 className={shared.heading}>Front Doors with Glass and Sidelights Designs</h2>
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
        <SeriesEditorial series="front-doors-with-glass" part="specify" muted />
        <SeriesEditorial series="front-doors-with-sidelights" part="specify" muted />
        <SeriesEditorial series="front-doors-with-sidelights" part="install" />
        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Front Doors with Glass and Sidelights FAQ</h2>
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
            <h2 className={shared.heading}>Have a Glass or Sidelight Entrance Door Project?</h2>
            <p className={shared.lead}>
              Send us your dimensions, drawing or reference image. We&apos;ll review the opening and recommend a suitable
              door and glass configuration.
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
