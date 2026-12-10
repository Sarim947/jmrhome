import Link from "next/link";
import styles from "./JournalSections.module.css";

export default function JournalSections({active="journal"}) {
  return <nav className={styles.nav} aria-label="Journal sections">
    <Link href="/blog" aria-current={active === "journal" ? "page" : undefined} className={active === "journal" ? styles.active : undefined}>Journal <span>Stories &amp; inspiration</span></Link>
    <Link href="/guides" aria-current={active === "guides" ? "page" : undefined} className={active === "guides" ? styles.active : undefined}>Practical Guides <span>Measuring &amp; planning</span></Link>
  </nav>;
}
