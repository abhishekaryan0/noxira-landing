import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Scale } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { COMPARISON_PAGES } from "@/data/compare-pages";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Compare Omnichannel Messaging & Shared Inbox Platforms",
  description:
    "Factual comparisons and buyer guides for evaluating Noxira alongside other omnichannel business messaging and shared inbox platforms.",
  path: "/compare",
  keywords: [
    "Noxira comparison",
    "Noxira vs SaleSmartly",
    "omnichannel messaging platform comparison",
    "shared inbox software comparison",
  ],
});

export default function CompareIndexPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Compare", path: "/compare" },
        ])}
      />

      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <Scale className="w-3.5 h-3.5" />
            <span>Comparisons &amp; Buyer Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            Compare Omnichannel Business Messaging Platforms
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Transparent, criteria-based comparisons covering channel coverage, multi-account
            management, team inbox collaboration, and limitations.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPARISON_PAGES.map((item) => (
            <Link
              key={item.slug}
              href={`/compare/${item.slug}`}
              className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between gap-4 hover:border-[#2563EB] transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-wider text-[#0D9488]">
                    {item.category}
                  </span>
                  <span className="text-[#64748B] dark:text-slate-400">
                    Reviewed {item.lastReviewed}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                <span>Read Comparison</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
