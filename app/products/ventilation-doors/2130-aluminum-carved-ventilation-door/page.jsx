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

const path = "/products/ventilation-doors/2130-aluminum-carved-ventilation-door";
const heroImage = "/assets/images/products/ventilation/ventilation-door-2130-grey-studio-card.webp";
const heroAlt =
  "2130 aluminum carved ventilation door with geometric openable ventilation panels and screen mesh, grey studio view";
const heroCaption =
  "2130 aluminum carved ventilation door: geometric carved panels open for airflow, with removable washable screen mesh behind them.";

export const metadata = createPageMetadata({
  title: "2130 Aluminum Carved Ventilation Door with Washable Screen Mesh",
  description:
    "2130 ventilated front door with a steel leaf and geometric aluminum carved ventilation panels, openable panels and removable washable screen mesh. A door with ventilation that stays closed and locked, made in custom sizes.",
  keywords: ["2130 ventilation door", "aluminum carved ventilation door", "ventilated front door", "door with ventilation", "aluminum carved ventilation panel", "openable ventilation panel", "removable washable screen mesh"],
  path,
  openGraph: { images: [{ url: absoluteUrl(heroImage), alt: heroAlt }] }
});

const story = {
  name: "2130",
  detailHeading: "A closer look at the 2130 ventilation door",
  feature: {
    src: "/assets/images/products/ventilation/aluminum-carved-ventilation-door-2130-porch-installed.webp",
    width: 1600,
    height: 1600,
    kind: "photo",
    title: "Installed at the porch",
    alt: "2130 aluminum carved ventilation door installed at a house porch with geometric ventilation panels",
    caption: "The 2130 ventilated front door installed at a house porch.",
    description:
      "The ventilated front door in place: air moves through the screened carved panels while the entrance itself stays closed and locked, so the porch gets airflow without an open doorway."
  },
  details: [
    {
      src: "/assets/images/products/ventilation/aluminum-carved-ventilation-door-2130-factory-finished.webp",
      width: 1098,
      height: 1376,
      kind: "workshop",
      title: "Finished door in the factory",
      alt: "Finished 2130 ventilation door photographed in the factory before packing",
      caption: "The 2130 ventilation door after finishing, before packing and shipment.",
      description:
        "The finished leaf shows how the geometric carved panels sit within the dark entrance door leaf as one composition, rather than as a vent added afterwards."
    },
    {
      src: "/assets/images/products/ventilation/aluminum-carved-ventilation-panel-2130-detail.webp",
      width: 700,
      height: 700,
      kind: "product",
      title: "Aluminum carved panel detail",
      alt: "Close-up of the geometric aluminum carved ventilation panel pattern on door 2130",
      caption: "Close-up of the geometric aluminum carved ventilation panel pattern.",
      description:
        "Aluminum carving is fine and repeats accurately across the ventilation panels, and the pattern can be customized freely to your drawing instead of only the geometric design shown here."
    }
  ],
  scene: {
    src: "/assets/images/products/ventilation/removable-washable-screen-mesh-2130-ventilation-door.webp",
    width: 750,
    height: 750,
    kind: "product",
    title: "Removable washable screen mesh",
    alt: "Removable washable screen mesh detail behind the carved ventilation panel of door 2130",
    caption: "The screen mesh behind the carved ventilation panel.",
    description:
      "Behind the carved panel sits the screen mesh — the part you remove, wash, dry and refit. Only the mesh comes out for cleaning; the carved panel stays on the door."
  },
  systems: {
    heading: "Openable carved panels over a washable screen",
    intro: "The ventilation is built into the leaf in three layers: carved panel, openable section and screen mesh.",
    items: [
      {
        title: "Openable ventilation panels",
        description:
          "The carved panels open for airflow and for access to the screen mesh behind them, while the door leaf itself remains shut and locked."
      },
      {
        title: "Removable washable screen mesh",
        description:
          "Only the mesh is removed for washing, then dried and refitted. The aluminum carved panel is part of the door and is not taken off."
      },
      {
        title: "Custom pattern and hardware",
        description:
          "Carved aluminum patterns can follow your drawing. Pull handle, smart lock and hinge options are confirmed on the project drawing before production."
      }
    ]
  }
};

const highlights = [
  "Airflow with the entrance closed and locked — no separate screen door to open and close.",
  "Geometric aluminum carved ventilation panels that open for air and for mesh access.",
  "Screen mesh is removable and washable; only the mesh comes out, not the panel.",
  "Fine carved patterns, customizable freely, and usually cheaper than wrought iron."
];

