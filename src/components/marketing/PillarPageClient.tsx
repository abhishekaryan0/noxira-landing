import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SITE_CONFIG } from "@/lib/constants";

export interface PillarSection {
  eyebrow?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PillarComparisonRow {
  term: string;
  focus: string;
  howNoxiraFits: string;
}

export interface PillarPageSpec {
  path: string;
  eyebrow: string;
  h1: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  sections: PillarSection[];
  comparison?: {
    heading: string;
    subtitle: string;
    rows: PillarComparisonRow[];
  };
  useCases: Array<{ title: string; detail: string; href: string }>;
  faqs: Array<{ question: string; answer: string }>;
  relatedLinks: Array<{ label: string; href: string }>;
}

export function PillarPageClient({ spec }: { spec: PillarPageSpec }) {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
              {spec.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white leading-tight">
              {spec.h1}
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed">
              {spec.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/product"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Interactive Product</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE_CONFIG.loginUrl}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 text-sm font-semibold text-[#111827] dark:text-white transition-colors"
              >
                <span>Open Workspace</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Sections */}
      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {spec.sections.map((section) => (
            <article
              key={section.heading}
              className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
            >
              {section.eyebrow && (
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  {section.eyebrow}
                </div>
              )}
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed"
                >
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {section.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#111827] dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Optional Comparison Table */}
      {spec.comparison && (
        <section className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                Category Clarity
              </div>
              <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                {spec.comparison.heading}
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                {spec.comparison.subtitle}
              </p>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] dark:border-slate-800">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFC] dark:bg-slate-950 border-b border-[#E2E8F0] dark:border-slate-800 text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    <th className="py-3.5 px-5">Platform Category</th>
                    <th className="py-3.5 px-5">Primary Focus</th>
                    <th className="py-3.5 px-5">How Noxira Addresses It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800 text-sm">
                  {spec.comparison.rows.map((row) => (
                    <tr key={row.term} className="bg-white dark:bg-slate-900">
                      <td className="py-4 px-5 font-semibold text-[#111827] dark:text-white whitespace-nowrap">
                        {row.term}
                      </td>
                      <td className="py-4 px-5 text-[#64748B] dark:text-slate-400">
                        {row.focus}
                      </td>
                      <td className="py-4 px-5 text-[#111827] dark:text-slate-300">
                        {row.howNoxiraFits}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Business Use Cases + FAQs + Internal Links */}
      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Practical Applications
              </div>
              <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                How Teams Use Noxira Across Workflows
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {spec.useCases.map((uc) => (
                <Link
                  key={uc.title}
                  href={uc.href}
                  className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2 hover:border-[#2563EB] transition-colors"
                >
                  <h3 className="text-base font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                    {uc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {uc.detail}
                  </p>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] pt-1">
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                Frequently Asked Questions
              </div>
              <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                Common Questions
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {spec.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
                >
                  <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
              Related pages:
            </span>
            {spec.relatedLinks.map((lnk) => (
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
      </section>
    </SiteLayout>
  );
}
