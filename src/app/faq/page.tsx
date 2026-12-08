import type { Metadata } from "next";
import { FaqPageClient } from "@/components/FaqPageClient";
import { JsonLd } from "@/components/JsonLd";
import { FAQS } from "@/data/faq";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions — Channels, Billing & Routing",
  description:
    "Frequently asked questions about Noxira omnichannel inbox, WhatsApp Business, Telegram Bot and Personal accounts, team permissions, and subscription pricing.",
  path: "/faq",
  keywords: [
    "Noxira FAQ",
    "WhatsApp Business inbox FAQ",
    "Telegram MTProto vs Bot API",
    "omnichannel messaging questions",
  ],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
          buildFaqSchema(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <FaqPageClient />
    </>
  );
}
