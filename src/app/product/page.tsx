import type { Metadata } from "next";
import { ProductExplorerPageClient } from "@/components/marketing/ProductExplorerPageClient";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Product Overview & Interactive Workspace Explorer",
  description:
    "Explore Noxira's Unified Inbox, Social Messaging, Team Management, Contacts & CRM, Broadcasts, Automation, Website Live Chat, and Analytics in an interactive demo.",
  path: "/product",
  keywords: [
    "Noxira product overview",
    "interactive product explorer",
    "unified inbox software",
    "business communication software",
  ],
});

export default function ProductPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Product", path: "/product" },
          ]),
          buildSoftwareApplicationSchema({
            url: "https://noxira.in/product",
          }),
        ]}
      />
      <ProductExplorerPageClient />
    </>
  );
}
