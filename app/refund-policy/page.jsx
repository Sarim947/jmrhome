import LegalPage from "@/components/LegalPage";
import { absoluteUrl } from "@/lib/metadata";

export const metadata = {
  title: "Refund Policy",
  description: "How cancellations, manufacturing issues, transit damage, and refunds are handled for custom JMR Habitat doors.",
  alternates: { canonical: absoluteUrl("/refund-policy") }
};

export default function Page() {
  return <LegalPage page="refund" />;
}
