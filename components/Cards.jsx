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
const blogWideAlt = {
  "/blog/how-to-measure-an-entry-door": "Black front door with a vertical handle in a light stone entrance",
  "/blog/pivot-entry-door-cost-factors": "Wood-look pivot entry door with a glass sidelight",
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
