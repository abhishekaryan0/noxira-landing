import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Library } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { GLOSSARY_TERMS } from "@/data/glossary";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Communication & CPaaS Glossary",
  description:
    "Definitions of CPaaS, omnichannel communication, Unified Inbox, Round Robin routing, Telegram MTProto vs. Bot API, and Communication Wallet.",
  path: "/resources/glossary",
  keywords: [
    "CPaaS glossary",
    "omnichannel messaging glossary",
    "Unified Inbox definition",
    "Telegram MTProto vs Bot API",
  ],
});

export default function GlossaryPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: "Glossary", path: "/resources/glossary" },
        ])}
      />
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <Library className="w-4 h-4" />
            <span>Terminology</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            CPaaS &amp; Omnichannel Communication Glossary
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Clear, practical definitions of the messaging, routing, and platform concepts used across
            Noxira.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {GLOSSARY_TERMS.map((item) => (
            <div
              key={item.term}
              className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2.5"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0D9488]">
                {item.category}
              </div>
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">{item.term}</h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                {item.definition}
              </p>
              {item.relatedHref && item.relatedLabel && (
                <Link
                  href={item.relatedHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline pt-1"
                >
                  <span>{item.relatedLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
