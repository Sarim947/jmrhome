import JsonLd from "@/components/JsonLd";
import YouTubeFacade from "@/components/YouTubeFacade";
import styles from "./YouTubeVideo.module.css";

// JMR Habitat YouTube videos, mapped to the page slug each one belongs on.
// Titles match the published YouTube titles; uploadDate is the channel
// upload date (2026-12-13).
const youtubeVideos = {
  "steel-entry-doors": {
    videoId: "rTEu0BkV5Mw",
    title: "What's Inside a Steel Front Door? Steel Entrance Door Structure Cut Open",
    heading: "Watch: Inside a Steel Entrance Door",
    description:
      "A steel entrance door structure cut open to show what is inside a steel front door, from the JMR Habitat factory."
  },
  "aluminum-entry-doors": {
    videoId: "YgyQ5DO7QDk",
    title: "Inside an Aluminum Entry Door Profile: Why It Won't Rust Like Steel",
    heading: "Watch: Inside an Aluminum Entry Door Profile",
    description:
      "Inside an aluminum entry door profile, and why an aluminum profile does not rust the way steel can."
  },
  "thermal-break-aluminum-doors": {
    videoId: "co4EhyIW4NU",
    title: "Stop Your Heat Escaping! Thermal Break Door Explained | Insulated Front Door",
    heading: "Watch: Thermal Break Door Explained",
    description:
      "How a thermal break door slows heat escaping through the metal profile of an insulated front door."
  },
  "what-is-a-thermal-break-door": {
    videoId: "co4EhyIW4NU",
    title: "Stop Your Heat Escaping! Thermal Break Door Explained | Insulated Front Door",
    heading: "Watch: Thermal Break Door Explained",
    description:
      "How a thermal break door slows heat escaping through the metal profile of an insulated front door."
  }
};

function videoObjectSchema(video) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
    uploadDate: "2026-12-13T00:00:00+08:00",
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.videoId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.videoId}`
  };
}

/**
 * Visible video block for a page slug: keyword heading, click-to-load
 * facade, a plain YouTube watch link as fallback, and VideoObject JSON-LD.
 * variant="section" wraps it as a full product-page section;
 * variant="article" renders it inline inside a blog article.
 */
export default function YouTubeVideoSection({ slug, variant = "section" }) {
  const video = youtubeVideos[slug];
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
        <a href={watchUrl} target="_blank" rel="noopener noreferrer">
          Watch on YouTube: {video.title}
        </a>
      </p>
    </>
  );

  return (
    <>
      <JsonLd data={videoObjectSchema(video)} />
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
