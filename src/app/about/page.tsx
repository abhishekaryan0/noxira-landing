import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Noxira — Omnichannel Business Communication Platform",
  description:
    "Learn how Noxira unifies WhatsApp Business, Facebook Messenger, Instagram Direct, Telegram, and Website Live Chat into one structured multi-tenant communication workspace.",
  path: "/about",
  keywords: [
    "about Noxira",
    "business communication platform",
    "CPaaS platform",
    "omnichannel customer communication",
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <AboutPageClient />
    </>
  );
}
