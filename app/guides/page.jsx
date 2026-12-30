import DoorBuyingSteps from "@/components/DoorBuyingSteps";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JournalSections from "@/components/JournalSections";
import JsonLd from "@/components/JsonLd";
import {blogCategories,blogPosts} from "@/lib/data";
import {createPageMetadata} from "@/lib/metadata";
import {breadcrumbSchema,itemListSchema} from "@/lib/schema";
import styles from "./page.module.css";

export const metadata=createPageMetadata({
  title:"Company News, Industry & Entrance Door Guides",
  description:"JMR Habitat company news, door industry analysis and practical guides to entrance door materials, sizes, security, measuring and planning.",
  path:"/guides"
});
export default function GuidesPage(){return <SiteShell>
  <JsonLd data={[breadcrumbSchema([{name:"Home",path:"/"},{name:"Guides",path:"/guides"}]),itemListSchema({name:"Company news, industry and entrance door guides",items:blogPosts.map(post=>({name:post.title,url:post.href}))})]}/>
  <main><div className={`container section ${styles.layout}`}>
    <h1 className="page-heading">Company News, Industry &amp; Guides</h1>
    <JournalSections active="guides"/>
    <p className={styles.intro}>Find practical help for your entrance project, alongside company news and door industry analysis.</p>
    <DoorBuyingSteps />
    <nav className={styles.list} aria-label="Choose a planning topic"><Link className={styles.guide} href="/blog/steel-vs-all-aluminum-vs-thermal-break-doors">Choose your material ↗</Link><Link className={styles.guide} href="/blog/entry-door-swing-and-handing">Confirm opening direction ↗</Link><Link className={styles.guide} href="/blog/custom-front-door-cost-factors">Plan your budget ↗</Link><Link className={styles.guide} href="/blog/custom-front-door-lead-time">Understand production and delivery ↗</Link></nav>
    {blogCategories.map(category=>{const posts=blogPosts.filter(post=>post.category===category.id);return <section key={category.id} aria-labelledby={`guides-${category.id}`}>
      <h2 id={`guides-${category.id}`} className="page-heading" style={{fontSize:"1.5rem",marginTop:"3rem"}}>{category.label}</h2>
      <div className={styles.list}>{posts.map((post,index)=><Link className={styles.guide} key={post.id} href={post.href}>
        <span className={styles.number} aria-hidden="true">{String(index+1).padStart(2,"0")}</span>
        <div><span className={styles.topic}>{category.label}</span><h3>{post.title}</h3><p>{post.excerpt}</p></div>
        <span className={styles.arrow} aria-hidden="true">↗</span>
      </Link>)}</div>
    </section>})}
    <p className={styles.footer}>Browse by section in the <Link href="/blog">Journal →</Link></p>
  </div></main>
</SiteShell>}
