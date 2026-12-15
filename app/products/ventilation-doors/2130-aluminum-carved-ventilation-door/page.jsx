import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/metadata";
import shared from "../../products.module.css";
import styles from "../../modern-front-doors/page.module.css";
import local from "../page.module.css";

const path = "/products/ventilation-doors/2130-aluminum-carved-ventilation-door";
const heroImage = "/assets/images/products/ventilation/ventilation-door-2130-grey-studio-card.webp";

export const metadata = createPageMetadata({
  title: "2130 Aluminum Carved Ventilation Door with Washable Screen Mesh",
  description:
    "2130 ventilated front door with geometric aluminum carved ventilation panels, openable panels and removable washable screen mesh. A door with ventilation that stays closed and locked, made in custom sizes.",
  keywords: ["2130 ventilation door", "aluminum carved ventilation door", "ventilated front door", "door with ventilation", "aluminum carved ventilation panel", "openable ventilation panel", "removable washable screen mesh"],
  path
});

const gallery = [
  {
    src: "/assets/images/products/ventilation/aluminum-carved-ventilation-door-2130-porch-installed.webp",
    width: 1600,
    height: 1600,
    alt: "2130 aluminum carved ventilation door installed at a house porch with geometric ventilation panels",
    name: "Installed at the Porch",
    desc: "The ventilated front door in place: air moves through the screened carved panels while the entrance stays closed."
  },
  {
    src: "/assets/images/products/ventilation/aluminum-carved-ventilation-door-2130-factory-finished.webp",
    width: 1098,
    height: 1376,
    alt: "Finished 2130 ventilation door photographed in the factory before packing",
    name: "Finished Door in the Factory",
    desc: "The 2130 ventilation door after finishing, before packing and shipment."
  },
  {
    src: "/assets/images/products/ventilation/aluminum-carved-ventilation-panel-2130-detail.webp",
    width: 700,
    height: 700,
    alt: "Close-up of the geometric aluminum carved ventilation panel pattern on door 2130",
    name: "Aluminum Carved Panel Detail",
    desc: "Fine carved aluminum patterning that repeats accurately across the ventilation panels."
  },
  {
    src: "/assets/images/products/ventilation/removable-washable-screen-mesh-2130-ventilation-door.webp",
    width: 750,
    height: 750,
    alt: "Removable washable screen mesh detail behind the carved ventilation panel of door 2130",
    name: "Removable Washable Screen Mesh",
    desc: "Behind the carved panel sits the screen mesh — the part you remove, wash, dry and refit."
  }
];

const specs = [
  { label: "Design", text: "2130 — geometric aluminum carved ventilation panels set into a dark entrance door leaf." },
  { label: "Ventilation", text: "Openable ventilation panels: open them for airflow and for access to the screen mesh behind." },
  { label: "Screen mesh", text: "Removable and washable. Only the mesh comes out for cleaning; the carved panel stays on the door." },
  { label: "Panel pattern", text: "Carved aluminum patterns are fine, repeat accurately and can be customized freely to your drawing." },
  { label: "Finish", text: "Dark powder-coated finish as shown; other project colours by specification." },
  { label: "Custom size", text: "Made to measured project dimensions; the door is drawn for approval before production." },
  { label: "Hardware", text: "Pull handle, smart lock and hinge options are confirmed on the project drawing." }
];

