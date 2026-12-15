"use client";

import { useState } from "react";
import styles from "./YouTubeVideo.module.css";

/**
 * Click-to-load YouTube facade: only a lazy poster image and play button
 * render initially, so no YouTube iframe/script weight hits page load.
 * The youtube-nocookie iframe is created only after the visitor clicks.
 */
export default function YouTubeFacade({ videoId, title }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.frame}>
      {playing ? (
        <iframe
          className={styles.iframe}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className={styles.posterButton}
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
        >
          <img
            className={styles.poster}
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
          />
          <span className={styles.playButton} aria-hidden="true">
            <span className={styles.playTriangle} />
          </span>
        </button>
      )}
    </div>
  );
}
