"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductCard } from "@/components/Cards";
import { productCollections, designSlugFor } from "@/lib/data";
import { collectionIntros, factoryLine, relatedGuides, defaultGuides } from "@/lib/collectionIntros";
import Modal from "@/components/Modal";
import { ProductDetail } from "@/components/ModalContent";
import SiteShell from "@/components/SiteShell";
import styles from "./collection.module.css";

export default function ProductCollectionClient({ collection, specSlot, faqs = [] }) {
  const [selected, setSelected] = useState(null);
  const intro = collectionIntros[collection.slug];

  return (
    <SiteShell>
      <main>
        <div className="container section">
          <nav className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="separator">/</span>
            <Link href="/products">Products</Link>
            <span className="separator">/</span>
            <span className="active">{collection.title}</span>
          </nav>

          <h1 className="page-heading">{collection.h1 ?? collection.title}</h1>
          {intro ? <p style={{ maxWidth: "72ch", lineHeight: 1.7 }}>{intro.definition}</p> : null}
          <div className="grid">
            {collection.items.map((product) => {
              const designSlug = designSlugFor(product);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  href={designSlug ? `/door-designs/${designSlug}` : `/products/${collection.slug}`}
                  onClick={() => setSelected(product)}
                />
              );
            })}
          </div>
          {specSlot}

          {intro ? (
            <section style={{ marginTop: "3rem", maxWidth: "72ch" }}>
              <h2 className="page-heading" style={{ fontSize: "1.5rem" }}>{intro.guideHeading}</h2>
              <ul style={{ lineHeight: 1.7, paddingLeft: "1.25rem" }}>
                {intro.guide.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <p style={{ lineHeight: 1.7 }}>{factoryLine}</p>
              <p style={{ lineHeight: 1.7 }}>
                Before ordering, see <Link href="/guides">entrance door guides</Link> for measuring and
                handing, or <Link href="/inquiry">send your dimensions for a quotation</Link>.
              </p>
            </section>
          ) : null}

          <section style={{ marginTop: "3rem", maxWidth: "72ch" }}>
            <h2 className="page-heading" style={{ fontSize: "1.5rem" }}>Related entrance door guides</h2>
            <ul style={{ lineHeight: 1.9, paddingLeft: "1.25rem" }}>
              {(relatedGuides[collection.slug] ?? defaultGuides).map(([name, href]) => (
                <li key={href}><Link href={href}>{name}</Link></li>
              ))}
            </ul>
          </section>

          {faqs.length > 0 ? (
            <section className={styles.faqSection}>
              <h2 className={styles.faqHeading}>
                {collection.h1 ?? collection.title} FAQ
              </h2>
              <div className={styles.faqList}>
                {faqs.map((item) => (
                  <div className={styles.faqItem} key={item.question}>
                    <h3 className={styles.faqQuestion}>{item.question}</h3>
                    <p className={styles.faqAnswer}>{item.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <section style={{ marginTop: "3.5rem" }}>
            <h2 className="page-heading" style={{ fontSize: "1.5rem", marginBottom: "1.25rem" }}>
              More Door Collections
            </h2>
            <div className="grid">
              {productCollections
                .filter((item) => item.slug !== collection.slug)
                .map((item) => (
                  <ProductCard key={item.slug} product={item} href={`/products/${item.slug}`} />
                ))}
            </div>
          </section>

          <Link href="/products" className="back-link" style={{ marginTop: "3rem" }}>
            <i className="fas fa-arrow-left" /> Back to Products
          </Link>
        </div>
      </main>

      <Modal onClose={() => setSelected(null)}>{selected ? <ProductDetail product={selected} /> : null}</Modal>
    </SiteShell>
  );
}
