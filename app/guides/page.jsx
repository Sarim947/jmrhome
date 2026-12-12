import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JournalSections from "@/components/JournalSections";
import JsonLd from "@/components/JsonLd";
import {blogPosts} from "@/lib/data";
import {createPageMetadata} from "@/lib/metadata";
import {breadcrumbSchema,itemListSchema} from "@/lib/schema";
import styles from "./page.module.css";

export const metadata=createPageMetadata({
  title:"Practical Entry Door Guides",
  description:"Prepare your entrance project with illustrated guides to measuring a door, jamb depth, inswing versus outswing and confirming hinge position.",
  path:"/guides"
});
const guides=blogPosts.filter(post=>post.section === "guides");
export default function GuidesPage(){return <SiteShell>
  <JsonLd data={[breadcrumbSchema([{name:"Home",path:"/"},{name:"Practical Guides",path:"/guides"}]),itemListSchema({name:"Practical entrance door guides",description:"Measuring and planning references for your entrance project",items:guides.map(post=>({name:post.title,url:post.href}))})]}/>
  <main><div className={`container section ${styles.layout}`}>
    <h1 className="page-heading">Practical Entrance Door Guides</h1>
    <JournalSections active="guides"/>
    <p className={styles.intro}>Clear measurements and opening directions before you order. Step-by-step explanations and diagrams to help you prepare your entrance project.</p>
    <div className={styles.list}>{guides.map((post,index)=><Link className={styles.guide} key={post.id} href={post.href}>
      <span className={styles.number} aria-hidden="true">{String(index+1).padStart(2,"0")}</span>
      <div><span className={styles.topic}>{post.guideTopic}</span><h2>{post.title}</h2><p>{post.excerpt}</p></div>
      <span className={styles.arrow} aria-hidden="true">↗</span>
    </Link>)}</div>
    <h2 className="page-heading" style={{fontSize:"1.5rem",marginTop:"3rem"}}>Materials, sizes and security guides</h2>
    <div className={styles.list}>{blogPosts.filter(post=>post.id>=208).map((post,index)=><Link className={styles.guide} key={post.id} href={post.href}><span className={styles.number} aria-hidden="true">{String(index+1).padStart(2,"0")}</span><div><span className={styles.topic}>Guide</span><h2>{post.title}</h2><p>{post.excerpt}</p></div><span className={styles.arrow} aria-hidden="true">↗</span></Link>)}</div>
    <p className={styles.footer}>Looking for entrance photographs, materials and project stories? <Link href="/blog">Explore the Journal →</Link></p>
  </div></main>
</SiteShell>}
