import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOLUTION_PAGES } from "@/data/solutions-pages";
import { SolutionDetailClient } from "@/components/marketing/SolutionDetailClient";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(SOLUTION_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = SOLUTION_PAGES[slug];
  if (!spec) return {};
  return buildPageMetadata({
    title: spec.seoTitle,
    description: spec.seoDescription,
    path: `/solutions/${spec.slug}`,
    keywords: spec.keywords,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = SOLUTION_PAGES[slug];
  if (!spec) notFound();

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Solutions", path: "/solutions" },
      { name: spec.segment, path: `/solutions/${spec.slug}` },
    ]),
  ];

  if (spec.faqs && spec.faqs.length > 0) {
    schemas.push(buildFaqSchema(spec.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <SolutionDetailClient spec={spec} />
    </>
  );
}
