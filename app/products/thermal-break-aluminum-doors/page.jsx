import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import ProcurementSpec from "@/components/ProcurementSpec";
import YouTubeVideoSection from "@/components/YouTubeVideoSection";
import { breadcrumbSchema, collectionServiceSchema, faqPageSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/metadata";
import { doorDesigns } from "@/lib/data";
import { sizeAttrs } from "@/lib/imageSizes";
import shared from "../products.module.css";
import styles from "../modern-aluminum-front-doors/page.module.css";

export const metadata = createPageMetadata({
  title: "Insulated Entry Doors & Thermal Break Aluminum Front Doors",
  description:
    "Thermal break aluminum entrance doors with a PA66 polyamide insulating strip: insulated front doors for cold regions and heated homes. Explore HT-01, HT-02 and HT-03.",
  keywords: ["insulated entry door", "insulated front door", "thermal break aluminum doors", "thermal break front door", "thermal break entrance door", "cold climate front door", "thermally broken aluminum door", "insulated exterior door"],
  path: "/products/thermal-break-aluminum-doors"
});

const designOrder = ["ht-01-thermal-break-aluminum-front-door-with-glass", "ht-02-six-panel-thermal-break-aluminum-front-door", "ht-03-thermal-break-aluminum-front-door-with-sidelight"];
const designs = designOrder
  .map((slug) => doorDesigns.find((design) => design.slug === slug))
  .filter(Boolean)
  .map(({ name, img, altText, shortDesc, slug }) => ({ name, img, alt: altText, desc: shortDesc, slug }));

const features = [
  { label: "Profile structure", text: "Aluminum profile with a PA66 polyamide thermal break strip separating the inner and outer aluminum, interrupting the direct metal heat path." },
  { label: "Profile wall", text: "2.5 mm aluminum in the standard aluminum system; the final profile is confirmed on the approved project drawing." },
  { label: "Leaf core", text: "Insulated core filling confirmed on the approved project drawing for the selected design." },
  { label: "Cold regions", text: "Suited to cold regions and heated homes, where the frame would otherwise be a heat-loss path around the entrance." },
  { label: "Inner surface", text: "The thermal break keeps the inner profile surface warmer, closer to room temperature in winter." },
  { label: "Condensation", text: "A warmer inner surface reduces condensation risk on the frame and leaf edges; indoor humidity and ventilation still matter." },
  { label: "Glass", text: "HT-01 carries four glass lites in the moving leaf and HT-03 a full-height fixed glass sidelight; glass build-up and thickness are specified for the project." },
  { label: "Sealing & threshold", text: "Sealing and threshold details are confirmed on the approved project drawing for the opening and floor level." },
  { label: "U-value", text: "No generic U-value is published: the whole-door value depends on configuration, glass build-up and size, and is confirmed for the project specification." }
];

const faqs = [
  {
    question: "What is a thermal break aluminum entrance door?",
    answer:
      "It is an aluminum entrance door whose profile is split by an insulating PA66 polyamide strip between the inner and outer aluminum. The strip slows heat transfer through the frame and leaf edges, so the door works as an insulated front door for cold regions and heated homes."
  },
  {
    question: "Which JMR Habitat designs are thermal break doors?",
    answer:
      "HT-01 (white, four glass lites), HT-02 (white, classic six-panel) and HT-03 (dark fluted leaf with a fixed glass sidelight and gold-tone recessed pull) are grouped here as thermal break aluminum doors."
  },
  {
    question: "Does a thermal break stop all condensation?",
    answer:
      "No. It keeps the inner frame surface warmer, which reduces condensation risk, but very humid indoor air can still condense on glass or other cold surfaces."
  },
  {
    question: "What U-value do these thermal break doors achieve?",
    answer:
      "We do not publish a single generic U-value. The meaningful figure is the whole assembly — leaf, frame, glass, seals and threshold together — and it depends on the chosen configuration, glass build-up and size. Send your project requirement and it is confirmed for the specification before ordering."
  },
  {
    question: "Can a thermal break door be made to my opening dimensions?",
    answer:
      "Yes. Send the structural opening width and height with units, wall depth, finished floor level and project country, with the reference model (HT-01, HT-02 or HT-03), opening direction, finish and any glass or sidelight layout. Final frame dimensions are agreed on the approved project drawing."
  }
];

const structuredData = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Thermal Break Doors", path: "/products/thermal-break-aluminum-doors" }
  ]),
  collectionServiceSchema({
    name: "Thermal Break Aluminum Entrance Doors",
    description:
      "Thermal break aluminum entrance doors with a PA66 polyamide insulating strip: insulated front doors for cold regions and heated homes, built to project dimensions.",
    path: "/products/thermal-break-aluminum-doors"
  }),
  faqPageSchema(faqs)
];

