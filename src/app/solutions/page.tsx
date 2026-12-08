import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { SOLUTIONS_MENU_ITEMS } from "@/lib/navigation";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Solutions by Team & Business Type — SMBs, Agencies, Ecommerce & Support",
  description:
    "See how small businesses, marketing agencies, ecommerce brands, customer support, sales, and marketing teams use Noxira to organize customer communication.",
  path: "/solutions",
  keywords: [
    "business messaging solutions",
    "CPaaS for small businesses",
    "omnichannel platform for ecommerce",
    "messaging platform for agencies",
  ],
});

export default function SolutionsOverviewPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ])}
      />
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Solutions
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            Built for Teams That Run on Customer Conversations.
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Explore practical workflows for small businesses, agencies, ecommerce, support queues,
            and marketing teams.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTIONS_MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#0D9488] transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-[#0D9488] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#111827] dark:text-white">{item.title}</h2>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488]">
                  <span>View workflow</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
