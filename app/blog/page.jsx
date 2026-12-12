import Link from "next/link";
import { BlogCard } from "@/components/Cards";
import JournalSections from "@/components/JournalSections";
import SiteShell from "@/components/SiteShell";
import { blogCategories, blogPosts } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";

export const metadata = createPageMetadata({
  title: "Entrance Door Journal: Company News, Industry & Guides",
  description:
    "Company news, industry analysis and practical entrance door guides from JMR Habitat, covering materials, sizes, security and custom door planning.",
  keywords: ["entrance door guides", "door industry", "JMR Habitat company news", "front door design advice"],
  path: "/blog"
});

export default async function BlogPage({ searchParams }) {
  const params = await searchParams;
  const active = blogCategories.some((c) => c.id === params?.category) ? params.category : "guides";
  const posts = blogPosts.filter((post) => post.category === active);
  const activeLabel = blogCategories.find((c) => c.id === active).label;
  return (
    <SiteShell>
      <JsonLd data={[breadcrumbSchema([{name:"Home",path:"/"},{name:"Journal",path:"/blog"}]), itemListSchema({name:`Entrance door journal: ${activeLabel}`, items: posts.map(p=>({name:p.title,url:p.href}))})]} />
      <main>
        <div className="container section">
          <h1 className="page-heading">Entrance Door Journal</h1>
          <JournalSections active={active} />
          <div className="grid">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
          <Link href="/" className="back-link" style={{ marginTop: "1.5rem" }}>
            <i className="fas fa-arrow-left" /> Back to Home
          </Link>
        </div>
      </main>
    </SiteShell>
  );
}
