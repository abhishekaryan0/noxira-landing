import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Noxira — Book a Demo & Workspace Onboarding",
  description:
    "Contact the Noxira team for workspace onboarding, WhatsApp Business and multi-channel setup, team routing configuration, or Enterprise communication plans.",
  path: "/contact",
  keywords: [
    "contact Noxira",
    "book Noxira demo",
    "business messaging onboarding",
    "WhatsApp Business setup support",
  ],
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <ContactPageClient />
    </>
  );
}
