import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import ProductDetailStory from "@/components/ProductDetailStory";
import ProcurementSpec from "@/components/ProcurementSpec";
import ProductImage from "@/components/ProductImage";
import { breadcrumbSchema, faqPageSchema, serviceSchema, productSchema } from "@/lib/schema";
import { absoluteUrl, createPageMetadata } from "@/lib/metadata";
// Same detail-page styles as the door-design pages (e.g. PZ-05): imported, not modified.
import styles from "../../../door-designs/[slug]/page.module.css";

const path = "/products/ventilation-doors/jt-6004-steel-ventilation-door";
const heroImage = "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-grey-studio-card.webp";
const heroAlt =
  "JT-6004 steel ventilation door with vertical door ventilation grille and wood-grain finish, grey studio view";
const heroCaption =
  "JT-6004 steel ventilation door: a vertical door ventilation grille band in a dark wood-grain steel leaf, with an openable panel and removable washable screen mesh.";

export const metadata = createPageMetadata({
  title: "JT-6004 Steel Ventilation Door with Door Ventilation Grille",
  description:
    "JT-6004 steel vented front door in a dark wood-grain finish with a vertical door ventilation grille, openable ventilation panel and removable washable screen mesh. A ventilated door made in custom sizes.",
  keywords: ["JT-6004 ventilation door", "steel ventilation door", "vented front door", "ventilated door", "door ventilation grille", "openable ventilation panel", "removable washable screen mesh"],
  path,
  openGraph: { images: [{ url: absoluteUrl(heroImage), alt: heroAlt }] }
});

const story = {
  name: "JT-6004",
  detailHeading: "A closer look at the JT-6004 ventilation door",
  feature: {
    src: "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-entrance-scene.webp",
    width: 1200,
    height: 1200,
    kind: "photo",
    title: "JT-6004 at the entrance",
    alt: "JT-6004 steel ventilation door with dark wood-grain finish and vertical ventilation grille at a house entrance",
    caption: "The JT-6004 steel ventilation door at a house entrance.",
    description:
      "The wood-grain steel leaf with its vertical door ventilation grille band and smart lock: the grille runs the height of the leaf, so the door reads as one design rather than a door with a vent added on."
  },
  details: [
    {
      src: "/assets/images/products/ventilation/vented-front-door-jt-6004-openable-ventilation-panel-real-photo.webp",
      width: 900,
      height: 1200,
      kind: "photo",
      title: "Openable ventilation panel",
      alt: "Real photo of the openable ventilation panel open on the JT-6004 vented front door with screen mesh behind the grille",
      caption: "Real-photo detail: the openable ventilation panel open, with the screen mesh behind the grille.",
      description:
        "The ventilation panel opens for airflow and for access to the screen mesh behind the grille, while the steel leaf itself stays shut and locked."
    }
  ],
  scene: {
    src: "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-installed.webp",
    width: 1000,
    height: 1532,
    kind: "photo",
    title: "JT-6004 installed",
    alt: "JT-6004 steel ventilation door installed at an entrance with wood-grain finish",
    caption: "Installed entrance view of the JT-6004 steel ventilation door.",
    description:
      "Installed, the JT-6004 works as the main steel entrance door itself, with ventilation built into the leaf — there is no second lightweight screen door in front of it to open and close."
  },
  systems: {
    heading: "A steel leaf with the grille built in",
    intro: "The ventilation is part of the leaf construction: grille band, openable panel and screen mesh.",
    items: [
      {
        title: "Vertical ventilation grille",
        description:
          "A vertical slat band built into the steel leaf is the ventilation area, not an add-on vent, and it runs the height of the leaf."
      },
      {
        title: "Openable panel, washable mesh",
        description:
          "The panel opens for airflow and mesh access. Only the screen mesh is removed for washing; the grille panel stays on the door."
      },
      {
        title: "Smart lock and hardware",
        description:
          "Smart lock, pull handle and hinge options are confirmed on the project drawing, together with the finish and final dimensions."
      }
    ]
  }
};

const highlights = [
  "Ventilation built into the steel leaf — the main entrance door itself, not a separate screen door.",
  "Vertical door ventilation grille band that runs the height of the leaf as one design.",
  "Openable panel for airflow; screen mesh behind it is removable and washable.",
  "Dark wood-grain finish with smart lock, made to measured project dimensions."
];

