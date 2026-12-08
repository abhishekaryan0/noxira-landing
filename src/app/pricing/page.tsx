import type { Metadata } from "next";
import { PricingClient } from "@/components/PricingClient";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing — SaaS Plans, Seat Limits & Communication Wallet",
  description:
    "Explore Noxira SaaS plans (Starter, Growth, Professional, Business, and Enterprise), included channel slots, team member limits, and modular add-ons.",
  path: "/pricing",
  keywords: [
    "Noxira pricing",
    "business communication platform pricing",
    "omnichannel inbox pricing",
    "WhatsApp Business software plans",
  ],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <PricingClient />
    </>
  );
}
