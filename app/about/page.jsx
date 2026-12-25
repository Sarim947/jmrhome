import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import { absoluteUrl, createPageMetadata, siteUrl } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import styles from "./about.module.css";
import photoSizes from "./factoryPhotoSizes.json";

const base = "/assets/images/about/factory-2026/";
// Exact factory coordinates supplied by the owner; no street-name geocoding.
const factoryCoordinates = "28.96205231046018,119.83777883823241";
const factoryMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(factoryCoordinates)}`;
const factoryMapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(factoryCoordinates)}&output=embed&hl=en&z=17`;
const pageTitle = "About JMR Habitat | Custom Entrance Door Manufacturer";
const pageDescription = "Discover JMR Habitat, a custom entrance door manufacturer in Wuyi, China. Explore our steel and aluminum doors, craftsmanship and approach to your project.";
const heroPhoto = `${base}wuyi-door-factory-aerial.webp`;
const heroPhotoAlt = "Aerial view of JMR Habitat's production buildings in Wuyi, Zhejiang, China";
const heroDimensions = photoSizes["wuyi-door-factory-aerial"];
export const metadata = createPageMetadata({
  title: pageTitle,
  absoluteTitle: true,
  description: pageDescription,
  keywords: ["JMR Habitat", "custom entrance door manufacturer", "custom door factory", "architectural door manufacturer"],
  path: "/about",
  image: heroPhoto,
  imageAlt: heroPhotoAlt,
  openGraph: {
    images: [{ url: absoluteUrl(heroPhoto), ...heroDimensions, alt: heroPhotoAlt }]
  }
});

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": absoluteUrl("/about#webpage"),
  url: absoluteUrl("/about"),
  name: pageTitle,
  description: pageDescription,
  inLanguage: "en",
  isPartOf: { "@id": `${siteUrl}/#website` },
  mainEntity: { "@id": `${siteUrl}/#organization` },
  publisher: { "@id": `${siteUrl}/#organization` },
  primaryImageOfPage: {
    "@type": "ImageObject",
    contentUrl: absoluteUrl(heroPhoto),
    caption: heroPhotoAlt,
    ...heroDimensions
  }
};

function Photo({ name, alt, eager = false, sizes = "(max-width: 700px) 100vw, 50vw", ...props }) {
  const { width, height } = photoSizes[name];
  return <img src={`${base}${name}.webp`} srcSet={`${base}${name}-640.webp 640w, ${base}${name}.webp ${width}w`} sizes={sizes} width={width} height={height} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" {...props} />;
}

const processes = [
  { name: "metal-sheet-laser-cutting", title: "Sheet cutting", alt: "Laser cutting head working on metal sheet in the JMR Habitat door workshop", text: "Metal sheets are cut into components for the specified door design." },
  { name: "door-panel-press-brake", title: "Panel forming", alt: "Operator forming a door panel on a press brake in the factory", text: "Cut panels are formed on the press brake before the next production stage." },
  { name: "aluminum-profile-machining", title: "Profile machining", alt: "Aluminum profile positioned on machining equipment at the JMR Habitat factory", text: "Aluminum profiles are machined for the selected frame and hardware configuration." },
  { name: "robotic-frame-welding", title: "Frame welding", alt: "Robotic welding arm joining a metal frame in the door production workshop", text: "Welding brings the metal frame components together before further assembly." },
  { name: "door-leaf-assembly-bench", title: "Door assembly", alt: "Worker assembling a door leaf on a clamped workbench beside stacked door panels", text: "The door leaf is assembled at the workbench, with components fitted to the chosen construction." },
  { name: "door-panel-hand-finishing", title: "Hand finishing", alt: "Worker carefully finishing decorative moulding on a light-coloured door panel", text: "Panel edges and decorative mouldings are finished by hand." }
];

const packing = [
  { name: "wood-crate-preparation", title: "Wooden packaging", alt: "Worker fastening the wooden packaging around a door before dispatch", text: "Wooden packaging is prepared around the door." },
  { name: "crated-doors-ready-for-dispatch", title: "Protected for transit", alt: "Closed wooden door crates with reinforced corners and strapping in the factory", text: "Closed crates protect the doors during handling and transport." },
  { name: "forklift-handling-crated-doors", title: "Dispatch", alt: "Forklift moving a stack of crated doors inside the factory dispatch area", text: "Packed orders are moved through the dispatch area." }
];

