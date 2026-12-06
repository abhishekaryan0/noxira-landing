import type { Metadata } from "next";
import { FaqPageClient } from "@/components/FaqPageClient";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Noxira omnichannel inbox, WhatsApp Business, team permissions, and subscription pricing.",
};

export default function FaqPage() {
  return <FaqPageClient />;
}
