import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { getPublishedBlogPosts } from "@/data/blog-posts";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog — CPaaS, Omnichannel & Business Messaging Insights",
  description:
    "Read practical guides on CPaaS, omnichannel customer communication, WhatsApp Business broadcasts, shared team inboxes, and messaging automation.",
  path: "/resources/blog",
  keywords: [
    "CPaaS blog",
    "omnichannel communication blog",
    "WhatsApp Business messaging guide",
    "shared team inbox guide",
  ],
});

export default function BlogIndexPage() {
  const posts = getPublishedBlogPosts();

  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Blog", path: "/resources/blog" },
        ])}
      />
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <FileText className="w-4 h-4" />
            <span>Noxira Editorial</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            Business Communication &amp; Omnichannel Blog
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Practical, accurate guides for decision-makers, support leads, and marketing teams
            building connected customer messaging operations.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/resources/blog/${post.slug}`}
              className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between space-y-4 hover:border-[#2563EB] transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-wider">
                  <span className="text-[#0D9488]">{post.cluster}</span>
                  <span className="text-[#64748B] dark:text-slate-400">{post.readingTime}</span>
                </div>
                <h2 className="text-lg font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {post.description}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] pt-1">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
