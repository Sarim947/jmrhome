import { preload } from "react-dom";
import HomePageClient from "@/components/HomePageClient";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Custom Front Doors & Entrance Systems | JMR Habitat",
  absoluteTitle: true,
  description:
    "Custom front doors made to your project dimensions. Explore pivot, aluminum, steel and glass entrance doors with finish, glazing and hardware options.",
  keywords: ["custom front doors", "custom entrance doors", "architectural entrance doors", "custom entry doors"],
  path: "/"
});

export default function HomePage() {
  // Preload the LCP hero (responsive variants matching HomePageClient <picture>)
  // so the browser discovers it in <head> instead of after CSS/JS parsing.
  preload("/assets/images/hero/hero-main-mobile.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 640px)",
    imageSrcSet:
      "/assets/images/hero/hero-main-mobile-546.webp 546w, /assets/images/hero/hero-main-mobile.webp 728w",
    imageSizes: "calc(100vw - 48px)"
  });
  preload("/assets/images/hero/hero-main-1280.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 641px)",
    imageSrcSet:
      "/assets/images/hero/hero-main-960.webp 960w, /assets/images/hero/hero-main-1280.webp 1280w, /assets/images/hero/hero-main.webp 1950w",
    imageSizes: "(max-width: 1148px) calc(100vw - 48px), 1100px"
  });
  return <HomePageClient />;
}
