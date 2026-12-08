import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { getPublishedBlogPost, getPublishedBlogPosts } from "@/data/blog-posts";
import { buildArticleSchema, buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getPublishedBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedBlogPost(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/resources/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPublishedBlogPost(slug);
  if (!post) notFound();

  const articlePath = `/resources/blog/${post.slug}`;

  return (
    <SiteLayout>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Blog", path: "/resources/blog" },
            { name: post.title, path: articlePath },
          ]),
          buildArticleSchema({
            title: post.title,
            description: post.description,
            path: articlePath,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
          }),
        ]}
      />

      <article>
        <section className="bg-white dark:bg-slate-900 pt-14 pb-10 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Link
              href="/resources/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Blog</span>
            </Link>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              <span>{post.cluster}</span>
              <span className="text-[#64748B] dark:text-slate-400">•</span>
              <span className="text-[#64748B] dark:text-slate-400">{post.readingTime}</span>
              <span className="text-[#64748B] dark:text-slate-400">•</span>
              <span className="text-[#64748B] dark:text-slate-400">Updated {post.updatedAt}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white leading-tight">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed">
              {post.description}
            </p>
          </div>
        </section>

        <section className="bg-[#F8FAFC] dark:bg-slate-950 py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-sm text-[#111827] dark:text-slate-200 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="pt-6 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                  Related pages:
                </span>
                {post.internalLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    {lnk.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                  {post.cta.heading}
                </h2>
                <p className="text-sm text-[#64748B] dark:text-slate-400">{post.cta.detail}</p>
              </div>
              <Link
                href={post.cta.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors shrink-0"
              >
                <span>{post.cta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}