export default function AboutPage() {
  return <SiteShell><JsonLd data={aboutPageSchema} /><main className={styles.page}>
    <section className={styles.hero} aria-labelledby="about-heading">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>About JMR Habitat · Wuyi, China</p>
          <h1 id="about-heading">About<br />JMR Habitat</h1>
          <p className={styles.lead}>Entrance doors, considered in every detail.</p>
          <p>JMR Habitat is a custom entrance door manufacturer based in Wuyi, Zhejiang, China. Our steel, aluminum, armored and pivot doors bring proportion, finish and everyday function together for homeowners, architects and project partners.</p>
          <div className={styles.actions}>
            <a href="#inside-factory" className={styles.primaryAction}>Discover our approach <span aria-hidden="true">↓</span></a>
            <Link href="/inquiry" className={styles.textLink}>Discuss your project <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <figure className={styles.heroPhoto}>
          <Photo name="wuyi-door-factory-aerial" alt={heroPhotoAlt} eager />
          <figcaption><span>JMR Habitat · Wuyi</span><span>Wuyi · Zhejiang · China</span></figcaption>
        </figure>
      </div>
      <dl className={`container ${styles.stats}`}>
        <div><dt>Since</dt><dd>2012<small>Manufacturing experience</small></dd></div>
        <div><dt>Factory area</dt><dd>15,000 <span>m²</span><small>Space for production</small></dd></div>
        <div><dt>Team</dt><dd>300<span>+</span><small>People behind the work</small></dd></div>
        <div><dt>Projects in</dt><dd>30<span>+</span><small>Countries served</small></dd></div>
      </dl>
    </section>

    <nav className={`container ${styles.jumpNav}`} aria-label="Discover JMR Habitat">
      <span>A closer look</span><a href="#inside-factory">The workshop</a><a href="#production">Making your door</a><a href="#packing">Packing & dispatch</a><a href="#visit">Visit & contact</a>
    </nav>

    <section id="inside-factory" className={styles.section} aria-labelledby="inside-heading">
      <div className="container">
        <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>01 / Our setting</p><h2 id="inside-heading">Our Wuyi<br />workshop.</h2></div><p>Our work begins with the relationship between an entrance and its surroundings. In Wuyi, material preparation, machining and assembly bring a chosen design into physical form.</p></header>
        <figure className={styles.workshopPhoto}><Photo name="door-factory-workshop-overview" alt="Wide view of JMR Habitat's production workshop with machining equipment, workbenches and metal components" sizes="100vw" /><figcaption><span>The Wuyi workshop</span><span>Machining equipment, workstations and material handling</span></figcaption></figure>
      </div>
    </section>

    <section id="production" className={`${styles.section} ${styles.tinted}`} aria-labelledby="production-heading">
      <div className="container">
        <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>02 / Materials & craft</p><h2 id="production-heading">Materials &<br />craftsmanship.</h2></div><p>Steel and aluminum call for different processes. Cutting, forming and machining establish the structure; assembly and hand finishing bring the details together.</p></header>
        <div className={styles.processGrid}>{processes.map((item, index) => <figure className={styles.processCard} key={item.name}>
          <Photo name={item.name} alt={item.alt} sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" />
          <figcaption><div><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3></div><p>{item.text}</p></figcaption>
        </figure>)}</div>
      </div>
    </section>

    <section className={styles.section} aria-labelledby="assembly-heading">
      <div className={`container ${styles.split}`}>
        <figure className={styles.assemblyPhoto}><Photo name="assembled-glazed-entrance-doors" alt="Row of assembled dark entrance doors with glass panels and fitted handles on the factory production line" /><figcaption>Assembled entrance doors on the production line</figcaption></figure>
        <div className={styles.splitCopy}><p className={styles.eyebrow}>The complete entrance</p><h2 id="assembly-heading">Designed<br />as a whole.</h2><p>The frame, leaf, glass and hardware need to work together. We confirm your opening dimensions, configuration, finish and hardware before production.</p><ol className={styles.checkList}>
          <li><strong>Agree the specification</strong><span>Confirm the door type, size, opening direction and chosen details.</span></li>
          <li><strong>Approve the drawing</strong><span>Check the configuration with your installer before signing off.</span></li>
          <li><strong>Review before shipment</strong><span>We send finished-door photos and video for confirmation before packing.</span></li>
        </ol><Link href="/blog/how-to-audit-an-oem-entry-door-manufacturer-in-china" className={styles.textLink}>What to check when choosing a manufacturer <span aria-hidden="true">↗</span></Link></div>
      </div>
    </section>

    <section id="packing" className={`${styles.section} ${styles.tinted}`} aria-labelledby="packing-heading"><div className="container">
      <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>03 / From Wuyi to your project</p><h2 id="packing-heading">Ready for<br />the journey.</h2></div><p>The finished entrance is only part of the story. Wooden packaging and coordinated handling help protect the door as it travels from the workshop to your project.</p></header>
      <div className={styles.packingGrid}>{packing.map(item => <figure className={styles.packingCard} key={item.name}><Photo name={item.name} alt={item.alt} sizes="(max-width: 700px) 100vw, 33vw" /><figcaption><h3>{item.title}</h3><p>{item.text}</p></figcaption></figure>)}</div>
      <Link href="/blog/custom-front-door-lead-time" className={styles.textLink}>Drawing, production & shipping time <span aria-hidden="true">↗</span></Link>
    </div></section>

    <section className={styles.section} aria-labelledby="showroom-heading"><div className="container">
      <header className={styles.sectionHeader}><div><p className={styles.eyebrow}>04 / The showroom</p><h2 id="showroom-heading">Experience<br />the details.</h2></div><p>See how proportions, textures and hardware work together at full scale. The showroom is a place to explore finishes and find a direction for your own entrance.</p></header>
      <div className={styles.showroomGrid}><figure><Photo name="entrance-door-showroom" alt="JMR Habitat showroom displaying full-size wood-look and dark entrance door designs" /><figcaption>Full-size entrance designs and finishes</figcaption></figure><figure><Photo name="door-finishes-showroom" alt="Door showroom with different finishes and a hardware sample display beside a meeting table" /><figcaption>Door finishes and hardware references</figcaption></figure></div>
      <div className={styles.categoryLinks}><span>Explore the collection</span><Link href="/products/modern-aluminum-front-doors">Aluminum entrance doors ↗</Link><Link href="/products/steel-entry-doors">Steel entry doors ↗</Link><Link href="/products/pivot-doors">Pivot entrance doors ↗</Link><Link href="/door-designs">All door designs ↗</Link></div>
    </div></section>

    <section id="visit" className={`${styles.section} ${styles.contactSection}`} aria-labelledby="visit-heading"><div className={`container ${styles.contactGrid}`}>
      <div><p className={styles.eyebrow}>Your next entrance</p><h2 id="visit-heading">Let's talk about<br />your entrance.</h2><p>Planning a project or a factory visit? Send us your preferred model, opening dimensions and project destination so we can prepare for the conversation.</p><Link href="/inquiry" className={styles.primaryAction}>Start a conversation <span aria-hidden="true">↗</span></Link></div>
      <dl className={styles.companyDetails}><div><dt>Company</dt><dd>Jinhua Jumeirah Smart Home Co., Ltd.<span>JMR Habitat · Entrance door manufacturer</span></dd></div><div><dt>Factory address</dt><dd>No. 3 Yulan Road, Wuyi, Jinhua, Zhejiang, China 321200</dd></div><div><dt>Contact</dt><dd><a href="mailto:info@jmrhabitat.com">info@jmrhabitat.com</a><a href="https://wa.me/8618767505685" target="_blank" rel="noopener noreferrer">WhatsApp: +86 187 6750 5685 ↗</a></dd></div><div><dt>Production</dt><dd>About 2,000 custom doors per month<span>Lead time and order quantity are confirmed for your chosen series.</span></dd></div><div><dt>Quality system</dt><dd>ISO 9001 & ISO 45001 certified<span><Link href="/entrance-door-certificates">View our certificates ↗</Link></span></dd></div></dl>
      <div className={styles.mapPanel}>
        <div className={styles.mapHeader}>
          <div><p className={styles.eyebrow}>Visit JMR Habitat</p><h3>Find us in Wuyi, Zhejiang</h3><p>No. 3 Yulan Road, Wuyi, Jinhua, Zhejiang, China 321200</p></div>
          <a href={factoryMapUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>Open in Google Maps <span aria-hidden="true">↗</span></a>
        </div>
        <iframe src={factoryMapEmbed} title="Interactive Google Map showing the JMR Habitat factory location in Wuyi, Zhejiang, China" width="1200" height="420" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        <p className={styles.mapNote}>Planning a visit? Contact us in advance to confirm your arrival and the factory entrance.</p>
      </div>
    </div></section>
  </main></SiteShell>;
}
