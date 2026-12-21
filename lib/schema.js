import { absoluteUrl, siteName, siteUrl } from "./metadata";

const orgId = `${siteUrl}/#organization`;
const siteId = `${siteUrl}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: siteName,
    legalName: "Jinhua Jumeirah Smart Home Co., Ltd.",
    alternateName: "JMR Habitat Architectural Doors",
    foundingDate: "2012",
    email: "info@jmrhabitat.com",
    telephone: "+86 187 6750 5685",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No. 3 Yulan Road",
      addressLocality: "Wuyi",
      addressRegion: "Jinhua, Zhejiang",
      postalCode: "321200",
      addressCountry: "CN"
    },
    url: siteUrl,
    sameAs: [
      "https://www.facebook.com/profile.php?id=61589389575097",
      "https://www.linkedin.com/in/huansteels",
      "https://www.youtube.com/@JMRHabitat",
      "https://www.homify.com/professionals/10056478/jmr-habitat",
      "https://www.houzz.com/pro/liu-xun61",
      "https://jmrhabitat.diytrade.com",
      "https://www.made-in-china.com/showroom/59484aeaf98"
    ],
    logo: absoluteUrl("/assets/images/og/jmr-habitat-share.jpg"),
    description:
      "JMR Habitat designs and manufactures custom architectural entrance doors, railing, window and outdoor living systems for residential and hospitality projects.",
    makesOffer: {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Custom architectural entrance doors",
        serviceType: "Custom entrance door design and manufacturing"
      }
    }
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteId,
    name: siteName,
    alternateName: "jmrhabitat.com",
    url: siteUrl,
    publisher: { "@id": orgId },
    inLanguage: "en"
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

// Index pages that link a set of detail pages. Kept generic so the number of
// items always comes from the data, never from a hard-coded count.
export function itemListSchema({ name, description, items = [] }) {
  const list = items.filter((item) => item && item.url);
  if (!list.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    ...(description ? { description } : {}),
    numberOfItems: list.length,
    itemListElement: list.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(item.url),
      name: item.name
    }))
  };
}

// Quote-based custom manufacturing: these designs carry no list price, so a bare
// `Product` node is an invalid rich-result item (Google requires offers / review /
// aggregateRating). `Service` describes the same offering accurately and validates.
export function serviceSchema({ name, description, image, path, category, serviceType }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    image: absoluteUrl(encodeURI(image)),
    url: absoluteUrl(path),
    category: category ?? "Entrance Doors",
    serviceType: serviceType ?? "Custom architectural door design and manufacturing",
    provider: { "@id": orgId }
  };
}

/**
 * Collection landing page: the same `Service` shape as a design page, but with
 * an optional image so a category page can describe itself without borrowing a
 * single design photo.
 */
export function collectionServiceSchema({ name, description, image, path, category, serviceType }) {
  const node = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    category: category ?? "Entrance Doors",
    serviceType: serviceType ?? "Custom architectural door design and manufacturing",
    provider: { "@id": orgId }
  };

  if (image) node.image = absoluteUrl(encodeURI(image));

  return node;
}

/**
 * Builds the FAQPage node from the same `faqs` array that renders on the page,
 * so the visible copy and the structured copy can never drift apart.
 */
export function faqPageSchema(faqs = []) {
  const items = (faqs ?? []).filter((item) => item?.question && item?.answer);

  if (items.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer }
    }))
  };
}

export function blogPostingSchema({ headline, description, image, path, datePublished, dateModified, author, articleSection }) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    image: absoluteUrl(encodeURI(image)),
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished,
    dateModified: dateModified ?? datePublished,
    ...(articleSection ? { articleSection } : {}),
    author: { "@id": orgId },
    publisher: { "@id": orgId }
  };
}

export function productSchema({
  name,
  description,
  image,
  path,
  model,
  category,
  material,
  additionalProperty = []
}) {
  const base = "https://jmrhabitat.com";
  const toAbsolute = (value) =>
    !value
      ? undefined
      : value.startsWith("http")
        ? value
        : `${base}${value.startsWith("/") ? value : `/${value}`}`;
  const url = toAbsolute(path);
  const imageUrl = image ? encodeURI(toAbsolute(image)) : undefined;
  const properties = (additionalProperty || [])
    .map((item) =>
      Array.isArray(item) ? { name: item[0], value: item[1] } : item
    )
    .filter((item) => item && item.name && item.value)
    .map((item) => ({
      "@type": "PropertyValue",
      name: String(item.name),
      value: String(item.value)
    }));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name,
    description,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    url,
    ...(model ? { sku: model, mpn: model, model } : {}),
    ...(category ? { category } : {}),
    ...(material ? { material } : {}),
    brand: { "@type": "Brand", name: "JMR Habitat" },
    manufacturer: {
      "@type": "Organization",
      "@id": `${base}/#organization`,
      name: "JMR Habitat",
      legalName: "Jinhua Jumeirah Smart Home Co., Ltd."
    },
    ...(properties.length ? { additionalProperty: properties } : {})
  };
}
