import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { COMPARISON_PAGES, getComparisonPage } from "@/data/compare-pages";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";

export function generateStaticParams() {
  return COMPARISON_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparisonPage(slug);
  if (!page) {
    return buildPageMetadata({
      title: "Comparison Not Found",
      description: "The requested comparison page could not be found.",
      path: `/compare/${slug}`,
      noindex: true,
    });
  }
  return buildPageMetadata({
    title: page.seoTitle,
    description: page.description,
    path: `/compare/${page.slug}`,
    type: "article",
    modifiedTime: page.lastReviewed,
  });
}

export default async function CompareDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getComparisonPage(slug);
  if (!page) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.seoTitle,
    description: page.description,
    dateModified: page.lastReviewed,
    author: { "@type": "Organization", name: SITE_CONFIG.name },
    publisher: { "@type": "Organization", name: SITE_CONFIG.name },
    mainEntityOfPage: `${SITE_CONFIG.siteUrl}/compare/${page.slug}`,
  };

  return (
    <SiteLayout>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Compare", path: "/compare" },
            { name: page.title, path: `/compare/${page.slug}` },
          ]),
          articleSchema,
        ]}
      />

      <section className="bg-white dark:bg-slate-900 pt-12 pb-10 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Comparisons</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] dark:text-slate-400">
            <span className="font-semibold uppercase tracking-wider text-[#0D9488]">
              {page.category}
            </span>
            <span>&middot;</span>
            <span>Last reviewed: {page.lastReviewed}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
            {page.title}
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed max-w-3xl">
            {page.intro}
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Comparison Table */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-[#E2E8F0] dark:border-slate-800 text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-300">
                    <th className="py-3.5 px-5">Evaluation Criterion</th>
                    <th className="py-3.5 px-5 text-[#2563EB]">{page.subjectA}</th>
                    <th className="py-3.5 px-5">{page.subjectB}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800">
                  {page.rows.map((row) => (
                    <tr key={row.criterion}>
                      <td className="py-4 px-5 font-semibold text-[#111827] dark:text-white align-top w-56">
                        {row.criterion}
                      </td>
                      <td className="py-4 px-5 text-[#334155] dark:text-slate-300 align-top leading-relaxed">
                        {row.noxira}
                      </td>
                      <td className="py-4 px-5 text-[#64748B] dark:text-slate-400 align-top leading-relaxed">
                        {row.alternative}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Decision Guidance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                When {page.subjectA} Fits Best
              </h2>
              <ul className="space-y-2.5 text-sm text-[#334155] dark:text-slate-300">
                {page.whenToChooseNoxira.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                When to Consider {page.subjectB}
              </h2>
              <ul className="space-y-2.5 text-sm text-[#64748B] dark:text-slate-400">
                {page.whenToConsiderAlternative.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Known Limitations */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 p-6 space-y-2.5">
            <h2 className="text-base font-bold text-[#111827] dark:text-white">
              Important Considerations &amp; Limitations
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#64748B] dark:text-slate-400">
              {page.limitations.map((lim) => (
                <li key={lim}>{lim}</li>
              ))}
            </ul>
          </div>

          {/* Related Links */}
          <div className="flex flex-wrap items-center gap-3">
            {page.relatedLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 text-xs font-semibold text-[#2563EB] hover:border-[#2563EB] transition-colors"
              >
                <span>{lnk.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
