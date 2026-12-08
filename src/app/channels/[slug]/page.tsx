import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CHANNEL_PAGES } from "@/data/channels-pages";
import { ChannelDetailClient } from "@/components/marketing/ChannelDetailClient";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(CHANNEL_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spec = CHANNEL_PAGES[slug];
  if (!spec) return {};
  return buildPageMetadata({
    title: spec.seoTitle,
    description: spec.seoDescription,
    path: `/channels/${spec.slug}`,
    keywords: spec.keywords,
  });
}

export default async function ChannelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = CHANNEL_PAGES[slug];
  if (!spec) notFound();

  const schemas: Array<Record<string, unknown>> = [
    buildBreadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Channels", path: "/channels" },
      { name: spec.name, path: `/channels/${spec.slug}` },
    ]),
  ];

  if (spec.faqs && spec.faqs.length > 0) {
    schemas.push(buildFaqSchema(spec.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <ChannelDetailClient spec={spec} />
    </>
  );
}