const faqs = [
  { question: "How does the 2130 ventilation door let air in while staying locked?", answer: "The carved panels in the leaf are screened openings. With the openable ventilation panels open, air passes through the screen mesh while the door leaf itself remains shut and locked — airflow without an open doorway and without a separate screen door." },
  { question: "What part of the 2130 door is removable for washing?", answer: "Only the screen mesh. Open the ventilation panel, take the mesh out, wash and dry it, then refit it. The aluminum carved panel itself is part of the door and is not removed." },
  { question: "Can the carved panel pattern on the 2130 be customized?", answer: "Yes. Aluminum carving is fine and patterns can be customized freely, so the ventilation panel pattern can follow your drawing rather than only the geometric design shown here." },
  { question: "Is the 2130 a wrought iron door?", answer: "No. JMR does not make wrought iron doors. The 2130 uses aluminum carved ventilation panels, which are finer than wrought iron's raised, rustic relief and can be patterned freely; an aluminum carved ventilation door is also usually cheaper than wrought iron." },
  { question: "What do you need to quote the 2130 ventilation door?", answer: "Opening dimensions, quantity, destination, preferred finish and panel pattern, plus any handle or lock requirements. Photos or drawings of the entrance also help." }
];

export default function VentilationDoor2130Page() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Ventilation Doors", path: "/products/ventilation-doors" },
          { name: "2130 Aluminum Carved Ventilation Door", path }
        ]),
        faqPageSchema(faqs),
        serviceSchema({
          name: "2130 Aluminum Carved Ventilation Door",
          description: "Ventilated front door with geometric aluminum carved ventilation panels, openable panels and removable washable screen mesh, made in custom sizes.",
          image: heroImage,
          path,
          category: "Ventilation Doors"
        })
      ]} />
      <main>
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <p className={local.breadcrumb}>
              <Link href="/products">Products</Link> / <Link href="/products/ventilation-doors">Ventilation Doors</Link> / 2130
            </p>
            <div className={local.detailHero}>
              <div>
                <h1 className={styles.heroTitle}>2130 Aluminum Carved Ventilation Door</h1>
                <p className={shared.lead}>
                  A ventilated front door with geometric aluminum carved ventilation panels. The panels open
                  for airflow, the screen mesh behind them is removable and washable, and the entrance stays
                  closed and locked while air moves through.
                </p>
                <p className={styles.heroAux}>Openable carved panel · Removable washable mesh · Custom pattern · Custom sizes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Dimensions</Link>
                </div>
              </div>
              <div className={local.heroImage}>
                <img width={2400} height={1800} src={heroImage} alt="2130 aluminum carved ventilation door with geometric openable ventilation panels and screen mesh, grey studio view" loading="eager" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Structure &amp; Specification</span>
            <h2 className={shared.heading}>How the 2130 Ventilated Door Is Built</h2>
            <ul className={styles.compactFeatureList}>
              {specs.map((item) => (
                <li key={item.label}><strong>{item.label}</strong><span>{item.text}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>2130 Gallery</span>
            <h2 className={shared.heading}>Installed, Factory and Panel Details</h2>
            <div className={local.galleryGrid}>
              {gallery.map((item) => (
                <div key={item.src}>
                  <img className={local.galleryImage} width={item.width} height={item.height} src={item.src} alt={item.alt} loading="lazy" />
                  <h3 className={local.galleryName}>{item.name}</h3>
                  <p className={local.galleryDesc}>{item.desc}</p>
                </div>
              ))}
            </div>
            <p className={shared.lead} style={{ marginTop: "2rem" }}>
              Compare the <Link href="/products/ventilation-doors/jt-6004-steel-ventilation-door" className={shared.inlineLink}>JT-6004 steel ventilation door</Link>, read{" "}
              <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron" className={shared.inlineLink}>aluminum carved ventilation door vs wrought iron</Link> or browse all{" "}
              <Link href="/products/ventilation-doors" className={shared.inlineLink}>ventilation doors</Link> and{" "}
              <Link href="/products/steel-entry-doors" className={shared.inlineLink}>steel entry doors</Link>.
            </p>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>2130 Ventilation Door FAQ</h2>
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
            <h2 className={shared.heading}>Need the 2130 in Your Size?</h2>
            <p className={shared.lead}>Send the opening dimensions, quantity and destination. We will review the carved panel pattern, structure and finish for your project.</p>
            <div className={shared.ctaActions}>
              <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Project</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
