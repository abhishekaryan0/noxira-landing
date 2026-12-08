import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SOLUTION_PAGES } from "@/data/solutions-pages";
import { SolutionDetailClient } from "@/components/marketing/SolutionDetailClient";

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
  return {
    title: spec.seoTitle,
    description: spec.seoDescription,
    alternates: { canonical: `/solutions/${spec.slug}` },
    openGraph: {
      title: spec.seoTitle,
      description: spec.seoDescription,
    },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = SOLUTION_PAGES[slug];
  if (!spec) notFound();
  return <SolutionDetailClient spec={spec} />;
}
