import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCT_PAGES } from "@/data/product-pages";
import { ProductDetailClient } from "@/components/marketing/ProductDetailClient";
import { JsonLd } from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export function generateStaticParams() {
  return Object.keys(PRODUCT_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = PRODUCT_PAGES[slug];
  if (!spec) return {};
  return buildPageMetadata({
    title: spec.seoTitle,
    description: spec.seoDescription,
    path: `/product/${spec.slug}`,
    keywords: spec.keywords,
  });
}

export default async function ProductFeaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = PRODUCT_PAGES[slug];
  if (!spec) notFound();

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Product", path: "/product" },
      { name: spec.title, path: `/product/${spec.slug}` },
    ]),
    buildSoftwareApplicationSchema({
      name: `Noxira ${spec.title}`,
      description: spec.seoDescription,
      url: `${SITE_CONFIG.siteUrl}/product/${spec.slug}`,
      featureList: spec.highlights.map((h) => h.title),
    }),
  ];

  if (spec.faqs && spec.faqs.length > 0) {
    schemas.push(buildFaqSchema(spec.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <ProductDetailClient spec={spec} />
    </>
  );
}
