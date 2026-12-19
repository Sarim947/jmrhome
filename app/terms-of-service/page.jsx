import LegalPage from "@/components/LegalPage";
import { absoluteUrl } from "@/lib/metadata";

export const metadata = {
  title: "Terms of Service",
  description: "Terms for using the JMR Habitat website and specifying custom entrance doors.",
  alternates: { canonical: absoluteUrl("/terms-of-service") }
};

export default function Page() {
  return <LegalPage page="terms" />;
}