const details = [
  ["Style", "Steel vented front door with a vertical door ventilation grille band"],
  ["Material / system", "Steel entrance door leaf with ventilation grille and screen mesh"],
  ["MOQ", "5 doors"],
  ["Ventilation", "Openable ventilation panel behind the grille band"],
  ["Screen mesh", "Removable and washable (mesh only)"],
  ["Finish", "Dark wood-grain finish as shown; other project colours by specification"],
  ["Configuration", "Custom-made to measured project dimensions"],
  ["Locking", "Smart lock as shown; handle and hinge options on the project drawing"],
  ["Availability", "Drawn for approval before production"]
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
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Ventilation Doors", path: "/products/ventilation-doors" },
            { name: "JT-6004 Steel Ventilation Door", path }
          ]),
          serviceSchema({
            name: "JT-6004 Steel Ventilation Door",
            description:
              "Steel vented front door with a vertical door ventilation grille, openable ventilation panel and removable washable screen mesh, made in custom sizes.",
            image: heroImage,
            path,
            category: "Ventilation Doors"
          }),
          productSchema({
            name: "JT-6004 Steel Ventilation Door",
            description:
              "Steel vented front door with a vertical door ventilation grille, openable ventilation panel and removable washable screen mesh, made in custom sizes.",
            image: heroImage,
            path,
            model: "JT-6004",
            category: "Steel ventilation door",
            material: "Steel",
            additionalProperty: details
          }),
          ...[story.feature, ...story.details, story.scene].map((photo) => ({
            "@context": "https://schema.org",
            "@type": "ImageObject",
            contentUrl: absoluteUrl(photo.src),
            name: photo.alt,
            caption: photo.caption,
            description: photo.description ?? photo.caption,
            width: photo.width,
            height: photo.height,
            encodingFormat: "image/webp",
            isPartOf: { "@id": absoluteUrl(path) }
          })),
          faqPageSchema(faqs)
        ]}
      />
      <main>
        <section className={styles.hero}>
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="separator">/</span>
              <Link href="/products">Products</Link>
              <span className="separator">/</span>
              <Link href="/products/ventilation-doors">Ventilation Doors</Link>
              <span className="separator">/</span>
              <span className="active">JT-6004</span>
            </nav>

            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}>Ventilation Door · JT-6004</p>
                <h1>JT-6004 Steel Ventilation Door</h1>
                <p className={styles.lead}>
                  A steel vented front door in a dark wood-grain finish. Its vertical door ventilation grille
                  band is the ventilation area: the panel opens for airflow, the screen mesh behind it is
                  removable and washable, and the door stays closed and locked.
                </p>
                <p className={styles.customNote}>
                  Made to measured project dimensions and drawn for approval before production. The finish,
                  smart lock and hardware are confirmed on your project drawing.
                </p>
                <Link href="/inquiry?model=jt-6004" className={styles.cta}>Discuss This Design</Link>
              </div>
              <figure className={`${styles.heroImage} ${styles.photographicHero}`}>
                <ProductImage src={heroImage} alt={heroAlt} width={2400} height={1800} loading="eager" fetchPriority="high" />
                <figcaption>{heroCaption}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <ProductDetailStory story={story} />

        <section className={styles.section}>
          <div className="container">
            <h2>Why this design works</h2>
            <ul className={styles.highlights}>
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.bodyText}>
              Compare the{" "}
              <Link href="/products/ventilation-doors/2130-aluminum-carved-ventilation-door">2130 aluminum carved ventilation door</Link>,
              browse all <Link href="/products/ventilation-doors">ventilation doors</Link> and other{" "}
              <Link href="/products/steel-entry-doors">steel entry doors</Link>, or read{" "}
              <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron">aluminum carved ventilation door vs wrought iron</Link>.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2>Design details</h2>
            <dl className={styles.details}>
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <ProcurementSpec series="ventilation-jt-6004" id="jt-6004-steel-ventilation-front-door" sizeFamily="steel" />

        <section className={styles.section}>
          <div className="container">
            <h2>Frequently asked questions</h2>
            <div className={styles.faqList}>
              {faqs.map((faq) => (
                <details key={faq.question} className={styles.faqItem}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2>Related collections</h2>
            <div className={styles.linkGrid}>
              <Link href="/products/ventilation-doors" className={styles.linkCard}>
                <strong>Ventilation Doors</strong>
                <span>Ventilated front doors with openable panels, door ventilation grilles and removable washable screen mesh.</span>
              </Link>
              <Link href="/products/steel-entry-doors" className={styles.linkCard}>
                <strong>Steel Entry Doors</strong>
                <span>Steel entrance doors in wood-grain, powder-coat and custom finishes, made to project dimensions.</span>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <h2>Related designs</h2>
            <div className={styles.designGrid}>
              <Link href="/products/ventilation-doors/2130-aluminum-carved-ventilation-door" className={styles.designCard}>
                <img
                  src="/assets/images/products/ventilation/ventilation-door-2130-grey-studio-card.webp"
                  alt="2130 aluminum carved ventilation door with geometric openable ventilation panels and screen mesh, grey studio view"
                  width={2400}
                  height={1800}
                  loading="lazy"
                />
                <strong>2130</strong>
                <span>Aluminum carved ventilation door with openable carved panels and removable washable screen mesh.</span>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className="container">
            <h2>Planning an entrance around this design?</h2>
            <p>
              Send the structural opening width and height with units, wall depth, finished floor level,
              project country and preferred finish and hardware. Include this reference model, JT-6004,
              and mark any proposed sidelights or transom on your sketch.
            </p>
            <Link href="/inquiry?model=jt-6004" className={styles.cta}>Start an inquiry</Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
