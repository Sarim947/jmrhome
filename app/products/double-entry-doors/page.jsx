import EntranceDoorGuide from "@/components/EntranceDoorGuide";
import Link from "next/link";
import { doorDesigns } from "@/lib/data";
import SiteShell from "@/components/SiteShell";
import ProcurementSpec from "@/components/ProcurementSpec";
import SeriesEditorial from "@/components/SeriesEditorial";
import { createPageMetadata } from "@/lib/metadata";
import shared from "../products.module.css";
import styles from "./page.module.css";
import { sizeAttrs } from "@/lib/imageSizes";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, collectionServiceSchema, faqPageSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Double Front Doors & Double Entry Doors in Custom Sizes",
  description:
    "Double front doors and double entry doors (double entrance doors) made to your opening: exterior double doors with equal or unequal leaves, glass options, factory-direct from Wuyi, China since 2012.",
  keywords: ["double front doors", "exterior double doors", "double doors exterior", "double front entry doors", "exterior double front doors", "grand entry doors", "double entrance door", "double entrance doors", "double front doors", "double entry doors", "modern double front doors", "custom double front doors", "double front doors with glass", "unequal double front door"],
  path: "/products/double-entry-doors"
});

const configurations = [
  { title: "Steel Double Front Doors", text: "JMR-3670 offers black double front doors with classical panels and ring knockers. Its steel-core construction, leaf split and overall frame size are specified for the project.", href: "/door-designs/jmr-3670-classic-panelled-steel-front-door" },
  { title: "Double Front Entry Doors", text: "Compare exterior front double doors with equal leaves or an unequal split. Confirm the active leaf, frame size and meeting detail for your entrance." },
  { title: "Unequal Double Doors", text: "A primary entrance door combined with a narrower secondary leaf for project-specific openings." },
  { title: "Double Front Doors with Glass", text: "Glass double front doors can be custom made for your project. Confirm the glazing position, glass build-up and overall frame dimensions on the approved drawing.", href: "/products/front-doors-with-glass-and-sidelights" },
  { title: "Black Double Doors", text: "Black double front doors including the panelled JMR-3670 double assembly and other black door designs.", href: "/products/black-front-doors" }
];

const customizations = [
  { label: "Size", text: "Custom-built to your opening dimensions." },
  { label: "Door Leaves", text: "Equal or project-specific leaf proportions." },
  { label: "Door System", text: "Hinged entrance configurations." },
  { label: "Material", text: "Aluminum or steel systems." },
  { label: "Glass", text: "Integrated glass and sidelight options." },
  { label: "Finish", text: "Wood-look, powder-coated and custom colors." }
];

const catalogImages = {
  "jmr-5801-geometric-double-steel-front-door": "/assets/images/products/jmr-5801/card-01-jmr-5801-studio.webp"
};

const designs = doorDesigns
  .filter((design) => design.collections.includes("double-entry-doors"))
  .map(({ name, img, altText, shortDesc, slug }) => ({ name, img: catalogImages[slug] ?? img, alt: altText, desc: shortDesc, slug }));

