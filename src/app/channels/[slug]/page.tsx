import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CHANNEL_PAGES } from "@/data/channels-pages";
import { ChannelDetailClient } from "@/components/marketing/ChannelDetailClient";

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
  return {
    title: spec.seoTitle,
    description: spec.seoDescription,
    alternates: { canonical: `/channels/${spec.slug}` },
    openGraph: {
      title: spec.seoTitle,
      description: spec.seoDescription,
    },
  };
}

export default async function ChannelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = CHANNEL_PAGES[slug];
  if (!spec) notFound();
  return <ChannelDetailClient spec={spec} />;
}
