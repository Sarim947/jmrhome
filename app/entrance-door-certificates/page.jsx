import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/metadata";
import styles from "./certificates.module.css";

export const metadata = {
  title: "Entrance Door Certificates & Test Reports | JMR Habitat",
  description:
    "ISO 9001 and ISO 45001 certificates, UL 10C 120-minute steel fire door test, EN 14351-1 test verification, FSC chain of custody and patent documents for JMR Habitat entrance doors.",
  alternates: { canonical: absoluteUrl("/entrance-door-certificates") }
};

const IMG = "/assets/images/certificates";

const documents = [
  {
    id: "iso-9001",
    title: "ISO 9001:2015 quality management certificate",
    img: `${IMG}/iso-9001-2015-quality-management-certificate-jinhua-jumeirah-entrance-door-factory.webp`,
    width: 1400,
    height: 1948,
    alt: "ISO 9001:2015 quality management system certificate of Jinhua Jumeirah Smart Home Co., Ltd., entrance door factory",
    caption: "ISO 9001:2015 quality management certificate",
    tags: "ISO 9001 certificate, quality management, entrance door factory, fire doors, armored doors, Jinhua Jumeirah",
    text: "Quality management system certification covering the design, production and sales of our fire doors and armored doors."
  },
  {
    id: "iso-45001",
    title: "ISO 45001:2018 occupational health and safety certificate",
    img: `${IMG}/iso-45001-2018-occupational-health-safety-certificate-jinhua-jumeirah-door-factory.webp`,
    width: 754,
    height: 1050,
    alt: "ISO 45001:2018 occupational health and safety management certificate of Jinhua Jumeirah Smart Home Co., Ltd., door factory",
    caption: "ISO 45001:2018 occupational health and safety certificate",
    tags: "ISO 45001 certificate, occupational health and safety, door factory, Jinhua Jumeirah",
    text: "Occupational health and safety management certification for our door factory."
  },
  {
    id: "ul-10c",
    title: "UL 10C 120-minute steel fire door test",
    img: `${IMG}/ul-10c-120-minute-steel-fire-door-test-report-jh-000-intertek.webp`,
    width: 1055,
    height: 1491,
    alt: "Intertek UL 10C fire test report cover for JH-000 single swing steel fire door and frame, 120-minute steel fire door construction with 1.6 mm frame and 1.0 mm leaf",
    caption: "UL 10C 120-minute steel fire door test report",
    tags: "UL 10C, 120 minute fire door, steel fire door test, NFPA 252, Intertek, JH-000",
    text: "Our steel fire door construction — 1.6 mm frame and 1.0 mm leaf — tested to UL 10C for 120 minutes."
  },
  {
    id: "en-14351",
    title: "EN 14351-1 test verification (Intertek)",
    img: `${IMG}/intertek-en-14351-1-test-verification-steel-door-tce-001-wind-water-air.webp`,
    width: 1055,
    height: 1491,
    alt: "Intertek Test Verification of Conformity to EN 14351-1 for steel door sample TCE-001, wind resistance class C4, watertightness 6A, air permeability class 2",
    caption: "Intertek EN 14351-1 test verification — steel door sample",
    tags: "EN 14351-1, Intertek test verification, steel door TCE-001, wind resistance C4, watertightness 6A, air permeability",
    text: "Intertek sample test verification to EN 14351-1 for a steel door, covering wind, water and air performance."
  },
  {
    id: "china-fire",
    title: "China fire product certificate — Class A",
    img: `${IMG}/china-fire-product-certificate-class-a-steel-wood-fire-door-gb-12955.webp`,
    width: 1400,
    height: 1920,
    alt: "China fire product certificate for Class A steel-wood insulated fire door to GB 12955-2008, previously held",
    caption: "China Class A fire product certificate — steel-wood fire door",
    tags: "China fire product certificate, Class A fire door, GB 12955, steel-wood insulated fire door, CCCF",
    text: "Class A steel-wood insulated fire door certificate we previously held."
  },
  {
    id: "fsc",
    title: "FSC chain of custody certificate",
    img: `${IMG}/fsc-chain-of-custody-certificate-wooden-doors-bv-coc-176442.webp`,
    width: 1055,
    height: 1491,
    alt: "FSC chain of custody certificate BV-COC-176442 held by Zhejiang Tofine Commercial and Trade Co., Ltd. for wooden doors and door frames",
    caption: "FSC chain of custody certificate — wooden doors and frames",
    tags: "FSC chain of custody, BV-COC-176442, wooden doors, door frames, Zhejiang Tofine",
    text: "FSC chain of custody for wooden doors and door frames, held by Zhejiang Tofine Commercial and Trade Co., Ltd."
  },
  {
    id: "patent",
    title: "Utility model patent — face-recognition smart door",
    img: `${IMG}/utility-model-patent-face-recognition-smart-door-zl202020679078.webp`,
    width: 1054,
    height: 1493,
    alt: "Utility model patent certificate for a face-recognition smart entrance door, held by Jinhua Jumeirah Smart Home Co., Ltd.",
    caption: "Utility model patent — face-recognition smart door",
    tags: "utility model patent, face recognition smart door, smart entrance door, ZL202020679078",
    text: "Utility model patent for our face-recognition smart door construction."
  }
];

export default function Page() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://jmrhabitat.com/" },
        { "@type": "ListItem", position: 2, name: "Entrance Door Certificates", item: "https://jmrhabitat.com/entrance-door-certificates" }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Entrance Door Certificates & Test Reports | JMR Habitat",
      url: "https://jmrhabitat.com/entrance-door-certificates",
      about: { "@type": "Organization", name: "Jinhua Jumeirah Smart Home Co., Ltd.", brand: "JMR Habitat" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: documents.map((doc, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: doc.title,
          image: `https://jmrhabitat.com${doc.img}`
        }))
      }
    }
  ];

  return (
    <main className={styles.page}>
      <JsonLd data={schema} />
      <div className="container">
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link> <span aria-hidden="true">/</span> <span>Entrance Door Certificates</span>
        </nav>
        <h1>Certificates and test reports</h1>
        <p className={styles.lede}>
          The certificates, test reports and patent behind JMR Habitat entrance doors — one
          document, one line on what it covers.
        </p>

        <div className={styles.grid}>
          {documents.map((doc) => (
            <section key={doc.id} id={doc.id} className={styles.card}>
              <figure className={styles.figure}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={doc.img}
                  alt={doc.alt}
                  title={doc.title}
                  data-tags={doc.tags}
                  width={doc.width}
                  height={doc.height}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>{doc.caption}</figcaption>
              </figure>
              <h2>{doc.title}</h2>
              <p>{doc.text}</p>
            </section>
          ))}
        </div>

        <section className={styles.card}>
          <h2>Other documents</h2>
          <p>
            Tell us the door type and destination in your inquiry and we will confirm which
            documents apply to your order. See also our{" "}
            <Link href="/products/fire-rated-doors">fire-rated doors</Link>,{" "}
            <Link href="/products/steel-core-armored-doors">steel-core armored doors</Link>,{" "}
            <Link href="/products/steel-entry-doors">steel entry doors</Link> and{" "}
            <Link href="/about">about JMR Habitat</Link>.
          </p>
          <p>
            <Link href="/inquiry" className={styles.cta}>Start an inquiry</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
