import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { doorDesigns, productCategories } from "@/lib/data";
import { cutoutImages } from "@/lib/cutoutImages";
import { metaForDesign } from "@/lib/designIndexMeta";
import { createPageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";
import styles from "./page.module.css";

export const metadata = createPageMetadata({
  title: "Front Door Designs: All Entrance Door Models",
  description:
    "Browse custom front door designs in aluminum and steel. Compare individual pivot, glass, wood-grain and arched entrance models, with dimensions and specifications.",
  path: "/door-designs",
  keywords: ["front door designs", "entrance door designs", "JMR Habitat door models"],
});

/**
 * The index is derived from `doorDesigns`, not from a hand-kept list: a design
 * added anywhere in the data layer shows up here on the next build, and a
 * design removed from the data disappears with it. Nothing on this page needs
 * editing when the range changes.
 */
const indexImages = {
  "j-3662-steel-front-door": { src: "/assets/images/products/cutouts/j-3662-user-corrected.webp", w: 438, h: 948, alt: "J-3662 cream steel front door with arched molding" },
  "sp-02-black-aluminum-front-door-with-glass": { src: "/assets/images/products/sp-02/sp-02-front-product-view.webp", alt: "SP-02 black aluminum front door with three square glass openings" },
  "sp-01-aluminum-front-door-with-sidelights": { src: "/assets/images/products/sp-01/sp-01-product-view.webp", alt: "SP-01 aluminum front door with two glazed sidelights" },
  "j-5843-thermal-break-aluminum-door-with-sidelight": { src: "/assets/images/products/cutouts/fusion-5843.webp", w: 750, h: 1000, alt: "J-5843 wood-look aluminum front door with fluted glass sidelight" },
  "jt-6005-classic-two-panel-steel-front-door": { src: "/assets/images/products/jt-6005/index-jt-6005-white-cropped.webp", w: 726, h: 1600 },
  // Original single-door product view, as on this index before the grey
  // studio card was introduced for the pivot category page.
  "pz-05-modern-pivot-front-door": { src: "/assets/images/products/pz-05/product-view.webp", alt: "PZ-05 radial-pattern pivot entrance door, single leaf" }
};

export default function DoorDesignsIndexPage() {
  const designs = doorDesigns.map((design) => {
    const candidate = cutoutImages[design.slug];
    // A shared model number or similar silhouette does not establish that two
    // products have the same finish, hardware or material. Use only this
    // design's own cutout; otherwise retain its published source photograph.
    // Slugs now carry door keywords after the model code (pz-05-modern-...)
    // while cutout files keep the model code alone (pz-05.webp), so ownership
    // is the model-code prefix, not full-slug equality. The arched design is
    // the one model whose cutout file kept its pre-rename name.
    const cutoutFile = candidate?.src.split("/").pop()?.replace(/\.webp$/, "");
    const cutout = candidate && cutoutFile &&
      (design.slug === cutoutFile ||
        design.slug.startsWith(`${cutoutFile}-`) ||
        (design.slug === "j-3662-steel-front-door" &&
          cutoutFile === "arched-neoclassical-entry"))
      ? candidate
      : null;
    const indexImage = indexImages[design.slug] ?? cutout;
    const meta = metaForDesign(design.slug);

    return {
      slug: design.slug,
      name: design.name,
      // The cutout is the door on transparency, so the grid shows the leaf itself
      // and not the studio wall. A design added elsewhere in the data but not
      // cut yet falls back to its published photo rather than showing a gap.
      img: indexImage?.src ?? design.img,
      imgWidth: indexImage?.w,
      imgHeight: indexImage?.h,
      // The model is the label a customer would quote back to us; `name` mixes
      // "Jmr-2003" and "J-5843" styles, so the normalised model is used.
      model: meta?.model ?? design.name,
      keywords: meta?.keywords ?? [],
      altText: indexImage?.alt ?? design.altText,
      href: `/door-designs/${design.slug}`
    };
  });

  const listItems = designs.map((design) => ({ name: design.name, url: design.href }));

  // How many design pages each collection actually holds. Counted from the same
  // data the grid renders, so a chip can never disagree with the number of cards.
  const collectionOf = new Map(doorDesigns.map((design) => [design.slug, design.collections ?? []]));
  const countFor = (slug) =>
    designs.filter((design) => collectionOf.get(design.slug)?.includes(slug)).length;

  // Only collections that actually hold designs are offered as a shortcut. A
  // typology page can exist with no design tagged into it yet — listing it here
  // with a count of 0 would promise a grid that is empty. It appears by itself
  // the moment a design is tagged into it.
  const categories = productCategories
    .filter((category) => category.href)
    .map((category) => ({ ...category, count: countFor(category.slug) }))
    .filter((category) => category.count > 0);

  return (
    <SiteShell>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "Door Designs", path: "/door-designs" }
          ]),
          itemListSchema({
            name: "JMR Habitat entrance door designs",
            description: "All custom entrance door designs, each linked to its own specification page.",
            items: listItems
          })
        ].filter(Boolean)}
      />
      <main>
        <div className="container section">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <Link href="/products">Products</Link>
            <span className="separator">/</span>
            <span className="active">Door Designs</span>
          </nav>

          <h1 className="page-heading">Front Door Designs: All Entrance Models</h1>
          <p className={styles.intro}>
            Every door in the current range on one page. Open a thumbnail to see how that design is
            built, what it is made to, and which collections it belongs to. MOQ is shown in each
            design's parameters: 1 door for pivot, double, thermal-break and aluminum designs,
            5 doors for a single steel door and 3 for a single armored door.
          </p>
          <p className={styles.count}>
            {designs.length} designs, all made to project dimensions.
          </p>

          <div className={styles.chips} aria-label="Browse by collection">
            {categories.map((category) => (
              <Link key={category.slug} href={category.href} className={styles.chip}>
                {category.title}
                <span className={styles.chipCount}>{category.count}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="container">
          <div className={styles.designGrid}>
            {designs.map((design) => (
              <Link key={design.slug} href={design.href} className={styles.card}>
                <span className={`${styles.thumb} ${design.model === "SP-01" ? styles.sp01Thumb : ""} ${design.model === "JT-02" ? styles.jt02Thumb : ""} ${design.model === "JMR-5801" ? styles.jmr5801Thumb : ""} ${design.model === "JMR-3701" ? styles.jmr3701Thumb : ""}`}>
                  <img
                    src={design.img}
                    alt={design.altText}
                    width={design.imgWidth}
                    height={design.imgHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className={styles.cardBody}>
                  <span className={styles.model}>{design.model}</span>
                  {design.keywords.length ? (
                    <span className={styles.keywords}>{design.keywords.join(" · ")}</span>
                  ) : null}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </SiteShell>
  );
}
