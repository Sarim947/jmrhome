import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { blogPostingSchema, breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import styles from "./DoorGuideArticle.module.css";

export function GuideFigure({src,alt,caption,width=1000,height=700}) {
  return <figure className={styles.figure}><img src={src} alt={alt} width={width} height={height} loading="lazy"/><figcaption>{caption}</figcaption></figure>;
}
export default function DoorGuideArticle({title,description,path,image,published="2026-12-10",section="journal",faqs=[],related=[],children}) {
  const sectionPath = section === "guides" ? "/guides" : "/blog";
  const sectionName = section === "guides" ? "Practical Guides" : "Journal";
  const dateLabel = published === "2026-12-12" ? "December 12, 2026" : published === "2026-12-10" ? "December 10, 2026" : "Updated December 12, 2026";
  return <SiteShell><JsonLd data={[
    breadcrumbSchema([{name:"Home",path:"/"},{name:sectionName,path:sectionPath},{name:title,path}]),
    blogPostingSchema({headline:title,description,path,image,datePublished:published,dateModified:"2026-12-12"}),
    faqPageSchema(faqs)
  ].filter(Boolean)}/><main><div className="container section"><article className={`blog-article ${styles.article}`}>
    <header className="article-header"><h1>{title}</h1><p className={styles.meta}>JMR Habitat · {dateLabel}</p></header>
    <div className="article-content">{children}</div>
    {related.length > 0 && <nav aria-label="Related guides"><h2>Related guides</h2><ul>{related.map(item => <li key={item.href}><Link href={item.href}>{item.name}</Link></li>)}</ul></nav>}
    <Link href={sectionPath} className="back-link">Back to {sectionName} →</Link>
  </article></div></main></SiteShell>;
}
