import LegalPage from "@/components/LegalPage";
import { absoluteUrl } from "@/lib/metadata";

export const metadata = {
  title: "Disclaimer",
  description: "Important limits on JMR Habitat product photos, specifications, performance, and installation information.",
  alternates: { canonical: absoluteUrl("/disclaimer") }
};

export default function Page() {
  return <LegalPage page="disclaimer" />;
}
