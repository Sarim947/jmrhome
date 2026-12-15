import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema, serviceSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/metadata";
import shared from "../../products.module.css";
import styles from "../../modern-front-doors/page.module.css";
import local from "../page.module.css";

const path = "/products/ventilation-doors/jt-6004-steel-ventilation-door";
const heroImage = "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-grey-studio-card.webp";

export const metadata = createPageMetadata({
  title: "JT-6004 Steel Ventilation Door with Door Ventilation Grille",
  description:
    "JT-6004 steel vented front door in a dark wood-grain finish with a vertical door ventilation grille, openable ventilation panel and removable washable screen mesh. A ventilated door made in custom sizes.",
  keywords: ["JT-6004 ventilation door", "steel ventilation door", "vented front door", "ventilated door", "door ventilation grille", "openable ventilation panel", "removable washable screen mesh"],
  path
});

const gallery = [
  {
    src: "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-entrance-scene.webp",
    width: 1200,
    height: 1200,
    alt: "JT-6004 steel ventilation door with dark wood-grain finish and vertical ventilation grille at a house entrance",
    name: "JT-6004 at the Entrance",
    desc: "Wood-grain steel leaf with the vertical door ventilation grille band and smart lock."
  },
  {
    src: "/assets/images/products/ventilation/vented-front-door-jt-6004-openable-ventilation-panel-real-photo.webp",
    width: 900,
    height: 1200,
    alt: "Real photo of the openable ventilation panel open on the JT-6004 vented front door with screen mesh behind the grille",
    name: "Openable Ventilation Panel",
    desc: "Real-photo detail: the ventilation panel opens for airflow and access to the screen mesh."
  },
  {
    src: "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-installed.webp",
    width: 1000,
    height: 1532,
    alt: "JT-6004 steel ventilation door installed at an entrance with wood-grain finish",
    name: "JT-6004 Installed",
    desc: "Installed entrance view of the JT-6004 steel ventilation door."
  }
];

const specs = [
  { label: "Design", text: "JT-6004 — steel vented front door in a dark wood-grain finish." },
  { label: "Ventilation grille", text: "A vertical slat band built into the leaf is the ventilation area, not an add-on vent; the grille runs the height of the leaf so the door reads as one design." },
  { label: "Openable panel", text: "The ventilation panel opens for airflow and for access to the screen mesh behind the grille." },
  { label: "Screen mesh", text: "Removable and washable. Only the mesh comes out for cleaning; the grille panel stays on the door." },
  { label: "Finish", text: "Dark wood-grain finish as shown; other project colours by specification." },
  { label: "Custom size", text: "Made to measured project dimensions; the door is drawn for approval before production." },
  { label: "Hardware", text: "Smart lock, pull handle and hinge options are confirmed on the project drawing." }
];

const faqs = [
  { question: "How does the JT-6004 door ventilation grille work?", answer: "The vertical grille band is built into the steel leaf. With the openable ventilation panel open, air passes through the grille and the screen mesh behind it while the door leaf stays shut and locked, so the entrance is ventilated without standing open." },
  { question: "What part of the JT-6004 is removable for washing?", answer: "Only the screen mesh behind the grille. Open the ventilation panel, remove the mesh, wash and dry it, then refit it. The grille panel itself remains part of the door." },
  { question: "Is the JT-6004 a separate screen door?", answer: "No. The JT-6004 is the main steel entrance door itself, with ventilation built into the leaf. There is no second lightweight screen door in front of it to open and close." },
  { question: "Can the JT-6004 steel ventilation door be made to custom sizes?", answer: "Yes. Send the measured opening width and height, the preferred finish and the hardware requirements. The door is drawn for approval before production." },
  { question: "What do you need to quote the JT-6004?", answer: "Opening dimensions, quantity, destination, preferred finish, plus any handle or lock requirements. Photos or drawings of the entrance also help." }
];

export default function SteelVentilationDoorJt6004Page() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Ventilation Doors", path: "/products/ventilation-doors" },
          { name: "JT-6004 Steel Ventilation Door", path }
        ]),
        faqPageSchema(faqs),
        serviceSchema({
          name: "JT-6004 Steel Ventilation Door",
          description: "Steel vented front door with a vertical door ventilation grille, openable ventilation panel and removable washable screen mesh, made in custom sizes.",
          image: heroImage,
          path,
          category: "Ventilation Doors"
        })
      ]} />
      <main>
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <p className={local.breadcrumb}>
              <Link href="/products">Products</Link> / <Link href="/products/ventilation-doors">Ventilation Doors</Link> / JT-6004
            </p>
            <div className={local.detailHero}>
              <div>
                <h1 className={styles.heroTitle}>JT-6004 Steel Ventilation Door</h1>
                <p className={shared.lead}>
                  A steel vented front door in a dark wood-grain finish. Its vertical door ventilation grille
                  band is the ventilation area: the panel opens for airflow, the screen mesh behind it is
                  removable and washable, and the door stays closed and locked.
                </p>
                <p className={styles.heroAux}>Door ventilation grille · Openable panel · Removable washable mesh · Custom sizes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Dimensions</Link>
                </div>
              </div>
              <div className={local.heroImage}>
                <img width={2400} height={1800} src={heroImage} alt="JT-6004 steel ventilation door with vertical door ventilation grille and wood-grain finish, grey studio view" loading="eager" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Structure &amp; Specification</span>
            <h2 className={shared.heading}>How the JT-6004 Vented Door Is Built</h2>
            <ul className={styles.compactFeatureList}>
              {specs.map((item) => (
                <li key={item.label}><strong>{item.label}</strong><span>{item.text}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>JT-6004 Gallery</span>
            <h2 className={shared.heading}>Entrance, Openable Panel and Installed Views</h2>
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
              Compare the <Link href="/products/ventilation-doors/2130-aluminum-carved-ventilation-door" className={shared.inlineLink}>2130 aluminum carved ventilation door</Link>, browse all{" "}
              <Link href="/products/ventilation-doors" className={shared.inlineLink}>ventilation doors</Link> and other{" "}
              <Link href="/products/steel-entry-doors" className={shared.inlineLink}>steel entry doors</Link>, or read{" "}
              <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron" className={shared.inlineLink}>aluminum carved ventilation door vs wrought iron</Link>.
            </p>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>JT-6004 Ventilation Door FAQ</h2>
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
            <h2 className={shared.heading}>Need the JT-6004 in Your Size?</h2>
            <p className={shared.lead}>Send the opening dimensions, quantity and destination. We will review the grille, structure and finish for your project.</p>
            <div className={shared.ctaActions}>
              <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Project</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
