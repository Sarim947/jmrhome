import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import SiteShell from "@/components/SiteShell";
import { createPageMetadata } from "@/lib/metadata";
import { videos, videoObjectSchema } from "@/lib/videos";
import styles from "./watch.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return videos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const video = videos.find((item) => item.slug === slug);
  if (!video) notFound();
  return createPageMetadata({
    title: video.pageTitle,
    description: video.description,
    path: video.path,
    openGraph: {
      type: "video.other",
      images: [{ url: video.thumbnailUrl, width: 480, height: 360, alt: video.title }],
      videos: [{ url: video.embedUrl, width: 960, height: 540 }]
    },
    twitter: { images: [video.thumbnailUrl] }
  });
}

export default async function VideoWatchPage({ params }) {
  const { slug } = await params;
  const video = videos.find((item) => item.slug === slug);
  if (!video) notFound();

  return (
    <SiteShell><main><article className={styles.watch}>
      <JsonLd data={videoObjectSchema(video)} />
      <header className={styles.header}>
        <Link href="/">Home</Link><span aria-hidden="true"> / </span><span>Door videos</span>
        <h1>{video.pageTitle}</h1>
      </header>
      <div className={styles.player}>
        {/* Render the player in the initial HTML, without a click-to-load facade. */}
        <iframe
          src={`${video.embedUrl}?rel=0`}
          title={video.title}
          width="960"
          height="540"
          loading="eager"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className={styles.details}>
        <p>{video.description}</p>
        <p><a href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a></p>
        <nav aria-label="Related door information" className={styles.related}>
          {video.related.map((link) => <Link key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>)}
        </nav>
        <nav aria-label="More door videos" className={styles.more}>
          <h2>More door videos</h2>
          {videos.filter((item) => item.slug !== video.slug).map((item) => <Link key={item.slug} href={item.path}>{item.pageTitle}</Link>)}
        </nav>
      </div>
    </article></main></SiteShell>
  );
}
