import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/schema";
import styles from "./DoorGuideArticle.module.css";

export function GuideFigure({src,alt,caption,width=1000,height=700}) {
  return <figure className={styles.figure}><img src={src} alt={alt} width={width} height={height} loading="lazy"/><figcaption>{caption}</figcaption></figure>;
}
export default function DoorGuideArticle({title,description,path,image,published="2026-12-10",section="journal",children}) {
  const sectionPath = section === "guides" ? "/guides" : "/blog";
  const sectionName = section === "guides" ? "Practical Guides" : "Journal";
  return <SiteShell><JsonLd data={[
    breadcrumbSchema([{name:"Home",path:"/"},{name:sectionName,path:sectionPath},{name:title,path}]),
    blogPostingSchema({headline:title,description,path,image,datePublished:published,dateModified:"2026-12-10"})
  ]}/><main><div className="container section"><article className={`blog-article ${styles.article}`}>
    <header className="article-header"><h1>{title}</h1><p className={styles.meta}>JMR Habitat · {published === "2026-12-10" ? "December 10, 2026" : "Updated December 10, 2026"}</p></header>
    <div className="article-content">{children}</div>
    <Link href={sectionPath} className="back-link">Back to {sectionName} →</Link>
  </article></div></main></SiteShell>;
}
