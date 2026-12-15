import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, collectionServiceSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/metadata";
import shared from "../products.module.css";
import styles from "../modern-front-doors/page.module.css";

export const metadata = createPageMetadata({
  title: "Ventilation Doors with Removable Washable Screen Mesh",
  description:
    "Ventilation doors and ventilated front doors with openable panels, a door ventilation grille and removable washable screen mesh. Explore the 2130 aluminum carved ventilation door and JT-6004 steel vented front door in custom sizes.",
  keywords: ["ventilation doors", "ventilation door", "ventilated door", "ventilated doors", "door with ventilation", "vented front door", "door ventilation grille", "aluminum carved ventilation panel", "removable washable screen mesh", "openable ventilation panel"],
  path: "/products/ventilation-doors"
});

const images2130 = [
  { src: "/assets/images/products/ventilation/ventilation-door-2130-product.webp", alt: "Ventilation door 2130 with geometric aluminum carved ventilation panels and screen mesh", name: "2130 Ventilation Door", desc: "Geometric aluminum carved ventilation panels set into a dark steel entrance door leaf." },
  { src: "/assets/images/products/ventilation/ventilation-door-2130-entrance.webp", alt: "Ventilated front door 2130 installed at a modern house entrance", name: "Ventilated Door at the Entrance", desc: "A door with ventilation that keeps the doorway closed while air moves through the screened panels." },
  { src: "/assets/images/products/ventilation/ventilation-door-2130-factory.webp", alt: "Finished steel ventilation door 2130 photographed in the factory", name: "Finished Door in the Factory", desc: "The 2130 ventilation door after finishing, before packing and shipment." }
];

const imagesJt6004 = [
  { src: "/assets/images/products/ventilation/ventilation-door-jt-6004-wood-grain-front-door.webp", alt: "JT-6004 steel ventilation door with dark wood-grain finish and vertical ventilation grille at a house entrance", name: "JT-6004 Vented Front Door", desc: "Wood-grain steel leaf with a vertical door ventilation grille band and smart lock." },
  { src: "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-ventilation-grille.webp", alt: "Steel ventilation door JT-6004 product view showing the vertical door ventilation grille", name: "JT-6004 Product View", desc: "The vertical grille band runs the height of the leaf, so the vented front door reads as one design." },
  { src: "/assets/images/products/ventilation/vented-front-door-jt-6004-openable-ventilation-panel.webp", alt: "Openable ventilation panel detail on the JT-6004 vented front door with screen mesh behind the grille", name: "Openable Ventilation Panel", desc: "Real-photo detail: the ventilation panel opens for airflow and access to the screen mesh." },
  { src: "/assets/images/products/ventilation/ventilation-door-jt-6004-installed-entrance.webp", alt: "JT-6004 ventilation door installed at an entrance with wood-grain finish", name: "JT-6004 Installed", desc: "Installed entrance view of the JT-6004 steel ventilation door." }
];

const features = [
  { label: "Door with ventilation", text: "Screened panels and grilles let air pass through while the door leaf remains closed and locked." },
  { label: "Openable ventilation panel", text: "The ventilation panel opens for airflow and for access to the screen mesh behind it." },
  { label: "Removable washable screen mesh", text: "The removable part is the screen mesh: take it out, wash it, dry it and refit it. The panel itself stays on the door." },
  { label: "Door ventilation grille", text: "On JT-6004 the ventilation grille is a vertical slat band built into the leaf, not an add-on vent." },
  { label: "Aluminum carved ventilation panel", text: "Carved aluminum patterns are fine, repeat accurately and can be customized freely to your drawing." },
  { label: "Custom size", text: "Single and wider entrance configurations are made to measured project dimensions." },
  { label: "Finish", text: "Dark powder-coated and wood-grain finishes, plus other project colours by specification." },
  { label: "Hardware", text: "Pull handle, smart lock and hinge options are confirmed on the project drawing." },
  { label: "Use", text: "Suited to homes that want entrance ventilation without leaving the front door open." }
];

