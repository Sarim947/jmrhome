import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import ProcurementSpec from "@/components/ProcurementSpec";
import { breadcrumbSchema, collectionServiceSchema, faqPageSchema, itemListSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/metadata";
import shared from "../products.module.css";
import styles from "../modern-aluminum-front-doors/page.module.css";
import local from "./page.module.css";

export const metadata = createPageMetadata({
  title: "Ventilation Doors with Removable Washable Screen Mesh",
  description:
    "Ventilation doors and ventilated front doors with openable panels, a door ventilation grille and removable washable screen mesh. Explore the 2130 steel-leaf ventilation door with aluminum carved panels and the JT-6004 steel vented front door in custom sizes.",
  keywords: ["ventilation doors", "ventilation door", "ventilated door", "ventilated doors", "door with ventilation", "vented front door", "door ventilation grille", "aluminum carved ventilation panel", "carved front door", "removable washable screen mesh", "openable ventilation panel"],
  path: "/products/ventilation-doors"
});

const models = [
  {
    href: "/products/ventilation-doors/2130-aluminum-carved-ventilation-door",
    src: "/assets/images/products/ventilation/ventilation-door-2130-grey-studio-card.webp",
    alt: "2130 steel ventilation door with geometric aluminum carved openable ventilation panels and screen mesh, grey studio view",
    name: "2130 Aluminum Carved Ventilation Door",
    desc: "Geometric aluminum carved ventilation panels in a dark entrance door leaf — openable panels with removable washable screen mesh behind them."
  },
  {
    href: "/products/ventilation-doors/jt-6004-steel-ventilation-door",
    src: "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-grey-studio-card.webp",
    alt: "JT-6004 steel ventilation door with vertical door ventilation grille and wood-grain finish, grey studio view",
    name: "JT-6004 Steel Ventilation Door",
    desc: "Wood-grain steel vented front door with a vertical door ventilation grille band, openable panel and removable washable screen mesh."
  }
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
  { question: "Aluminum carved ventilation panel or wrought iron — what is the difference?", answer: "JMR makes both. Wrought iron gives a raised, three-dimensional relief with a rustic, rugged character. Aluminum carving is finer, patterns can be customized freely, and an aluminum carved ventilation door is usually at a lower cost than wrought iron. Our ventilation doors use carved aluminum panels or steel grilles, and wrought iron designs can be made to the project drawing." },
  { question: "Can I have a front door with vented sidelights?", answer: "In the 2130 and JT-6004 designs the ventilation is built into the door leaf itself. If your entrance has sidelights, send the measured drawing and we will confirm how the ventilated door leaf and sidelight configuration work together for your project." },
  { question: "Can a ventilation front door be made to custom sizes?", answer: "Yes. Send the measured opening width and height, the preferred panel or grille pattern and finish, and the hardware requirements. The door is drawn for approval before production." },
  { question: "What information is needed for a quotation?", answer: "Opening dimensions, quantity, destination, preferred finish, panel pattern and any handle or lock requirements. Photos or drawings of the entrance also help." }
];

export default function VentilationDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Ventilation Doors", path: "/products/ventilation-doors" }
        ]),
        faqPageSchema(faqs),
        itemListSchema({
          name: "Ventilation Door Designs",
          description: "Ventilated front door designs with openable ventilation panels and removable washable screen mesh.",
          items: models.map((model) => ({ name: model.name, url: model.href }))
        }),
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
            <span className={shared.eyebrow}>Ventilation Door Designs</span>
            <h2 className={shared.heading}>Choose Your Ventilated Front Door</h2>
            <div className={local.modelGrid}>
              {models.map((model) => (
                <Link key={model.href} href={model.href} className={local.modelCard}>
                  <img className={local.modelImage} width={2400} height={1800} src={model.src} alt={model.alt} loading="lazy" />
                  <h3 className={local.modelName}>{model.name}</h3>
                  <p className={local.modelDesc}>{model.desc}</p>
                </Link>
              ))}
            </div>
            <p className={shared.lead} style={{ marginTop: "2rem" }}>
              Read <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron" className={shared.inlineLink}>aluminum carved ventilation door vs wrought iron</Link>, compare other <Link href="/products/steel-entry-doors" className={shared.inlineLink}>steel entry doors</Link>,
              browse <Link href="/products/front-doors-with-glass-and-sidelights" className={shared.inlineLink}>front doors with sidelights</Link> or
              see <Link href="/products/front-doors-with-glass-and-sidelights" className={shared.inlineLink}>front doors with glass</Link> if
              daylight rather than ventilation is the priority.
            </p>
          </div>
        </section>

        <ProcurementSpec series="ventilation-doors" />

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