const details = [
  ["Style", "Geometric aluminum carved ventilation panels in a dark entrance door leaf"],
  ["Material / system", "Steel door leaf with aluminum carved ventilation panels and screen mesh"],
  ["MOQ", "5 doors"],
  ["Ventilation", "Openable ventilation panels for airflow"],
  ["Screen mesh", "Removable and washable (mesh only)"],
  ["Panel pattern", "Fine carved aluminum, customizable to your drawing"],
  ["Finish", "Dark powder-coated finish as shown; other project colours by specification"],
  ["Configuration", "Custom-made to measured project dimensions"],
  ["Hardware", "Pull handle, smart lock and hinge options confirmed on the project drawing"]
];

const faqs = [
  { question: "How does the 2130 ventilation door let air in while staying locked?", answer: "The carved panels in the leaf are screened openings. With the openable ventilation panels open, air passes through the screen mesh while the door leaf itself remains shut and locked — airflow without an open doorway and without a separate screen door." },
  { question: "What part of the 2130 door is removable for washing?", answer: "Only the screen mesh. Open the ventilation panel, take the mesh out, wash and dry it, then refit it. The aluminum carved panel itself is part of the door and is not removed." },
  { question: "Can the carved panel pattern on the 2130 be customized?", answer: "Yes. Aluminum carving is fine and patterns can be customized freely, so the ventilation panel pattern can follow your drawing rather than only the geometric design shown here." },
  { question: "Is the 2130 a wrought iron door?", answer: "No — the 2130 itself is a steel door leaf with aluminum carved ventilation panels, which are finer than wrought iron's raised, rustic relief and can be patterned freely; an aluminum carved ventilation door is also usually at a lower cost than wrought iron. JMR makes wrought iron doors as well, so if you prefer the raised, rustic forged look, that can be made to your project drawing instead." },
  { question: "What do you need to quote the 2130 ventilation door?", answer: "Opening dimensions, quantity, destination, preferred finish and panel pattern, plus any handle or lock requirements. Photos or drawings of the entrance also help." }
];

export default function VentilationDoor2130Page() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Ventilation Doors", path: "/products/ventilation-doors" },
            { name: "2130 Aluminum Carved Ventilation Door", path }
          ]),
          serviceSchema({
            name: "2130 Aluminum Carved Ventilation Door",
            description:
              "Ventilated front door with geometric aluminum carved ventilation panels, openable panels and removable washable screen mesh, made in custom sizes.",
            image: heroImage,
            path,
            category: "Ventilation Doors"
          }),
          productSchema({
            name: "2130 Aluminum Carved Ventilation Door",
            description:
              "Ventilated front door with geometric aluminum carved ventilation panels, openable panels and removable washable screen mesh, made in custom sizes.",
            image: heroImage,
            path,
            model: "2130",
            category: "Aluminum carved ventilation door",
            material: "Steel door leaf with aluminum carved ventilation panels and screen mesh",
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
              <span className="active">2130</span>
            </nav>

            <div className={styles.heroGrid}>
              <div>
                <p className={styles.eyebrow}>Ventilation Door · 2130</p>
                <h1>2130 Aluminum Carved Ventilation Door</h1>
                <p className={styles.lead}>
                  A ventilated front door with geometric aluminum carved ventilation panels. The panels open
                  for airflow, the screen mesh behind them is removable and washable, and the entrance stays
                  closed and locked while air moves through.
                </p>
                <p className={styles.customNote}>
                  Made to measured project dimensions and drawn for approval before production. The carved
                  panel pattern, finish and hardware are confirmed on your project drawing.
                </p>
                <Link href="/inquiry?model=2130" className={styles.cta}>Discuss This Design</Link>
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
              <Link href="/products/ventilation-doors/jt-6004-steel-ventilation-door">JT-6004 steel ventilation door</Link>,
              read{" "}
              <Link href="/blog/aluminum-carved-ventilation-door-vs-wrought-iron">aluminum carved ventilation door vs wrought iron</Link>{" "}
              or browse all <Link href="/products/ventilation-doors">ventilation doors</Link> and{" "}
              <Link href="/products/steel-entry-doors">steel entry doors</Link>.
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

        <ProcurementSpec series="ventilation-2130" id="2130" />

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
              <Link href="/products/ventilation-doors/jt-6004-steel-ventilation-door" className={styles.designCard}>
                <img
                  src="/assets/images/products/ventilation/steel-ventilation-door-jt-6004-grey-studio-card.webp"
                  alt="JT-6004 steel ventilation door with vertical door ventilation grille and wood-grain finish, grey studio view"
                  width={2400}
                  height={1800}
                  loading="lazy"
                />
                <strong>JT-6004</strong>
                <span>Steel ventilation door with a vertical door ventilation grille, openable panel and washable screen mesh.</span>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.ctaSection}>
          <div className="container">
            <h2>Planning an entrance around this design?</h2>
            <p>
              Send the structural opening width and height with units, wall depth, finished floor level,
              project country and preferred finish and panel pattern. Include this reference model, 2130,
              and mark any proposed sidelights or transom on your sketch.
            </p>
            <Link href="/inquiry?model=2130" className={styles.cta}>Start an inquiry</Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
