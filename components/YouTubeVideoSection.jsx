import Link from "next/link";
import { videoForPage } from "@/lib/videos";
import YouTubeFacade from "@/components/YouTubeFacade";
import styles from "./YouTubeVideo.module.css";

/**
 * Visible video block for a page slug: keyword heading, click-to-load
 * facade, a plain YouTube watch link as fallback, and a link to its dedicated watch page.
 * variant="section" wraps it as a full product-page section;
 * variant="article" renders it inline inside a blog article.
 */
export default function YouTubeVideoSection({ slug, variant = "section" }) {
  const video = videoForPage(slug);
  if (!video) return null;

  const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;
  const body = (
    <>
      {variant === "section" ? (
        <>
          <span className={styles.eyebrow}>Video</span>
          <h2 className={styles.heading}>{video.heading}</h2>
        </>
      ) : (
        <h2>{video.heading}</h2>
      )}
      <YouTubeFacade videoId={video.videoId} title={video.title} />
      <p className={styles.caption}>
        <Link href={video.path}>Video details</Link>
        {" · "}
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube: {video.title}
        </a>
      </p>
    </>
  );

  return (
    <>
      {variant === "section" ? (
        <section className={styles.section}>
          <div className="container">{body}</div>
        </section>
      ) : (
        <div className={styles.articleBlock}>{body}</div>
      )}
    </>
  );
}
