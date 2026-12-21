import EntranceDoorGuide from "@/components/EntranceDoorGuide";
import Link from "next/link";
import { ProductCard } from "@/components/Cards";
import SiteShell from "@/components/SiteShell";
import { productCategories, productCollections } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import styles from "./products.module.css";

export const metadata = createPageMetadata({
  title: "Entrance Doors in Custom Sizes",
  description:
    "Explore entrance doors by material and configuration. Compare custom size exterior doors, pivot systems, glass, sidelights and double entry doors.",
  keywords: ["entrance doors", "custom size exterior doors", "custom door sizes", "door collections"],
  path: "/products"
});

const customFeatures = [
  { label: "Custom Sizes", text: "Built to your project dimensions." },
  { label: "Custom Finishes", text: "Aluminum, steel, wood-look and custom colors." },
  { label: "Custom Configurations", text: "Pivot, hinged, double doors, sidelights and glass." },
  { label: "Project Support", text: "Drawings, quotations and production support." }
];

const capabilities = [
  {
    number: "01",
    title: "Residential",
    text: "Custom entrance doors for private homes, villas and residential projects.",
    image: "/assets/images/products/residential-custom-entrance-door-project.webp",
    alt: "Residential custom entrance door with ventilation panel at a private home"
  },
  {
    number: "02",
    title: "Commercial",
    text: "Entrance systems for commercial and multi-family projects.",
    image: "/assets/images/products/commercial-fire-rated-entrance-door-project.webp",
    alt: "Commercial fire-rated double entrance doors in a building lobby"
  },
  {
    number: "03",
    title: "Oversized",
    text: "Large-format entrance doors engineered around project dimensions.",
    image: "/assets/images/products/oversized-custom-entrance-door-project.webp",
    alt: "Oversized custom entrance door with sidelight at an architectural project"
  }
];

export default function ProductsPage() {
  return (
    <SiteShell>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" }
        ])}
      />
      <main>
        <div className="container section">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <span className="active">Products</span>
          </nav>
          <h1 className="page-heading">Entrance Doors in Custom Sizes</h1>
          <p style={{ marginTop: "-1.25rem", marginBottom: "2rem", color: "#4b5563", fontSize: "1.0625rem", maxWidth: "40rem" }}>
            Compare entrance doors by material, style and opening arrangement, from modern entrance doors to classic panelled designs, all made to project dimensions. MOQ is 1 door for pivot, double, thermal-break and aluminum designs, 5 doors for a single steel door, 3 for a single armored door, 8 for fire-rated and 5 for ventilation doors.
          </p>
          <div className="grid">
            {productCategories.map((category) => (
              <ProductCard key={category.slug} product={category} href={category.href} />
            ))}
          </div>
          <p style={{ marginTop: "2rem", fontSize: "0.9375rem" }}>
            <Link href="/door-designs" className={styles.inlineLink}>
              View every door design in one grid -&gt;
            </Link>
          </p>
        </div>

        <EntranceDoorGuide topic="products" />

        <section className={styles.sectionBlock}>
          <div className="container">
            <span className={styles.eyebrow}>Door Collections</span>
            <h2 className={styles.heading}>Featured Entrance Door Collections</h2>
            <p className={styles.lead}>
              Curated entrance door collections for residential, multi-family and commercial projects. Each collection
              is built to project dimensions and quoted per specification.
            </p>
            <div className="grid">
              {productCollections.map((collection) => (
                <ProductCard
                  key={collection.slug}
                  product={collection}
                  href={`/products/${collection.slug}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.sectionBlock} ${styles.sectionBlockFirst}`}>
          <div className="container">
            <div className={styles.split}>
              <div className={styles.splitImage}>
                <img
                  width={1200} height={900} src="/assets/images/products/pivot-prime-5893/oversized-pivot-cover-mqqb8sao.webp"
                  alt="Oversized custom pivot entrance door"
                  loading="lazy"
                />
              </div>
              <div>
                <span className={styles.eyebrow}>Custom Built</span>
                <h2 className={styles.heading}>Custom Entrance Doors</h2>
                <p className={styles.lead}>
                  Send us your dimensions, drawings or reference images. We manufacture entrance doors to your
                  project requirements — from standard residential openings to oversized architectural entrances.
                </p>
                <ul className={styles.featureList}>
                  {customFeatures.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}</strong>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/inquiry" className={`${styles.button} ${styles.buttonOutline}`}>Discuss Your Custom Door</Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container">
            <span className={styles.eyebrow}>Project Capabilities</span>
            <h2 className={styles.heading}>Built for Architectural Projects</h2>
            <p className={styles.lead}>
              From single custom entrances to multi-door projects, JMR Habitat manufactures entrance systems for
              residential and commercial applications.
            </p>
            <div className={styles.capabilityGrid}>
              {capabilities.map((item) => (
                <div className={styles.capability} key={item.number}>
                  <div className={styles.capabilityImage}>
                    <img width={1200} height={900} src={item.image} alt={item.alt} loading="lazy" />
                  </div>
                  <span className={styles.capabilityNumber}>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sectionBlock}>
          <div className="container">
            <span className={styles.eyebrow}>Start Your Project</span>
            <h2 className={styles.heading}>Need a Custom Size?</h2>
            <p className={styles.lead}>
              Send us your dimensions, drawing or reference image. We&apos;ll review your requirements and recommend a
              suitable entrance door configuration.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/inquiry" className={`${styles.button} ${styles.buttonPrimary}`}>
                Send Your Project
              </Link>
              <p className={styles.helper}>Drawings, dimensions or reference images are welcome.</p>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
