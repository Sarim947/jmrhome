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
  title: "Black Front Doors | Modern Black Entry Doors in Steel & Aluminum",
  description:
    "Black front doors and black entry doors made to custom sizes: modern black pivot doors, black steel doors, black fluted designs and black doors with glass or sidelights. Exterior black doors from the JMR Habitat entrance door factory.",
  keywords: ["black front door", "black front doors", "black front door with glass", "black front door with sidelights", "modern black front door", "black double front doors", "black front door with sidelights", "black door", "black doors", "black entry doors", "black doors exterior", "black modern front door", "black steel doors", "black pivot door", "black glass front door", "black double doors", "matte black front door"],
  path: "/products/black-front-doors"
});

const models = [
  {
    href: "/door-designs/pz-02-modern-black-aluminum-pivot-front-door",
    src: "/assets/images/products/pz-02/pz-02-modern-black-aluminum-pivot-front-door.webp",
    alt: "PZ-02 modern black front door, matte black aluminum pivot entry door with brushed silver band, grey studio view",
    title: "PZ-02 modern black aluminum pivot front door",
    tags: "black front door, black modern front door, black pivot door, matte black entry door",
    name: "PZ-02 Modern Black Pivot Front Door",
    desc: "A matte black aluminum pivot leaf with one brushed silver band and keypad lock — the modern black front door in a single wide pivot leaf."
  },
  {
    href: "/door-designs/jt-6008-black-fluted-aluminum-front-door",
    src: "/assets/images/products/jt-6008/studio-v1.webp",
    alt: "JT-6008 black aluminum front door with curved fluted grooves and light marble-look accent, grey studio view",
    title: "JT-6008 black fluted aluminum front door",
    tags: "black front door, black aluminum front door, black fluted door, modern black entry door",
    name: "JT-6008 Black Fluted Aluminum Front Door",
    desc: "Curved black fluting wraps a light marble-look accent on this aluminum door, giving it a sculptural, contemporary face."
  },
  {
    href: "/door-designs/j-0555-anthracite-aluminum-front-door-with-sidelight",
    src: "/assets/images/products/hires/j-0555.webp",
    alt: "J-0555 black aluminum front door with diagonal grooves, glass sidelights and long gold pull, studio view",
    title: "J-0555 black aluminum front door with glass sidelights",
    tags: "black front door, black aluminum front door, black door with sidelights, black glass front door, modern black entry door",
    name: "J-0555 Black Aluminum Front Door with Sidelights",
    desc: "A dark anthracite-black aluminum leaf with diagonal grooves, framed by two glass sidelights and a long gold-tone pull."
  },
  {
    href: "/door-designs/ht-03-thermal-break-aluminum-front-door-with-sidelight",
    src: "/assets/images/products/ht-03/studio-v1.webp",
    alt: "HT-03 black thermal break aluminum front door with fixed glass sidelight and gold recessed pull band, grey studio view",
    title: "HT-03 black thermal break front door with sidelight",
    tags: "black front door, black thermal break door, black door with sidelight, black glass front door, insulated black entry door",
    name: "HT-03 Black Thermal-Break Front Door with Sidelight",
    desc: "A dark fluted thermal-break aluminum leaf with a fixed glass sidelight, gold-tone recessed pull band and smart lock."
  },
  {
    href: "/door-designs/j-4244-arched-aluminum-front-door-with-glass",
    src: "/assets/images/products/hires/j-4244.webp",
    alt: "J-4244 black arched aluminum double front door with textured glass lites and panelled lower leaves, grey studio view",
    title: "J-4244 black arched double front door with glass",
    tags: "black front door, black arched front door, black double doors, black glass front door, black aluminum front door",
    name: "J-4244 Black Arched Double Front Door with Glass",
    desc: "A full-arch black aluminum double door with divided textured-look glass lites above classic panelled lower leaves."
  },
  {
    href: "/door-designs/jmr-3670-classic-panelled-steel-front-door",
    src: "/assets/images/products/armored/jmr3670.jpg",
    alt: "JMR-3670 black steel front door with classic panels and ring knockers, deep black exterior door",
    title: "JMR-3670 black steel front door with ring knockers",
    tags: "black steel doors, black front door, classic black door, black double doors",
    name: "JMR-3670 Classic Black Steel Front Door",
    desc: "Deep black panelled steel door with ring knockers, available as a single or double black door assembly."
  }
];

