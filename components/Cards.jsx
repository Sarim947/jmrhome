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
  "/blog/pivot-entry-door-cost-factors": "pivot-cost-user",
};
const revisedBlogCards = {
  "/blog/wrought-iron-front-doors": "/assets/images/blog/wrought-iron-front-doors/iron-door-card-wide.webp",
  "/blog/standard-front-door-sizes": "/assets/images/blog/standard-front-door-sizes/standard-door-card-scene.webp",
  "/blog/steel-vs-all-aluminum-vs-thermal-break-doors": "/assets/images/blog/card-revised/steel-vs.webp",
  "/blog/what-is-a-pivot-door": "/assets/images/blog/card-revised/pivot-explained.webp",
  "/blog/front-door-sidelights-pros-and-cons": "/assets/images/blog/card-revised/sidelight.webp",
  "/blog/low-e-vs-tempered-vs-laminated-glass-front-door": "/assets/images/blog/card-revised/glass.webp",
  "/blog/most-secure-front-door-material": "/assets/images/blog/card-revised/secure.webp",
  "/blog/do-metal-front-doors-get-hot-in-summer": "/assets/images/blog/card-revised/summer.webp",
  "/blog/ul-10c-fire-doors-120-minute-steel": "/assets/images/blog/card-revised/fire.webp",
  "/blog/maximum-front-door-size": "/assets/images/blog/card-revised/maximum.webp",
  "/blog/large-pivot-front-door-sizes": "/assets/images/blog/card-revised/large-pivot.webp",
  "/blog/double-entrance-doors-guide": "/assets/images/blog/card-revised/double.webp",
  "/blog/aluminum-carved-ventilation-door-vs-wrought-iron": "/assets/images/blog/card-revised/ventilation.webp",
};
const blogWideAlt = {
  "/blog/standard-front-door-sizes": "Dark front door at a residential entrance",
  "/blog/how-to-measure-an-entry-door": "Black front door with a vertical handle in a light stone entrance",
  "/blog/pivot-entry-door-cost-factors": "Wood-look pivot entry door with a glass sidelight",
};

export function BlogCard({ post }) {
  const image = revisedBlogCards[post.href] ?? (blogWideCards[post.href] ? `/assets/images/blog/card-wide/${blogWideCards[post.href]}.webp` : post.img);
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
