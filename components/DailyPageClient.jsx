"use client";

import Link from "next/link";
import { useState } from "react";
import { DailyCard } from "@/components/Cards";
import Modal from "@/components/Modal";
import { DailyModalContent } from "@/components/ModalContent";
import SiteShell from "@/components/SiteShell";
import { dailyWorks } from "@/lib/data";

export default function DailyPageClient() {
  const [selected, setSelected] = useState(null);

  return (
    <SiteShell>
      <main>
        <div className="container section">
          <h1 className="page-heading">Daily Works: Custom Entrance Door Builds</h1>
          <p style={{ maxWidth: "72ch", lineHeight: 1.7 }}>
            Daily Works is the workshop record of JMR Habitat (Jinhua Jumeirah Smart Home Co., Ltd.,
            manufacturing in Wuyi, Jinhua, Zhejiang, China since 2012): real photographs and renders of
            custom pivot, steel, aluminum and glass entrance doors as they are built, finished and
            prepared for projects in 30+ countries. Each entry shows the design, materials and build
            notes for that door, so architects, builders and distributors can check how a pictured
            design is actually made before specifying it.
          </p>
          <div className="daily-grid">
            {dailyWorks.map((work) => (
              <DailyCard key={work.id} work={work} onClick={() => setSelected(work)} />
            ))}
          </div>
          <section style={{ marginTop: "3rem", maxWidth: "72ch", lineHeight: 1.7 }}>
            <h2 className="page-heading" style={{ fontSize: "1.5rem" }}>What these workshop photos show</h2>
            <p>
              The factory runs 15,000 m² with a 300+ team and about 2,000 doors per month under ISO 9001
              and ISO 14001. MOQ is 1 door for pivot, double, thermal-break and aluminum designs, 5 doors for a single steel door, 3 for a single armored door, 8 for fire-rated and 5 for ventilation doors; sample lead time is 25 days
              and production 30-45 days, FOB Shanghai/Ningbo with DDP available. To order a door like the
              ones pictured, browse the <Link href="/door-designs">door designs</Link>, check the
              <Link href="/guides"> measuring and handing guides</Link>, then
              <Link href="/inquiry"> send dimensions or drawings for a quotation</Link>.
            </p>
          </section>
          <Link href="/" className="back-link" style={{ marginTop: "1.5rem" }}>
            <i className="fas fa-arrow-left" /> Back to Home
          </Link>
        </div>
      </main>
      <Modal onClose={() => setSelected(null)}>{selected ? <DailyModalContent work={selected} /> : null}</Modal>
    </SiteShell>
  );
}
