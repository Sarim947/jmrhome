import Link from "next/link";
import { BlogCard } from "@/components/Cards";
import JournalSections from "@/components/JournalSections";
import SiteShell from "@/components/SiteShell";
import { blogPosts } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Entrance Door Journal: Design & Projects",
  description:
    "Explore entrance door design, materials and project stories, with photographs of custom doors, finishes and architectural details.",
  keywords: ["entrance door guides", "pivot door vs hinged door", "wood look aluminum doors", "front door design advice"],
  path: "/blog"
});

export default function BlogPage() {
  return (
    <SiteShell>
      <main>
        <div className="container section">
          <h1 className="page-heading">Entrance Door Insights & Project Journal</h1>
          <JournalSections active="journal" />
          <div className="grid">
            {blogPosts.filter((post) => post.section !== "guides").map((post) => (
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
