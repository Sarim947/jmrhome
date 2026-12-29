import markdown from "./article";
import { createPageMetadata } from "@/lib/metadata";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import JsonLd from "@/components/JsonLd";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata = createPageMetadata({ title: "Custom Front Doors: Materials, Ordering, MOQ and Lead Times", description: "A US buyer’s guide to custom front door materials, design options, ordering, minimum quantities, lead times and shipping.", keywords: ["custom front doors", "custom entry doors", "custom size front door", "made to measure front doors"], path: "/blog/custom-front-doors" });

const articleImages = [
  { file: "complete-entry", alt: "Custom front door with glazed panels and a sidelight in the workshop", caption: "A complete entrance assembly with glazed panels and a sidelight." },
  { file: "glass-detail", alt: "Glazing detail on a custom entry door", caption: "A closer look at the glazing in an entry door." },
  { file: "factory-assembly", alt: "Factory assembly work on a custom front door", caption: "Door assembly in the factory." },
  { file: "packing", alt: "Worker preparing a door package for shipment", caption: "Preparing a door package for shipment." },
  { file: "production-detail", alt: "Factory worker checking a door component during production", caption: "Checking a door component during production." },
];

function inline(text) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return link ? <Link href={link[2]} key={i}>{link[1]}</Link> : part;
  });
}

export default function CustomFrontDoorsPreview() {
  const blocks = markdown.split(/\n\s*\n/).filter(Boolean);
  return <SiteShell><JsonLd data={[
    breadcrumbSchema([{name:"Home",path:"/"},{name:"Guides",path:"/blog?category=guides"},{name:"Custom Front Doors: Materials, Ordering, MOQ and Lead Times",path:"/blog/custom-front-doors"}]),
    blogPostingSchema({headline:"Custom Front Doors: Materials, Ordering, MOQ and Lead Times",description:"A US buyer’s guide to custom front door materials, design options, ordering, minimum quantities, lead times and shipping.",path:"/blog/custom-front-doors",image:"/assets/images/blog/custom-front-doors/complete-entry.webp",datePublished:"2026-12-29",articleSection:"Guides"})
  ]}/><main><div className="container section"><article className="blog-article"><header className="article-header"><h1>Custom Front Doors: Materials, Ordering, MOQ and Lead Times</h1><div className="article-tags"><span>Guides</span></div></header><div className="article-content">
    {blocks.filter((block) => !block.startsWith("# ") && !block.startsWith("**Category:")).map((block, i) => {
      if (block.startsWith("### ")) return <h3 key={i}>{block.slice(4)}</h3>;
      if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
      if (block.startsWith("[Image ")) {
        const number = Number(block.match(/^\[Image (\d+)/)?.[1]);
        const photo = articleImages[number - 1];
        if (!photo) return null;
        return <figure key={i} className="article-figure"><img src={`/assets/images/blog/custom-front-doors/${photo.file}.webp`} alt={photo.alt} loading="lazy" style={{width:"100%",height:"auto",objectFit:"contain"}} /><figcaption>{photo.caption}</figcaption></figure>;
      }
      if (block.startsWith("|")) {
        const rows = block.split("\n").filter((row) => !/^\|[\s|:-]+\|$/.test(row)).map((row) => row.slice(1,-1).split("|").map((cell) => cell.trim()));
        return <div key={i} style={{overflowX:"auto"}}><table className="comparison-table"><thead><tr>{rows[0].map((cell, j) => <th key={j}>{inline(cell)}</th>)}</tr></thead><tbody>{rows.slice(1).map((row,j) => <tr key={j}>{row.map((cell,k) => <td key={k}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
      }
      return <p key={i}>{inline(block.replace(/\n/g," "))}</p>;
    })}
  </div><Link href="/blog" className="back-link">← Back to Blog</Link></article></div></main></SiteShell>;
}
