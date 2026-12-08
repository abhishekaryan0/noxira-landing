import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCT_PAGES } from "@/data/product-pages";
import { ProductDetailClient } from "@/components/marketing/ProductDetailClient";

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
  return {
    title: spec.seoTitle,
    description: spec.seoDescription,
    alternates: { canonical: `/product/${spec.slug}` },
    openGraph: {
      title: spec.seoTitle,
      description: spec.seoDescription,
    },
  };
}

export default async function ProductFeaturePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = PRODUCT_PAGES[slug];
  if (!spec) notFound();
  return <ProductDetailClient spec={spec} />;
}