const faqs = [
{"question":"What is a double entrance door?","answer":"A double entrance door is an entrance made of two hinged leaves in a single frame, opening at the centre. The leaves can be equal width or unequal, with a wider active leaf for everyday use and a narrower secondary leaf opened for furniture and oversize loads. It is also called double front doors or double entry doors."},
{"question":"What sizes do double entrance doors come in?","answer":"JMR Habitat builds double entrance doors to project dimensions within construction limits: equal-leaf frames up to 2180 x 2500 mm in steel entry construction, 2200 x 3000 mm in steel-core armored and 2300 x 3500 mm in aluminum. Unequal pairs run to 1580-1600 mm overall width depending on construction. Confirm clear passage and leaf split on the project drawing."},
{"question":"How much does a double entrance door cost?","answer":"Prices are quoted per project rather than published, because material, overall size, leaf split, glazing and finish change the build. Send the opening dimensions, material preference and destination country and we quote the complete assembly; double doors start from 1 door, sample lead time 25 days, production 30-45 days."},
{"question":"Is a door with a fixed sidelight the same as an unequal double door?","answer":"No. An unequal double door has a wider active leaf and a narrower opening secondary leaf. A sidelight is fixed glazing beside the opening door. Identify each part of the proposed layout on the drawing."},
{"question":"How should I measure a double entry door opening?","answer":"Send the total structural opening width and height, wall depth and finished floor level. Identify the active leaf, preferred leaf split and required clear passage. Show sidelights and any transom separately. Dimensions on the final quotation refer to the agreed assembly, not an assumed split of the rough opening."},
  {
    question: "Can double front doors be custom sized?",
    answer: "Yes. The complete double-door system can be manufactured around the project opening dimensions."
  },
  {
    question: "Do both doors need to be the same width?",
    answer: "No. Double entry doors can use equal leaves, or a wider primary leaf with a narrower secondary leaf."
  },
  {
    question: "Can I order double front doors with glass?",
    answer: "Yes. We can review a glazed double-door design for your project. Choose where the glass sits, then confirm the glass specification, leaf proportions and overall frame dimensions on the approved drawing."
  },
  {
    question: "What materials are available for double entry doors?",
    answer: "Aluminum and steel systems are available with project-specific finishes and configurations."
  },
  {
    question: "Can you make modern double front doors?",
    answer: "Yes. Compare geometric panels, textured faces and paired pulls, then choose the finish and leaf arrangement for your entrance."
  }
];

const structuredData = [
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Double Front Doors", path: "/products/double-entry-doors" }
  ]),
  collectionServiceSchema({
    name: "Double Front Doors",
    description:
      "Custom double front doors built for wider entrance openings, with project-specific dimensions, materials, finishes and configurations.",
    path: "/products/double-entry-doors"
  }),
  faqPageSchema(faqs)
];

export default function DoubleEntryDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={structuredData} />
      <main>
        {/* SECTION 1 — Hero */}
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Double Front Doors in Custom Sizes</h1>
                <p className={shared.lead}>
                  A double entrance door is a pair of hinged leaves in one frame - also called double front
                  doors or double entry doors. JMR Habitat builds them to your opening in steel and aluminum:
                  equal leaves up to 2300 x 3500 mm, or an unequal split with a wide everyday leaf and a narrow
                  secondary leaf for oversize loads.
                </p>
                <p className={styles.heroAux}>Custom sizes · Aluminum and steel systems · Glass options · Custom finishes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>
                    Send Your Dimensions
                  </Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img
                  width={1251} height={939} src="/assets/images/products/armored/jmr3670.jpg"
                  alt="Black double front entry doors" loading="eager" fetchPriority="high"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — Configurations */}
        <SeriesEditorial series="double-entry-doors" part="anatomy" />
        <section className={styles.sectionTight}>
          <div className="container">
            <span className={shared.eyebrow}>Configurations</span>
            <h2 className={shared.heading}>Double Entry Door Configurations</h2>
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
            <h2 className={shared.heading}>Custom Double Entry Doors</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              Send the total opening width and height, units, wall depth, finished floor level and project country. Include a reference model, active-leaf preference and any glass, sidelight or transom layout. We confirm the frame dimensions and scope of supply on the project drawing.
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
        <EntranceDoorGuide topic="double-entry-doors" />

        <ProcurementSpec series="double-entry-doors" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Designs</span>
            <h2 className={shared.heading}>Double Front Door Designs</h2>
            {designs.length > 0 ? (
              <div className={styles.designGrid}>
                {designs.map((item) => (
                <Link key={item.name} href={`/door-designs/${item.slug}`} className={styles.designCard}>
                    <img className={styles.designImage} {...sizeAttrs(item.img)} src={item.img} alt={item.alt} loading="lazy" />
                    <h3 className={styles.designName}>{item.name}</h3>
                    <p className={styles.designDesc}>{item.desc}</p>
                  </Link>
              ))}
              </div>
            ) : null}
          </div>
        </section>

        {/* SECTION 5 — FAQ */}
        <SeriesEditorial series="double-entry-doors" part="specify" muted />
        <SeriesEditorial series="double-entry-doors" part="install" />
        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Double Front Doors FAQ</h2>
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
            <h2 className={shared.heading}>Have a Double Door Project?</h2>
            <p className={shared.lead}>
              Send us your opening dimensions, drawing or reference image. We&apos;ll review the entrance and recommend a
              suitable double-door configuration.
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