export default function ThermalBreakAluminumDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={structuredData} />
      <main>
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Insulated Entry Doors with Thermal Break Aluminum</h1>
                <p className={shared.lead}>
                  Insulated front doors for cold regions and heated homes: a PA66 polyamide thermal break strip
                  separates the inner and outer aluminum profile, keeping the inner surface warmer and reducing
                  condensation risk at the entrance.
                </p>
                <p className={styles.heroAux}>PA66 thermal break strip · Cold regions · HT-01 · HT-02 · HT-03 · Custom sizes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                    Send Your Dimensions
                  </Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img
                  width={1600} height={1200} src="/assets/images/products/ht-03/studio-v1.webp"
                  alt="HT-03 thermal break aluminum entrance door with a fixed glass sidelight" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Thermal Break Construction</span>
            <h2 className={shared.heading}>How the Insulated Front Door Is Built</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              Aluminum is strong and corrosion-resistant, but metal conducts heat quickly. In a thermal break
              profile the inner and outer aluminum are joined by an insulating strip instead of one continuous
              metal section, so heat no longer travels straight through the frame. Read{" "}
              <Link href="/blog/what-is-a-thermal-break-door" className={shared.inlineLink}>
                what is a thermal break door
              </Link>{" "}
              for condensation, U-value and cold-climate guidance, or compare{" "}
              <Link href="/blog/steel-vs-all-aluminum-vs-thermal-break-doors" className={shared.inlineLink}>
                steel vs all-aluminum vs thermal-break doors
              </Link>
              .
            </p>
            <ul className={styles.compactFeatureList}>
              {features.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <YouTubeVideoSection slug="thermal-break-aluminum-doors" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Designs</span>
            <h2 className={shared.heading}>Thermal Break Door Designs</h2>
            <div className={styles.designGrid}>
              {designs.map((item) => (
                <Link key={item.name} href={`/door-designs/${item.slug}`} className={styles.designCard}>
                  <img className={styles.designImage} {...sizeAttrs(item.img)} src={item.img} alt={item.alt} loading="lazy" />
                  <h3 className={styles.designName}>{item.name}</h3>
                  <p className={styles.designDesc}>{item.desc}</p>
                </Link>
              ))}
            </div>
            <p className={shared.lead} style={{ marginTop: "1.5rem" }}>
              HT-01 puts the glass in the moving leaf, HT-02 is a solid classic six-panel face, and HT-03 pairs
              the leaf with a fixed glass sidelight. Compare the wider{" "}
              <Link href="/products/modern-aluminum-front-doors" className={shared.inlineLink}>aluminum entry doors</Link>{" "}
              range, or read the{" "}
              <Link href="/blog/low-e-vs-tempered-vs-laminated-glass-front-door" className={shared.inlineLink}>
                Low-E vs tempered vs laminated glass guide
              </Link>{" "}
              before specifying glazing.
            </p>
          </div>
        </section>

        <ProcurementSpec series="thermal-break-project" sizeFamily="thermalAluminum" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Thermal Break Doors FAQ</h2>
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

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Start Your Project</span>
            <h2 className={shared.heading}>Have a Cold-Climate Entrance Project?</h2>
            <p className={shared.lead}>
              Send us your opening dimensions, project country and reference model (HT-01, HT-02 or HT-03).
              We&apos;ll confirm the thermal break profile, glass build-up and frame dimensions on the project
              drawing.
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
