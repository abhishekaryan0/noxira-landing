import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle, ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { FAQS } from "@/data/faq";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Help Center & Frequently Asked Questions",
  description:
    "Find answers about Noxira workspaces, supported channels (WhatsApp, Instagram, Messenger, Telegram), team access, and subscription billing.",
  path: "/resources/help-center",
  keywords: [
    "Noxira help center",
    "Noxira support",
    "omnichannel inbox help",
    "Communication Wallet billing",
  ],
});

export default function HelpCenterPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resources", path: "/resources" },
            { name: "Help Center", path: "/resources/help-center" },
          ]),
          buildFaqSchema(FAQS.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <HelpCircle className="w-4 h-4" />
            <span>Help Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400">
            Clear answers about channels, workspaces, security, and plans in Noxira.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
            >
              <h2 className="text-sm sm:text-base font-bold text-[#111827] dark:text-white">
                {item.q}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div>
              <div className="text-sm font-bold text-[#111827] dark:text-white">
                Need help with your workspace?
              </div>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Reach our team directly with your questions or onboarding requirements.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
            >
              <span>Contact Noxira</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
