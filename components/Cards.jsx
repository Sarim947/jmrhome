import Link from "next/link";
import { sizeAttrs } from "@/lib/imageSizes";
import { blogCategories } from "@/lib/data";

export function ProductCard({ product, href, onClick }) {
  const title = product.name ?? product.title;
  const image = product.img || null;

  const content = (
    <>
      {image ? <img className="card-img" {...sizeAttrs(image)} src={image} alt={product.altText ?? title} loading="lazy" /> : null}
      <div className="card-content">
        <h3>{title}</h3>
        <p>{product.shortDesc}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className="card product-link">
        {content}
      </Link>
    );
  }

  return (
    <button className="card product-modal-trigger as-card-button" onClick={onClick}>
      {content}
    </button>
  );
}

export function DailyCard({ work, onClick }) {
  const image = work.renderImg || work.realImg || null;

  return (
    <button className="daily-item as-card-button" onClick={onClick}>
      {image ? <img {...sizeAttrs(image)} src={image} alt={work.altText ?? work.name} loading="lazy" /> : null}
      <div className="daily-info">
        <strong>{work.name}</strong>
        <br />
        <small>{work.date}</small>
        <p>{work.description.slice(0, 82)}...</p>
      </div>
    </button>
  );
}

const blogWideCards = {
  "/blog/how-to-measure-an-entry-door": "measure-user",
  "/blog/entry-door-swing-and-handing": "swing",
  "/blog/what-is-a-thermal-break-door": "thermal",
  "/blog/best-front-door-material-coastal-homes": "coastal",
  "/blog/steel-vs-all-aluminum-vs-thermal-break-doors": "steel-vs",
  "/blog/what-is-a-pivot-door": "pivot-explained",
  "/blog/front-door-sidelights-pros-and-cons": "sidelight",
  "/blog/low-e-vs-tempered-vs-laminated-glass-front-door": "glass",
  "/blog/most-secure-front-door-material": "secure",
  "/blog/do-metal-front-doors-get-hot-in-summer": "summer",
  "/blog/ul-10c-fire-doors-120-minute-steel": "fire",
  "/blog/maximum-front-door-size": "maximum",
  "/blog/large-pivot-front-door-sizes": "large-pivot",
  "/blog/double-entrance-doors-guide": "double",
  "/blog/steel-entrance-door-manufacturer-china": "steel-factory",
  "/blog/arched-and-round-top-front-doors": "arched",
  "/blog/pivot-entry-door-cost-factors": "pivot-cost-user",
  "/blog/aluminum-carved-ventilation-door-vs-wrought-iron": "ventilation",
  "/blog/insulated-entry-door": "insulated",
};
const blogWideAlt = {
  "/blog/how-to-measure-an-entry-door": "Black front door with a vertical handle in a light stone entrance",
  "/blog/pivot-entry-door-cost-factors": "Wood-look pivot entry door with a glass sidelight",
  "/blog/entry-door-swing-and-handing": "Hinged front door shown partly open",
  "/blog/what-is-a-thermal-break-door": "Modern front door with a glass sidelight",
  "/blog/best-front-door-material-coastal-homes": "Front door at a coastal home entrance",
};

export function BlogCard({ post }) {
  const image = blogWideCards[post.href] ? `/assets/images/blog/card-wide/${blogWideCards[post.href]}.webp` : post.img;
  const content = (
    <>
      {post.href === "/blog/custom-front-doors" ? <div className="custom-door-card-image"><img {...sizeAttrs(post.img)} src={post.img} alt={post.cardAlt ?? post.title} loading="lazy" /></div> : post.href === "/blog/entry-door-swing-and-handing" ? (
        <div className="blog-swing-comparison">
          <img src="/assets/images/blog/card-wide/swing-first.webp" alt="Black entry door with glass panels shown open" loading="lazy" />
          <img src="/assets/images/blog/card-wide/swing-second.webp" alt="Glass entry door shown opening outward" loading="lazy" />
        </div>
      ) : <img {...sizeAttrs(image)} src={image} alt={blogWideAlt[post.href] ?? post.cardAlt ?? post.title} loading="lazy" />}
      <div className="blog-content">
        <h3>{post.title}</h3>
        <small>{blogCategories.find((c) => c.id === post.category)?.label} · {post.date}</small>
        <p>{post.excerpt}</p>
        {post.href ? <span className="read-more">Read full article -&gt;</span> : null}
      </div>
    </>
  );

  if (post.href) {
    return (
      <Link href={post.href} className="blog-card product-link">
        {content}
      </Link>
    );
  }

  return <div className="blog-card">{content}</div>;
}
