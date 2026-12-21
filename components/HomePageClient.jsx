"use client";

import Link from "next/link";
import { useState } from "react";
import { BlogCard, DailyCard, ProductCard } from "@/components/Cards";
import Modal from "@/components/Modal";
import { DailyModalContent, ProductSummary } from "@/components/ModalContent";
import SiteShell from "@/components/SiteShell";
import CustomerReviews from "@/components/CustomerReviews";
import ProjectCases from "@/components/ProjectCases";
import { blogPosts, dailyWorks, designSlugFor, featuredProducts, projectCases } from "@/lib/data";

function getDailyWorkTime(work) {
  const [year, month, day] = String(work.date)
    .split("-")
    .map((part) => Number.parseInt(part, 10));

  return new Date(year || 0, (month || 1) - 1, day || 1).getTime();
}

const latestDailyWorks = [...dailyWorks]
  .sort((current, next) => getDailyWorkTime(next) - getDailyWorkTime(current))
  .slice(0, 4);

function getBlogPostTime(post) {
  const [year, month, day] = String(post.date)
    .split("-")
    .map((part) => Number.parseInt(part, 10));

  return new Date(year || 0, (month || 1) - 1, day || 1).getTime();
}

const latestBlogPosts = blogPosts.filter((post) => post.section !== "guides")
  .sort((current, next) => getBlogPostTime(next) - getBlogPostTime(current))
  .slice(0, 3);

export default function HomePageClient() {
  const [modal, setModal] = useState(null);

  return (
    <SiteShell>
      <main>
        <section className="section">
          <div className="hero">
            <div className="container">
              <p className="eyebrow">JMR HABITAT — ENTRANCE DOOR MANUFACTURER</p>
              <h1>JMR Habitat Custom Front Doors</h1>
              <h2>Custom Front Doors for Modern Architecture</h2>
              <p>JMR Habitat makes custom front doors in aluminum and steel, with pivot, hinged, glass and sidelight configurations. Each entrance is built to your project dimensions, finish and hardware.</p>
              <div className="hero-img" style={{ height: 400 }}>
                <picture>
                  {/* Mobile hero box is ~364x400 (cover-cropped center), so serve
                      a center-cropped variant instead of the full 1950px image. */}
                  <source
                    media="(max-width: 640px)"
                    srcSet="/assets/images/hero/hero-main-mobile-546.webp 546w, /assets/images/hero/hero-main-mobile.webp 728w"
                    sizes="calc(100vw - 48px)"
                  />
                  <img
                    width={1950} height={800} src="/assets/images/hero/hero-main.webp"
                    srcSet="/assets/images/hero/hero-main-960.webp 960w, /assets/images/hero/hero-main-1280.webp 1280w, /assets/images/hero/hero-main.webp 1950w"
                    sizes="(max-width: 1148px) calc(100vw - 48px), 1100px"
                    alt="JMR Habitat custom pivot entrance door on a modern architectural villa"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </picture>
              </div>
            </div>
          </div>

          <div className="container">
            <h2>Featured Custom Front Door Designs</h2>
            <p>Explore <Link href="/products/pivot-doors">custom pivot doors</Link>, <Link href="/products/front-doors-with-glass-and-sidelights">front doors with sidelights</Link> and <Link href="/products/arched-front-doors">custom arched front doors</Link>, or compare all <Link href="/products">entrance door configurations</Link>.</p>
            <div className="grid">
              {featuredProducts.map((product) => {
                const designSlug = designSlugFor(product);
                return (
                  <ProductCard
                    key={product.id}
                    product={product}
                    href={designSlug ? `/door-designs/${designSlug}` : product.href ?? "/products"}
                    onClick={() => setModal({ type: "product", item: product })}
                  />
                );
              })}
            </div>
            <Link href="/products" className="back-link" style={{ marginTop: "1.5rem" }}>
              <i className="fas fa-arrow-right" /> View All Products
            </Link>
          </div>

          <div className="container" style={{ marginTop: "3rem" }}>
            <h2>Latest from Daily Works</h2>
            <div className="daily-grid">
              {latestDailyWorks.map((work) => (
                <DailyCard key={work.id} work={work} onClick={() => setModal({ type: "daily", item: work })} />
              ))}
            </div>
            <Link href="/daily" className="back-link" style={{ marginTop: "1.5rem" }}>
              <i className="fas fa-arrow-right" /> View All Daily Works
            </Link>
          </div>
          <div className="container" style={{ marginTop: "3rem" }}>
            <h2>About JMR Habitat</h2>
            <p>JMR Habitat is the entrance door brand of Jinhua Jumeirah Smart Home Co., Ltd. in Wuyi, Jinhua, Zhejiang, China. Since 2012 our factory has built custom steel, aluminum, armored and pivot entrance doors for projects in 30+ countries.</p>
            <Link href="/about" className="back-link"><i className="fas fa-arrow-right" /> About JMR Habitat</Link>
          </div>
          <CustomerReviews />
          <ProjectCases cases={projectCases} />

          <div className="container" style={{ marginTop: "3rem" }}>
            <h2>From Our Blog</h2>
            <div className="grid">
              {latestBlogPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            <Link href="/blog" className="back-link" style={{ marginTop: "1.5rem" }}>
              <i className="fas fa-arrow-right" /> View All Blog Posts
            </Link>
          </div>
        </section>
      </main>

      {modal && (
  <Modal onClose={() => setModal(null)}>
    {modal.type === "product" ? (
      <ProductSummary product={modal.item} />
    ) : null}

    {modal.type === "daily" ? (
      <DailyModalContent work={modal.item} />
    ) : null}
  </Modal>
)}
    </SiteShell>
  );
}