const stylesList = [
  {
    label: "Modern black front doors",
    text: "Flat matte faces, minimal hardware and strong lines. Start with the PZ-02 black pivot leaf, the fluted JT-6008 aluminum door or the diagonal-grooved J-0555 with sidelights.",
    href: "/products/modern-aluminum-front-doors",
    link: "modern front doors and aluminum entry doors"
  },
  {
    label: "Black steel doors",
    text: "Panelled or flush steel leaves in deep black, including the JMR-3670 classic design. Steel construction, core and lock options are confirmed per project.",
    href: "/products/steel-entry-doors",
    link: "steel entry doors"
  },
  {
    label: "Black pivot doors",
    text: "A wide single black leaf turning on floor-and-head pivot hardware, with fixed glass sidelights where the opening allows.",
    href: "/products/pivot-doors",
    link: "pivot doors"
  },
  {
    label: "Black front door with glass",
    text: "Yes — black-framed glass and sidelight configurations can be made, as shown by J-0555, HT-03 and the arched J-4244. They bring daylight to the hall while keeping the dark exterior face; glass type and lite layout are confirmed on the project drawing.",
    href: "/products/front-doors-with-glass-and-sidelights",
    link: "front doors with glass and sidelights"
  },
  {
    label: "Black double doors",
    text: "Equal or unequal black double doors for wide entrances, including the arched glazed J-4244 and the panelled JMR-3670 in a double assembly.",
    href: "/products/double-entry-doors",
    link: "double entry doors"
  }
];

const faqs = [
  { question: "Can I order a black front door with glass or sidelights?", answer: "Yes. A black front door with glass can carry glass lites in the leaf, and a black front door with sidelights adds fixed glazed panels beside it; modern black front doors and black double front doors are also available. Glass type and layout are confirmed on the project drawing." },
  { question: "Are black front doors good for exterior use?", answer: "Yes. These black doors exterior designs are entrance doors built for outside exposure, with powder-coated finishes and exterior hardware confirmed on the project drawing. Tell us the exposure — covered porch, open facade or coastal air — so coating and hardware are specified for it." },
  { question: "Do black doors fade or get hot in the sun?", answer: "A black door front absorbs more solar heat than a pale one, and dark finishes show dust and fading sooner on an unshaded facade. Powder coating is the standard finish here; for a hot, sun-facing entrance consider a covered porch, a thermal-break construction, or a dark charcoal instead of pure black. See our guide on whether metal front doors get hot in summer." },
  { question: "Can I order a black front door in a custom size?", answer: "Yes. Black front doors are made to measured project dimensions — send the structural opening width and height, wall depth and preferred configuration. Common reference sizes such as 36x80 in can be used as a starting point, and the final size is confirmed on the drawing before production." },
  { question: "Black steel or black aluminum front door — which should I choose?", answer: "Black steel doors suit classic panelled designs and steel-core security constructions. Black aluminum doors suit flat modern faces, fluted patterns and large pivot leaves. The right choice follows the design, size and hardware rather than the colour, which is available on both." },
  { question: "Can a black door have glass or sidelights?", answer: "Yes. Black-framed glass configurations can be made: a black glass front door can use glass lites in the leaf or fixed sidelights beside it, with the leaf and frame finished black. Glass type — tempered, Low-E, frosted or laminated — and the lite layout are confirmed for the project before production."  },
  { question: "How long does a black entry door take to make?", answer: "Choosing black from the colour card does not change the schedule: samples take about 25 days excluding transport, and production is typically 30–45 days from deposit and drawing sign-off. A customer-specified special finish can affect lead time." }
];

