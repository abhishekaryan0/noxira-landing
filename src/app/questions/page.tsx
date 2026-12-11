import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { AEO_QUESTIONS } from "@/data/questions";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Questions & Answers — Omnichannel Messaging & Unified Inbox",
  description:
    "Direct answers to common questions about omnichannel inboxes, managing multiple WhatsApp Business accounts, team routing, contacts, broadcasts, and Telegram.",
  path: "/questions",
  keywords: [
    "what is an omnichannel inbox",
    "manage multiple WhatsApp accounts",
    "shared inbox vs unified inbox",
    "business messaging questions",
  ],
});

export default function QuestionsPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Questions", path: "/questions" },
          ]),
          buildFaqSchema(
            AEO_QUESTIONS.map((q) => ({
              question: q.question,
              answer: `${q.directAnswer} ${q.context}`,
            }))
          ),
        ]}
      />

      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Knowledge Q&amp;A</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            Direct Answers on Omnichannel Business Communication
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Clear explanations of unified inboxes, multi-account messaging, team collaboration,
            contact organization, and broadcast campaigns.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {AEO_QUESTIONS.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-3"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                {item.category}
              </div>
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                {item.question}
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#1E293B] dark:text-slate-200 leading-relaxed">
                {item.directAnswer}
              </p>
              <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                {item.context}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                {item.links.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    <span>{lnk.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
