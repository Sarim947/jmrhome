import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/metadata";
import styles from "./certificates.module.css";

export const metadata = {
  title: "Entrance Door Certificates & Test Reports | JMR Habitat",
  description:
    "ISO 9001 and ISO 45001 certificates, UL 10C 120-minute steel fire door test, EN 14351-1 test verification, FSC chain of custody and patent documents for JMR Habitat entrance doors, with scope, validity and verification details.",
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
    alt: "ISO 9001:2015 quality management system certificate of Jinhua Jumeirah Smart Home Co., Ltd., entrance door factory, scope fire doors and armored doors, valid to 7 June 2027",
    caption: "ISO 9001:2015 certificate 0350223Q30326R1M — fire and armored door scope, valid to 2027-06-07.",
    tags: "ISO 9001 certificate, quality management, entrance door factory, fire doors, armored doors, Jinhua Jumeirah",
    intro:
      "Our quality management system is certified to ISO 9001:2015. The certified scope is the design, development, production and sales of fire doors and armored doors — it is not a blanket certification of every door type we make.",
    rows: [
      ["Certificate holder", "Jinhua Jumeirah Smart Home Co., Ltd."],
      ["Registration No.", "0350223Q30326R1M"],
      ["Standard", "GB/T 19001-2016 / ISO 9001:2015"],
      ["Scope", "Design, development, production and sales of fire doors and armored doors"],
      ["Address on certificate", "Baihuashan Industrial Zone, Wuyi County, Jinhua, Zhejiang, China (within Zhejiang Tiange Industrial Co., Ltd.)"],
      ["Issued", "2024-06-26"],
      ["Valid until", "2027-06-07 at the latest, subject to surveillance audits"],
      ["Issuing body", "Xingyuan Certification Centre Co., Ltd. (XQCC), CNAS C035-M"]
    ],
    verify:
      "Verify by scanning the QR code on the certificate, or through CNCA (www.cnca.gov.cn) and the issuing body (www.xqcc.com.cn)."
  },
  {
    id: "iso-45001",
    title: "ISO 45001:2018 occupational health and safety certificate",
    img: `${IMG}/iso-45001-2018-occupational-health-safety-certificate-jinhua-jumeirah-door-factory.webp`,
    width: 754,
    height: 1050,
    alt: "ISO 45001:2018 occupational health and safety management certificate of Jinhua Jumeirah Smart Home Co., Ltd., door factory, valid to 26 January 2027",
    caption: "ISO 45001:2018 certificate 0350221S30032R0M — fire and armored door scope, valid to 2027-01-26.",
    tags: "ISO 45001 certificate, occupational health and safety, door factory, Jinhua Jumeirah",
    intro:
      "Our occupational health and safety management system is certified to ISO 45001:2018, with the same certified scope: fire doors and armored doors.",
    rows: [
      ["Certificate holder", "Jinhua Jumeirah Smart Home Co., Ltd."],
      ["Registration No.", "0350221S30032R0M"],
      ["Standard", "GB/T 45001-2020 / ISO 45001:2018"],
      ["Scope", "Design, development, production and sales of fire doors and armored doors"],
      ["Address on certificate", "Baihuashan Industrial Zone, Wuyi County, Jinhua, Zhejiang, China (within Zhejiang Tiange Industrial Co., Ltd.)"],
      ["Issued", "2024-01-27"],
      ["Valid until", "2027-01-26 at the latest, subject to surveillance audits"],
      ["Issuing body", "Xingyuan Certification Centre Co., Ltd. (XQCC), CNAS C035-M"]
    ],
    verify:
      "Verify by scanning the QR code on the certificate, or through CNCA (www.cnca.gov.cn) and the issuing body (www.xqcc.com.cn)."
  },
  {
    id: "ul-10c",
    title: "UL 10C 120-minute steel fire door test",
    img: `${IMG}/ul-10c-120-minute-steel-fire-door-test-report-jh-000-intertek.webp`,
    width: 1055,
    height: 1491,
    alt: "Intertek UL 10C fire test report cover for JH-000 single swing steel fire door and frame, 120-minute steel fire door construction with 1.6 mm frame and 1.0 mm leaf",
    caption: "UL 10C test report cover — JH-000 single swing steel fire door and frame, tested 2025-09-29.",
    tags: "UL 10C, 120 minute fire door, steel fire door test, NFPA 252, Intertek, JH-000",
    intro:
      "Our steel fire door construction — 1.6 mm frame and 1.0 mm door leaf — has been tested to UL 10C for 120 minutes. The tested assembly is a single swing steel fire door and frame, model JH-000. The rating applies to that tested construction; other sizes, configurations and materials are confirmed per project, and other project-specific certification needs can be discussed for arranging the required fire test.",
    rows: [
      ["Report holder", "Jinhua Jumeirah Smart Home Co., Ltd."],
      ["Standard", "UL 10C (2016) Ed. 3, with NFPA 252 (2022), UL 10B and CAN/ULC S104"],
      ["Tested assembly", "Single swing steel fire door and frame, model JH-000"],
      ["Construction", "120-minute steel door, 1.6 mm frame, 1.0 mm leaf"],
      ["Test date", "2025-09-29"],
      ["Report issued", "2026-02-26"],
      ["Testing body", "Intertek"]
    ],
    verify:
      "The full test report is provided during quotation for qualified fire-door inquiries. See our fire-rated doors for the constructions we build."
  },
  {
    id: "en-14351",
    title: "EN 14351-1 test verification (Intertek)",
    img: `${IMG}/intertek-en-14351-1-test-verification-steel-door-tce-001-wind-water-air.webp`,
    width: 1055,
    height: 1491,
    alt: "Intertek Test Verification of Conformity to EN 14351-1 for steel door sample TCE-001, wind resistance class C4, watertightness 6A, air permeability class 2",
    caption: "Intertek Test Verification of Conformity 200923003-SHF-VOC003 — steel door sample TCE-001, EN 14351-1.",
    tags: "EN 14351-1, Intertek test verification, steel door TCE-001, wind resistance C4, watertightness 6A, air permeability",
    intro:
      "This is a Test Verification of Conformity for a submitted steel door sample — it is not a CE certificate. It covers only the tested sample, model TCE-001 (outward-opening steel door), and must be read with the full test report. CE marking remains the manufacturer's responsibility through a self-signed Declaration of Conformity for products matching the tested sample.",
    rows: [
      ["Applicant", "Jinhua Jumeirah Smart Home Co., Ltd."],
      ["Verification No.", "200923003-SHF-VOC003"],
      ["Product tested", "Steel door (outward opening), model TCE-001 — submitted sample only"],
      ["Standard", "EN 14351-1:2006+A2:2016"],
      ["Performance", "Wind resistance Class C4, watertightness Class 6A, air permeability Class 2"],
      ["Test date", "2020-12-18"],
      ["Reports", "200923003SHF-003; Notified Body (NB 1023) report 753501981/2022"],
      ["Issuing body", "Intertek Testing Services Shenzhen Ltd., Shanghai Fengxian Branch"]
    ],
    verify:
      "Ask us for the full test report with your inquiry so the sample construction can be matched to your project specification."
  },
  {
    id: "china-fire",
    title: "China fire product certificate — Class A (previously held, expired)",
    img: `${IMG}/china-fire-product-certificate-class-a-steel-wood-fire-door-gb-12955.webp`,
    width: 1400,
    height: 2194,
    alt: "China fire product certificate Z2020081806003288 for Class A steel-wood insulated fire door to GB 12955-2008, valid to 23 July 2025, now expired",
    caption: "Fire product certificate Z2020081806003288 — Class A steel-wood insulated fire door, expired 2025-07-23.",
    tags: "China fire product certificate, Class A fire door, GB 12955, steel-wood insulated fire door, CCCF",
    intro:
      "We previously held a Chinese Class A (甲级, 1.50-hour insulated) fire product certificate for steel-wood insulated fire doors. This certificate expired on 2025-07-23 and is shown for record only — it is not a current certification and must not be relied on for present orders. Current fire-door requirements are confirmed per project; see the UL 10C test above.",
    rows: [
      ["Certificate holder (as shown)", "浙江吉阅智能家居有限公司"],
      ["Certificate No.", "Z2020081806003288"],
      ["Product", "Steel-wood insulated fire door, Class A (甲级, 1.50 h)"],
      ["Certification unit", "GMFM-2425-dk5A1.50（甲级）-2-带门镜-Ⅲ, incl. GMFM-1825 sub-unit"],
      ["Standard / rules", "GB 12955-2008; CCCF-CPRZ-18:2019"],
      ["First issued", "2020-07-24"],
      ["Valid until", "2025-07-23 — expired, not currently valid"],
      ["Issuing body", "China Certification Center for Fire Products (应急管理部消防产品合格评定中心)"]
    ],
    verify: "Certificate records can be checked at www.cccf.com.cn."
  },
  {
    id: "fsc",
    title: "FSC chain of custody certificate",
    img: `${IMG}/fsc-chain-of-custody-certificate-wooden-doors-bv-coc-176442.webp`,
    width: 1055,
    height: 1491,
    alt: "FSC chain of custody certificate BV-COC-176442 held by Zhejiang Tofine Commercial and Trade Co., Ltd. for trading of FSC certified wooden doors and door frames, valid to 23 October 2028",
    caption: "FSC chain of custody BV-COC-176442 — held by Zhejiang Tofine Commercial and Trade Co., Ltd., valid to 2028-10-23.",
    tags: "FSC chain of custody, BV-COC-176442, wooden doors, door frames, Zhejiang Tofine",
    intro:
      "FSC chain of custody certification for wooden doors and door frames is held by Zhejiang Tofine Commercial and Trade Co., Ltd. The certificate covers trading of FSC 100% and FSC Mix certified wooden doors and door frames. It is shown with its holder and scope exactly as issued.",
    rows: [
      ["Certificate holder", "Zhejiang Tofine Commercial and Trade Co., Ltd."],
      ["FSC certificate code", "BV-COC-176442"],
      ["Certificate No.", "CN046476/2"],
      ["Standard", "FSC-STD-40-004 V3-1"],
      ["Scope", "Trading of wooden doors and door frames certified FSC 100% and FSC Mix; other wooden products FSC 100%"],
      ["First certified", "2022-04-20"],
      ["Valid until", "2028-10-23"],
      ["Issuing body", "Bureau Veritas Certification Holding (BVCH)"]
    ],
    verify: "Verify the certificate code at info.fsc.org."
  },
  {
    id: "patent",
    title: "Utility model patent — face-recognition smart door",
    img: `${IMG}/utility-model-patent-face-recognition-smart-door-zl202020679078.webp`,
    width: 1054,
    height: 1493,
    alt: "Utility model patent certificate ZL 2020 2 0679078.1 for a face-recognition smart entrance door, held by Jinhua Jumeirah Smart Home Co., Ltd.",
    caption: "Utility model patent ZL 2020 2 0679078.1 — face-recognition smart door, granted 2020-12-22.",
    tags: "utility model patent, face recognition smart door, smart entrance door, ZL202020679078",
    intro:
      "A utility model patent for a face-recognition smart door. A patent is not a product certification; it records the protected design of the smart-door construction.",
    rows: [
      ["Patent holder", "金华筑美智能家居有限公司 (Jinhua Jumeirah Smart Home Co., Ltd.)"],
      ["Patent No.", "ZL 2020 2 0679078.1"],
      ["Grant publication", "CN 212201801 U, 2020-12-22"],
      ["Filed", "2020-04-28"],
      ["Term", "10 years from filing date, subject to the patent register"],
      ["Issuing body", "China National Intellectual Property Administration (CNIPA)"]
    ],
    verify: "Check legal status by patent number in the CNIPA patent search."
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
          This page records the documents we can publish: ISO 9001 and ISO 45001 management system
          certificates, the UL 10C 120-minute steel fire door test, an EN 14351-1 test verification
          for a submitted sample, FSC chain of custody, a utility model patent, and a previously
          held Chinese Class A fire product certificate that has expired. Each document is shown
          with its holder, scope and validity exactly as issued. Test reports apply to the tested
          sample or assembly only — they are not a blanket certification of every door we make, and
          this page does not claim any certification that is not listed here.
        </p>
        <p className={styles.lede}>
          Our factory address is No. 3 Yulan Road, Wuyi, Jinhua, Zhejiang, China 321200. Yulan
          Road is inside the Baihuashan Industrial Zone in Wuyi, which is the address shown on the
          certificates below — both refer to the same factory location.
        </p>

        {documents.map((doc) => (
          <section key={doc.id} id={doc.id} className={styles.card}>
            <h2>{doc.title}</h2>
            <p>{doc.intro}</p>
            <div className={styles.grid}>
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
              <div>
                <table className={styles.table}>
                  <tbody>
                    {doc.rows.map(([label, value]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className={styles.verify}>
                  <strong>How to verify:</strong> {doc.verify}
                </p>
              </div>
            </div>
          </section>
        ))}

        <section className={styles.card}>
          <h2>Other documents</h2>
          <p>
            Company, factory, material, inspection and export documents depend on the product and
            destination market. Tell us the door type, configuration and destination in your
            inquiry and we will confirm which documents apply to that order before quotation.
            Related pages: <Link href="/products/fire-rated-doors">fire-rated doors</Link>,{" "}
            <Link href="/products/steel-core-armored-doors">steel-core armored doors</Link>,{" "}
            <Link href="/products/steel-entry-doors">steel entry doors</Link> and{" "}
            <Link href="/about">about JMR Habitat</Link>.
          </p>
          <p>
            <Link href="/inquiry" className={styles.cta}>Start an inquiry</Link>
          </p>
          <p className={styles.note}>
            MOQ: 1 door for pivot, double, thermal-break and aluminum designs; single steel 5,
            armored 3, fire-rated 8, ventilation 5. Drawing confirmation within 48 hours.
          </p>
        </section>
      </div>
    </main>
  );
}
