import { videos } from "../lib/videos";
import type { MetadataRoute } from "next";
import { blogPosts, doorDesigns, inspirationImages, productCategories, productCollections } from "../lib/data";
import lastmodData from "../lib/generated/lastmod.json";

const siteUrl = "https://jmrhabitat.com";

/**
 * lastModified 来自构建期脚本 scripts/gen-lastmod.mjs：
 * 它用 git blame 取每个条目最后一次被改动的提交日期，写到 lib/generated/lastmod.json。
 * 取不到时回落到 __fallback，避免输出无效日期。
 */
const lastmodMap = lastmodData as Record<string, string>;
const fallbackDate = lastmodMap.__fallback ?? "2026-10-27";

function absoluteUrl(path: string) {
  return `${siteUrl}${path === "/" ? "" : path}`;
}

/**
 * 图片条目（image sitemap）让 Google 图片搜索直接发现素材，
 * 不必等它自己从页面里爬到。没有图片时返回 undefined，避免输出空数组。
 */
function imageEntries(paths: Array<string | undefined>): string[] | undefined {
  const urls = paths
    .filter((value): value is string => Boolean(value))
    .map((path) => encodeURI(absoluteUrl(path)));
  const unique = Array.from(new Set(urls));
  return unique.length ? unique : undefined;
}

function lastModifiedFor(path: string): Date {
  const value = lastmodMap[path] ?? fallbackDate;
  const parsed = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(parsed.getTime()) ? new Date(`${fallbackDate}T00:00:00Z`) : parsed;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    "/",
    "/about",
    "/products",
    "/inquiry",
    "/blog",
    "/daily",
    "/inspiration",
    "/guides"
  ].map((path, index) => ({
    url: absoluteUrl(path),
    lastModified: lastModifiedFor(path),
    changeFrequency: (["weekly", "yearly", "weekly", "monthly", "weekly", "weekly", "weekly", "monthly"] as const)[index],
    priority: [1, 0.5, 0.9, 0.7, 0.8, 0.7, 0.8, 0.6][index],
    images: path === "/inspiration" ? imageEntries(inspirationImages.map((item) => item.src)) : undefined
  }));

  const legalRoutes: MetadataRoute.Sitemap = [
    "/privacy-policy",
    "/terms-of-service",
    "/disclaimer",
    "/refund-policy"
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: lastModifiedFor(path),
    changeFrequency: "yearly" as const,
    priority: 0.3
  }));

  const productCategoryRoutes: MetadataRoute.Sitemap = productCategories
    .filter((category) => category.href)
    .map((category) => ({
      url: absoluteUrl(category.href),
      lastModified: lastModifiedFor(category.href),
      changeFrequency: "monthly",
      priority: 0.7,
      images: imageEntries([category.img])
    }));

  const productRoutes: MetadataRoute.Sitemap = productCollections.map((collection) => ({
    url: absoluteUrl(`/products/${collection.slug}`),
    lastModified: lastModifiedFor(`/products/${collection.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
    images: imageEntries([collection.img, ...(collection.items ?? []).map((item: { img?: string }) => item.img)])
  }));

  // The all-designs index: one entry for the grid, carrying every design image
  // so image search sees the whole range from a single URL.
  const doorIndexRoute: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/door-designs"),
      lastModified: lastModifiedFor("/door-designs"),
      changeFrequency: "weekly",
      priority: 0.8,
      images: imageEntries(doorDesigns.map((design) => design.img))
    }
  ];

  const doorDesignRoutes: MetadataRoute.Sitemap = doorDesigns.map((design) => ({
    url: absoluteUrl(`/door-designs/${design.slug}`),
    lastModified: lastModifiedFor(`/door-designs/${design.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
    images: imageEntries([design.img])
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts
    .filter((post) => post.href)
    .map((post) => ({
      url: absoluteUrl(post.href),
      lastModified: lastModifiedFor(post.href),
      changeFrequency: "monthly",
      priority: 0.6
    }));

  const ventilationDetailRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/products/ventilation-doors/2130-aluminum-carved-ventilation-door"),
      lastModified: lastModifiedFor("/products/ventilation-doors/2130-aluminum-carved-ventilation-door"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: imageEntries([
        "/assets/images/products/ventilation/ventilation-door-2130-grey-studio-card.webp",
        "/assets/images/products/ventilation/aluminum-carved-ventilation-door-2130-porch-installed.webp",
        "/assets/images/products/ventilation/aluminum-carved-ventilation-panel-2130-detail.webp",
        "/assets/images/products/ventilation/removable-washable-screen-mesh-2130-ventilation-door.webp"
      ])
    },
    {
      url: absoluteUrl("/products/ventilation-doors/jt-6004-steel-ventilation-door"),
      lastModified: lastModifiedFor("/products/ventilation-doors/jt-6004-steel-ventilation-door"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: imageEntries([
        "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-grey-studio-card.webp",
        "/assets/images/products/ventilation/steel-ventilation-door-jt-6004-entrance-scene.webp",
        "/assets/images/products/ventilation/vented-front-door-jt-6004-openable-ventilation-panel-real-photo.webp"
      ])
    }
  ];

  // Colour collection page: not a navigation category, linked from category pages.
  const blackDoorRoute: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/products/black-front-doors"),
      lastModified: lastModifiedFor("/products/black-front-doors"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: imageEntries([
        "/assets/images/products/pz-02/pz-02-modern-black-aluminum-pivot-front-door.webp",
        "/assets/images/products/jt-6008/studio-v1.webp",
        "/assets/images/products/hires/j-0555.webp",
        "/assets/images/products/ht-03/studio-v1.webp",
        "/assets/images/products/hires/j-4244.webp",
        "/assets/images/products/armored/jmr3670.jpg"
      ])
    }
  ];

  const videoWatchRoutes: MetadataRoute.Sitemap = videos.map((video) => ({
    url: absoluteUrl(video.path),
    lastModified: new Date("2026-12-22T00:00:00+08:00"),
    changeFrequency: "monthly",
    priority: 0.6,
    images: [video.thumbnailUrl]
  }));


  const certificatesRoute: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/entrance-door-certificates"),
      lastModified: lastModifiedFor("/entrance-door-certificates"),
      changeFrequency: "monthly",
      priority: 0.6,
      images: imageEntries([
        "/assets/images/certificates/iso-9001-2015-quality-management-certificate-jinhua-jumeirah-entrance-door-factory.webp",
        "/assets/images/certificates/iso-45001-2018-occupational-health-safety-certificate-jinhua-jumeirah-door-factory.webp",
        "/assets/images/certificates/ul-10c-120-minute-steel-fire-door-test-report-jh-000-intertek.webp",
        "/assets/images/certificates/intertek-en-14351-1-test-verification-steel-door-tce-001-wind-water-air.webp",
        "/assets/images/certificates/china-fire-product-certificate-class-a-steel-wood-fire-door-gb-12955.webp",
        "/assets/images/certificates/fsc-chain-of-custody-certificate-wooden-doors-bv-coc-176442.webp",
        "/assets/images/certificates/utility-model-patent-face-recognition-smart-door-zl202020679078.webp"
      ])
    }
  ];

  return [
    ...certificatesRoute,
    ...videoWatchRoutes,
    ...staticRoutes,
    ...legalRoutes,
    ...productCategoryRoutes,
    ...blackDoorRoute,
    ...ventilationDetailRoutes,
    ...productRoutes,
    ...doorIndexRoute,
    ...doorDesignRoutes,
    ...blogRoutes
  ];
}
