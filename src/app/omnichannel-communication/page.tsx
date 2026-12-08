import type { Metadata } from "next";
import { PillarPageClient } from "@/components/marketing/PillarPageClient";
import { JsonLd } from "@/components/JsonLd";
import { PILLAR_PAGES } from "@/data/pillar-pages";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

const spec = PILLAR_PAGES.omnichannel;

export const metadata: Metadata = buildPageMetadata({
  title: spec.seoTitle,
  description: spec.seoDescription,
  path: spec.path,
  keywords: spec.keywords,
});

export default function OmnichannelCommunicationPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Omnichannel Communication", path: spec.path },
          ]),
          buildFaqSchema(spec.faqs),
        ]}
      />
      <PillarPageClient spec={spec} />
    </>
  );
}
