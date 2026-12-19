import LegalPage from "@/components/LegalPage";
import { absoluteUrl } from "@/lib/metadata";

export const metadata = {
  title: "Privacy Policy",
  description: "How JMR Habitat handles inquiry information, analytics, and cookies on jmrhabitat.com.",
  alternates: { canonical: absoluteUrl("/privacy-policy") }
};

export default function Page() {
  return <LegalPage page="privacy" />;
}
