import type { Metadata } from "next";
import { PillarPageClient } from "@/components/marketing/PillarPageClient";
import { JsonLd } from "@/components/JsonLd";
import { PILLAR_PAGES } from "@/data/pillar-pages";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

const spec = PILLAR_PAGES.cpaas;

export const metadata: Metadata = buildPageMetadata({
  title: spec.seoTitle,
  description: spec.seoDescription,
  path: spec.path,
  keywords: spec.keywords,
});

export default function CpaasPlatformPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "CPaaS Platform", path: spec.path },
          ]),
          buildSoftwareApplicationSchema({
            name: "Noxira CPaaS & Omnichannel Platform",
            description: spec.seoDescription,
            url: `${SITE_CONFIG.siteUrl}${spec.path}`,
          }),
          buildFaqSchema(spec.faqs),
        ]}
      />
      <PillarPageClient spec={spec} />
    </>
  );
}
