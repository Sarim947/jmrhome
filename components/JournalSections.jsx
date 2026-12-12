import Link from "next/link";
import { blogCategories } from "@/lib/data";
import styles from "./JournalSections.module.css";

const hints = {
  "company-news": "Factory & projects",
  industry: "Market & trends",
  guides: "Materials & planning"
};

export default function JournalSections({active="guides"}) {
  return <nav className={styles.nav} aria-label="Journal categories">
    {blogCategories.map((category) => (
      <Link key={category.id} href={`/blog?category=${category.id}`} aria-current={active === category.id ? "page" : undefined} className={active === category.id ? styles.active : undefined}>
        {category.label} <span>{hints[category.id]}</span>
      </Link>
    ))}
  </nav>;
}
