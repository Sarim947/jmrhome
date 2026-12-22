// Shared records for supporting embeds and the dedicated watch pages.
// Existing YouTube publication date, retained from the original video embeds.
export const videos = [
  {
    "slug": "steel-front-door-structure",
    "videoId": "rTEu0BkV5Mw",
    "pageTitle": "Inside a Steel Front Door \u2014 Video",
    "title": "What's Inside a Steel Front Door? Steel Entrance Door Structure Cut Open",
    "heading": "Watch: Inside a Steel Entrance Door",
    "description": "Watch a steel entrance door cut open to see its internal structure in this video from JMR Habitat.",
    "related": [
      {
        "href": "/products/steel-entry-doors",
        "label": "Explore steel entry doors"
      },
      {
        "href": "/blog/steel-vs-all-aluminum-vs-thermal-break-doors",
        "label": "Compare steel and aluminum door structures"
      }
    ]
  },
  {
    "slug": "aluminum-entry-door-profile",
    "videoId": "YgyQ5DO7QDk",
    "pageTitle": "Aluminum Entry Door Profile \u2014 Video",
    "title": "Inside an Aluminum Entry Door Profile: Why It Won't Rust Like Steel",
    "heading": "Watch: Inside an Aluminum Entry Door Profile",
    "description": "Watch a closer look at an aluminum entry door profile and learn why aluminum does not rust the way steel can.",
    "related": [
      {
        "href": "/products/modern-aluminum-front-doors",
        "label": "Explore modern aluminum front doors"
      },
      {
        "href": "/blog/steel-vs-all-aluminum-vs-thermal-break-doors",
        "label": "Compare aluminum and steel door structures"
      }
    ]
  },
  {
    "slug": "thermal-break-door-explained",
    "videoId": "co4EhyIW4NU",
    "pageTitle": "Thermal Break Door Explained \u2014 Video",
    "title": "Stop Your Heat Escaping! Thermal Break Door Explained | Insulated Front Door",
    "heading": "Watch: Thermal Break Door Explained",
    "description": "Watch how a thermal break interrupts the heat path through a metal door profile in this insulated front door explainer from JMR Habitat.",
    "related": [
      {
        "href": "/products/thermal-break-aluminum-doors",
        "label": "Explore thermal break aluminum doors"
      },
      {
        "href": "/blog/what-is-a-thermal-break-door",
        "label": "Read the thermal break door guide"
      }
    ]
  }
].map((video) => ({
  ...video,
  path: `/videos/${video.slug}`,
  thumbnailUrl: `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${video.videoId}`,
  uploadDate: "2026-12-13T00:00:00+08:00"
}));

const videoByPage = {
  "steel-entry-doors": "steel-front-door-structure",
  "aluminum-entry-doors": "aluminum-entry-door-profile",
  "thermal-break-aluminum-doors": "thermal-break-door-explained",
  "what-is-a-thermal-break-door": "thermal-break-door-explained"
};

export function videoForPage(slug) {
  return videos.find((video) => video.slug === videoByPage[slug]);
}

export function videoObjectSchema(video) {
  const watchUrl = `https://jmrhabitat.com${video.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${watchUrl}#video`,
    name: video.title,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    embedUrl: video.embedUrl,
    url: watchUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": watchUrl }
  };
}
