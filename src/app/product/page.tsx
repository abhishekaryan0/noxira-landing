import type { Metadata } from "next";
import { ProductExplorerPageClient } from "@/components/marketing/ProductExplorerPageClient";

export const metadata: Metadata = {
  title: "Product Overview & Interactive Explorer | Noxira",
  description:
    "Explore Noxira's Unified Inbox, Social Messaging, Team Management, Contacts, Broadcasts, Automation, Website Live Chat, and Analytics in an interactive demo.",
  alternates: { canonical: "/product" },
};

export default function ProductPage() {
  return <ProductExplorerPageClient />;
}