export default function BlackFrontDoorsPage() {
  return (
    <SiteShell>
      <JsonLd data={[
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: "Black Front Doors", path: "/products/black-front-doors" }
        ]),
        faqPageSchema(faqs),
        itemListSchema({
          name: "Black Front Door Designs",
          description: "Black front door designs in steel and aluminum: modern black pivot, black fluted aluminum, black doors with glass sidelights, black arched double doors and classic black steel doors.",
          items: models.map((model) => ({ name: model.name, url: model.href }))
        }),
        collectionServiceSchema({
          name: "Black Front Doors",
          description: "Custom black front doors and black entry doors in steel and aluminum, including modern black pivot doors, black steel doors and black doors with glass or sidelights.",
          path: "/products/black-front-doors"
        })
      ]} />
      <main>
        <section className={`${shared.sectionBlock} ${shared.sectionBlockFirst}`}>
          <div className="container">
            <div className={shared.split}>
              <div>
                <h1 className={styles.heroTitle}>Black Front Doors</h1>
                <p className={shared.lead}>
                  Black doors for the front entrance, made to custom sizes in steel and aluminum —
                  modern black pivot leaves, black steel panelled doors, and black doors with glass
                  or sidelights, all from one entrance door factory.
                </p>
                <p className={styles.heroAux}>Matte black · Steel &amp; aluminum · Pivot, hinged &amp; double · Custom sizes</p>
                <div className={shared.ctaActions}>
                  <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Dimensions</Link>
                </div>
              </div>
              <div className={shared.splitImage}>
                <img width={1600} height={1200} src="/assets/images/products/pz-02/pz-02-modern-black-aluminum-pivot-front-door.webp" alt="Black front door PZ-02, modern matte black aluminum pivot entry door with silver band" title="Modern black front door PZ-02" data-tags="black front door, black modern front door, black pivot door" loading="eager" fetchPriority="high" />
              </div>
            </div>
          </div>
        </section>

        <section className={shared.sectionBlock}>
          <div className="container">
            <span className={shared.eyebrow}>Black Door Designs</span>
            <h2 className={shared.heading}>Black Entry Doors in Steel and Aluminum</h2>
            <p className={shared.lead} style={{ marginTop: "0.75rem" }}>
              These are the black door designs photographed in our range. Any of them can be drawn to
              your opening, and black or charcoal finishes can also be specified on other designs —
              send the model you like and the finish direction with your inquiry.
            </p>
            <div className={local.modelGrid}>
              {models.map((model) => (
                <Link key={model.href} href={model.href} className={local.modelCard}>
                  <img className={local.modelImage} width={1600} height={1200} src={model.src} alt={model.alt} title={model.title} data-tags={model.tags} loading="lazy" decoding="async" />
                  <h3 className={local.modelName}>{model.name}</h3>
                  <p className={local.modelDesc}>{model.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sectionCompact}>
          <div className="container">
            <span className={shared.eyebrow}>Choose by Style</span>
            <h2 className={shared.heading}>One Colour, Every Entrance Type</h2>
            <ul className={styles.compactFeatureList}>
              {stylesList.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.text} See <Link href={item.href} className={shared.inlineLink}>{item.link}</Link>.</span>
                </li>
              ))}
            </ul>
            <p className={shared.lead} style={{ marginTop: "2rem" }}>
              Finish notes: black is a powder-coated colour-card finish, so it does not add lead time.
              On a sun-facing facade a black door will run hotter than a pale one — read{" "}
              <Link href="/blog/do-metal-front-doors-get-hot-in-summer" className={shared.inlineLink}>do metal front doors get hot in summer</Link>{" "}
              and check reference sizes in{" "}
              <Link href="/blog/standard-front-door-sizes" className={shared.inlineLink}>standard front door sizes</Link>{" "}
              before fixing the opening.
            </p>
          </div>
        </section>

        <ProcurementSpec series="black-front-doors" />

        <section className={shared.sectionBlock}>
          <div className="container">
            <h2 className={shared.heading}>Black Front Doors FAQ</h2>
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
            <h2 className={shared.heading}>Need a Custom Black Front Door?</h2>
            <p className={shared.lead}>Send the opening dimensions, quantity, destination and the black door design you like. We will review the construction, glass, hardware and finish for your project.</p>
            <div className={shared.ctaActions}>
              <Link href="/inquiry" className={`${shared.button} ${shared.buttonPrimary}`}>Send Your Project</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