const faqs = [
  { question: "What is a ventilation door?", answer: "A ventilation door is an entrance door with screened panel or grille areas built into the leaf. Air moves through the screen while the door stays shut and locked, so a ventilated door gives airflow without an open doorway." },
  { question: "Is a ventilated front door the same as a front screen door?", answer: "No. A front screen door is a separate lightweight door fitted in front of the main door. These ventilation doors are the main entrance door itself, with a built-in openable ventilation panel and a removable washable screen mesh — there is no second screen door to open and close." },
  { question: "How do I clean the screen mesh?", answer: "Open the ventilation panel, remove the screen mesh, wash and dry it, then refit it. Only the mesh is removable for washing; the carved or grille panel remains part of the door." },
  { question: "Aluminum carved ventilation panel or wrought iron — what is the difference?", answer: "Wrought iron has a raised, three-dimensional relief and a rustic, rugged character. Aluminum carving is finer, patterns can be customized freely, and an aluminum carved ventilation door is usually cheaper than wrought iron. JMR does not make wrought iron doors; our ventilation doors use carved aluminum panels or steel grilles." },
  { question: "Can I have a front door with vented sidelights?", answer: "In the 2130 and JT-6004 designs the ventilation is built into the door leaf itself. If your entrance has sidelights, send the measured drawing and we will confirm how the ventilated door leaf and sidelight configuration work together for your project." },
  { question: "Can a ventilation front door be made to custom sizes?", answer: "Yes. Send the measured opening width and height, the preferred panel or grille pattern and finish, and the hardware requirements. The door is drawn for approval before production." },
  { question: "What information is needed for a quotation?", answer: "Opening dimensions, quantity, destination, preferred finish, panel pattern and any handle or lock requirements. Photos or drawings of the entrance also help." }
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } }))
};

export default function VentilationDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Ventilation Doors", path: "/products/ventilation-doors" }
        ]),
        faqJsonLd,
        collectionServiceSchema({
          name: "Ventilation Doors",
          description: "Custom ventilation doors and ventilated front doors with openable panels, door ventilation grilles, aluminum carved ventilation panels and removable washable screen mesh.",
          path: "/products/ventilation-doors"
        })
      ]} />
      <main>
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Ventilation Doors</h1>
                <p className={shared.lead}>
                  Ventilated front doors with openable ventilation panels and removable washable screen mesh,
                  made for entrances that need airflow without leaving the front door open.
                </p>
                <p className={styles.heroAux}>Openable panel · Removable washable mesh · Door ventilation grille · Custom sizes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Dimensions</Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img width={1600} height={1600} src="/assets/images/products/ventilation/ventilation-door-2130-porch.webp" alt="Ventilation front door 2130 with aluminum carved ventilation panels at a house porch" loading="eager" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Why Ventilation Panels</span>
            <h2 className={shared.heading}>A Door With Ventilation, Closed and Locked</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              A ventilated door combines a solid entrance-door leaf with screened openings. Air can move
              through the screen while the door stays shut, which is useful for porches, warm climates and
              homes that want fresh air at the entrance without an open doorway — and without a separate
              screen door in front of the main door.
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
            <h2 className={shared.heading}>Aluminum Carved Ventilation Door</h2>
            <div className={styles.designGrid}>
              {images2130.map((item) => (
                <div key={item.src} className={styles.designCard}>
                  <img className={styles.designImage} width={1200} height={1200} src={item.src} alt={item.alt} loading="lazy" />
                  <h3 className={styles.designName}>{item.name}</h3>
                  <p className={styles.designDesc}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Design JT-6004</span>
            <h2 className={shared.heading}>Steel Ventilation Door With Door Ventilation Grille</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              JT-6004 is a steel vented front door in a dark wood-grain finish. Its vertical grille band is
              the ventilation area: the panel opens for airflow, and the screen mesh behind it is removable
              and washable.
            </p>
            <div className={styles.designGrid}>
              {imagesJt6004.map((item) => (
                <div key={item.src} className={styles.designCard}>
                  <img className={styles.designImage} width={1200} height={1200} src={item.src} alt={item.alt} loading="lazy" />
                  <h3 className={styles.designName}>{item.name}</h3>
                  <p className={styles.designDesc}>{item.desc}</p>
                </div>
              ))}
            </div>
            <p className={shared.lead} style={{ marginTop: "1.5rem" }}>
              Read <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron" className={shared.inlineLink}>aluminum carved ventilation door vs wrought iron</Link>, compare other <Link href="/products/steel-entry-doors" className={shared.inlineLink}>steel entry doors</Link>,
              browse <Link href="/products/front-doors-with-sidelights" className={shared.inlineLink}>front doors with sidelights</Link> or
              see <Link href="/products/front-doors-with-glass" className={shared.inlineLink}>front doors with glass</Link> if
              daylight rather than ventilation is the priority.
            </p>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Ventilation Doors FAQ</h2>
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
            <p className={shared.lead}>Send the opening dimensions, quantity and destination. We will review the panel pattern, grille, structure and finish for your project.</p>
            <div className={shared.ctaActions}>
              <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Project</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
