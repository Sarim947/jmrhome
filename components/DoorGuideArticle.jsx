import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { blogPostingSchema, breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { blogCategories, blogPosts } from "@/lib/data";
import styles from "./DoorGuideArticle.module.css";

export function GuideFigure({src,alt,caption,width=1000,height=700}) {
  return <figure className={styles.figure}><img src={src} alt={alt} width={width} height={height} loading="lazy"/><figcaption>{caption}</figcaption></figure>;
}
export function GuideCta({href,label,moq}) {
  return <aside className={styles.cta}><h2>Planning a custom front door?</h2><p>Browse the <Link href={href}>{label}</Link>, then send your opening size, configuration and project country for a quotation. MOQ: {moq}. Drawing confirmation is generally prepared within 48 hours, and production starts after the drawing is signed off.</p><div className={styles.ctaActions}><Link className={styles.ctaPrimary} href="/inquiry">Send an inquiry</Link><Link className={styles.ctaSecondary} href={href}>View {label}</Link></div></aside>;
}
export default function DoorGuideArticle({title,description,path,image,published="2026-12-10",updated,section="journal",faqs=[],related=[],children}) {
  const category = blogCategories.find((c) => c.id === blogPosts.find((post) => post.href === path)?.category) ?? blogCategories.find((c) => c.id === "guides");
  const sectionPath = `/blog?category=${category.id}`;
  const sectionName = category.label;
  const dateLabel = updated ? "Updated December 22, 2026" : published === "2026-12-12" ? "December 12, 2026" : published === "2026-12-10" ? "December 10, 2026" : "Updated December 12, 2026";
  return <SiteShell><JsonLd data={[
    breadcrumbSchema([{name:"Home",path:"/"},{name:sectionName,path:sectionPath},{name:title,path}]),
    blogPostingSchema({headline:title,description,path,image,datePublished:published,dateModified:updated || "2026-12-12",articleSection:category.label}),
    faqPageSchema(faqs)
  ].filter(Boolean)}/><main><div className="container section"><article className={`blog-article ${styles.article}`}>
    <header className="article-header"><h1>{title}</h1><p className={styles.meta}>JMR Habitat · {dateLabel}</p></header>
    <div className="article-content">{children}</div>
    {related.length > 0 && <nav aria-label="Related articles"><h2>Related articles</h2><ul>{related.map(item => <li key={item.href}><Link href={item.href}>{item.name}</Link></li>)}</ul></nav>}
    <Link href={sectionPath} className="back-link">Back to {sectionName} →</Link>
  </article></div></main></SiteShell>;
}
