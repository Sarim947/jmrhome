import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, collectionServiceSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/metadata";
import shared from "../products.module.css";
import styles from "../modern-front-doors/page.module.css";

export const metadata = createPageMetadata({
  title: "Iron Ventilation Doors with Security Screen",
  description:
    "Custom iron ventilation doors with screened panels for airflow while the entrance stays closed. Explore steel ventilation door designs in custom sizes and finishes.",
  keywords: ["iron ventilation door", "ventilation front door", "steel ventilation door", "security screen front door", "iron door with screen", "vented entrance door"],
  path: "/products/iron-ventilation-doors"
});

const images = [
  { src: "/assets/images/products/ventilation/iron-ventilation-door-2130-product.webp", alt: "Black iron ventilation door 2130 with geometric security screen panels", name: "2130 Ventilation Door", desc: "Geometric screened panels set into a dark steel entrance door leaf." },
  { src: "/assets/images/products/ventilation/iron-ventilation-door-2130-entrance.webp", alt: "Iron ventilation front door installed at a modern house entrance", name: "Ventilation Door at the Entrance", desc: "A screened entrance that keeps the doorway closed while air can move through the panels." },
  { src: "/assets/images/products/ventilation/iron-ventilation-door-2130-factory.webp", alt: "Finished steel ventilation door photographed in the JMR Habitat factory", name: "Finished Door in the Factory", desc: "The 2130 ventilation door after finishing, before packing and shipment." }
];

const features = [
  { label: "Airflow", text: "Screened panels let air pass through while the door leaf remains closed and locked." },
  { label: "Carved aluminum panel", text: "Carved aluminum patterns repeat accurately and do not produce red rust like wrought iron." },
  { label: "Openable panel", text: "The ventilation panel can be opened for airflow and access to the screen mesh." },
  { label: "Removable washable mesh", text: "The ventilation screen mesh is removable, so it can be taken out, washed, dried and refitted." },
  { label: "Screen pattern", text: "Geometric bars and mesh areas can be adapted to the door design and opening size." },
  { label: "Custom size", text: "Single and wider entrance configurations are made to measured project dimensions." },
  { label: "Finish", text: "Dark powder-coated finishes and other project colours are available by specification." },
  { label: "Hardware", text: "Pull handle, lock and hinge options are confirmed on the project drawing." },
  { label: "Use", text: "Suited to homes that want entrance ventilation without leaving the front door open." }
];

const faqs = [
  { question: "What is an iron ventilation door?", answer: "It is a metal entrance door with screened or perforated panel areas. The screen allows airflow through the closed door while the leaf, frame and lock keep the entrance secured." },
  { question: "Can a ventilation front door be made to custom sizes?", answer: "Yes. Send the measured opening width and height, the preferred screen pattern and finish, and the hardware requirements. The door is then drawn for approval before production." },
  { question: "Does the screen replace glass?", answer: "In the 2130 design the geometric openings are screened ventilation panels rather than clear glass. Other glass and screen combinations can be discussed for a project." },
  { question: "Is an iron ventilation door suitable as the main front door?", answer: "Yes, it is designed as an entrance door, not a lightweight screen door. The final structure, lock and screen specification are confirmed for each project." },
  { question: "What information is needed for a quotation?", answer: "Opening dimensions, quantity, destination, preferred finish, screen pattern and any handle or lock requirements. Photos or drawings of the entrance also help." }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } }))
};

export default function IronVentilationDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Iron Ventilation Doors", path: "/products/iron-ventilation-doors" }
        ]),
        faqJsonLd,
        collectionServiceSchema({
          name: "Iron Ventilation Doors",
          description: "Custom iron ventilation entrance doors with security screen panels for airflow while the door remains closed.",
          path: "/products/iron-ventilation-doors"
        })
      ]} />
      <main>
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Iron Ventilation Doors</h1>
                <p className={shared.lead}>
                  Custom steel ventilation doors with screened panels, made for entrances that need airflow
                  without leaving the front door open.
                </p>
                <p className={styles.heroAux}>Security screen panels · Custom sizes · Geometric patterns · Project finishes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Dimensions</Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img width={1600} height={1600} src="/assets/images/products/ventilation/iron-ventilation-door-2130-porch.webp" alt="Black iron ventilation front door with screened panels at a house porch" loading="eager" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Why Ventilation Panels</span>
            <h2 className={shared.heading}>Airflow Through a Closed Entrance Door</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              A ventilation door combines a solid entrance-door leaf with screened openings. Air can move
              through the screen while the door stays shut, which is useful for porches, warm climates and
              homes that want fresh air at the entrance without an open doorway.
            </p>
            <ul className={styles.compactFeatureList}>
              {features.map((item) => (
                <li key={item.label}><strong>{item.label}</strong><span>{item.text}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Design 2130</span>
            <h2 className={shared.heading}>Steel Ventilation Door Design</h2>
            <div className={styles.designGrid}>
              {images.map((item) => (
                <div key={item.src} className={styles.designCard}>
                  <img className={styles.designImage} width={1200} height={1200} src={item.src} alt={item.alt} loading="lazy" />
                  <h3 className={styles.designName}>{item.name}</h3>
                  <p className={styles.designDesc}>{item.desc}</p>
                </div>
              ))}
            </div>
            <p className={shared.lead} style={{ marginTop: "1.5rem" }}>
              Read <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron" className={shared.inlineLink}>aluminum carved ventilation door vs wrought iron</Link>, compare other <Link href="/products/steel-entry-doors" className={shared.inlineLink}>steel entry doors</Link> or
              browse <Link href="/products/front-doors-with-glass" className={shared.inlineLink}>front doors with glass</Link> if
              daylight rather than ventilation is the priority.
            </p>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Iron Ventilation Doors FAQ</h2>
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
            <h2 className={shared.heading}>Need a Custom Ventilation Door?</h2>
            <p className={shared.lead}>Send the opening dimensions, quantity and destination. We will review the screen pattern, structure and finish for your project.</p>
            <div className={shared.ctaActions}>
              <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Project</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
