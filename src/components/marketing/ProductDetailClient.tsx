"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { DemoDashboardFrame } from "@/components/shared/DemoDashboardFrame";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { SITE_CONFIG } from "@/lib/constants";
import type { ProductPageSpec } from "@/data/product-pages";

function DemoLoading() {
  return (
    <div className="p-12 text-center text-sm text-[#64748B] dark:text-slate-400">
      Loading interactive demonstration...
    </div>
  );
}

const UnifiedInboxDemo = dynamic(() => import("@/components/demo/UnifiedInboxDemo"), { loading: DemoLoading });
const SocialChannelsDemo = dynamic(() => import("@/components/demo/SocialChannelsDemo"), { loading: DemoLoading });
const TeamManagementDemo = dynamic(() => import("@/components/demo/TeamManagementDemo"), { loading: DemoLoading });
const ContactsDemo = dynamic(() => import("@/components/demo/ContactsDemo"), { loading: DemoLoading });
const BroadcastDemo = dynamic(() => import("@/components/demo/BroadcastDemo"), { loading: DemoLoading });
const AutomationDemo = dynamic(() => import("@/components/demo/AutomationDemo"), { loading: DemoLoading });
const WebsiteChatDemo = dynamic(() => import("@/components/demo/WebsiteChatDemo"), { loading: DemoLoading });
const AnalyticsDemo = dynamic(() => import("@/components/demo/AnalyticsDemo"), { loading: DemoLoading });
const SubscriptionDemo = dynamic(() => import("@/components/demo/SubscriptionDemo"), { loading: DemoLoading });

function renderDemo(tab: ProductPageSpec["demoTab"]) {
  switch (tab) {
    case "inbox":
      return <UnifiedInboxDemo />;
    case "channels":
      return <SocialChannelsDemo />;
    case "team":
      return <TeamManagementDemo />;
    case "contacts":
      return <ContactsDemo />;
    case "broadcast":
      return <BroadcastDemo />;
    case "automation":
      return <AutomationDemo />;
    case "website-chat":
      return <WebsiteChatDemo />;
    case "analytics":
      return <AnalyticsDemo />;
    case "subscription":
      return <SubscriptionDemo />;
  }
}

export function ProductDetailClient({ spec }: { spec: ProductPageSpec }) {
  const [showDemo] = useState(true);

  return (
    <SiteLayout>
      {/* Clean Light SaaS Hero */}
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-800 text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
              {spec.eyebrow}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white leading-tight">
              {spec.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] dark:text-slate-400 leading-relaxed">
              {spec.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.loginUrl}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                <span>Open in Noxira</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/product"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 text-sm font-semibold text-[#111827] dark:text-white transition-colors"
              >
                <span>Explore All Modules</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Preview */}
      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">
              {spec.demoCaption}
            </p>
            <DemoBadge />
          </div>
          {showDemo && (
            <DemoDashboardFrame activeTab={spec.demoTab}>
              {renderDemo(spec.demoTab)}
            </DemoDashboardFrame>
          )}
        </div>
      </section>

      {/* Key Capabilities + Workflow */}
      <section className="bg-white dark:bg-slate-900 py-16 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {spec.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 space-y-2"
              >
                <h2 className="text-sm font-bold text-[#111827] dark:text-white">{item.title}</h2>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                How It Works
              </div>
              <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                End-to-End Workflow in Noxira
              </h2>
              <div className="space-y-3 pt-1">
                {spec.workflow.map((w) => (
                  <div
                    key={w.step}
                    className="flex items-start gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 p-4 bg-[#F8FAFC] dark:bg-slate-950"
                  >
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#2563EB]">
                      {w.step}
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-[#111827] dark:text-white">
                        {w.title}
                      </div>
                      <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
                        {w.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                <ShieldCheck className="w-4 h-4" />
                <span>Operational Controls</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                Built for Workspace Reliability
              </h3>
              <ul className="space-y-3">
                {spec.controls.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {spec.faqs && spec.faqs.length > 0 && (
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-800 space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Common Questions
                </div>
                <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                  {spec.title} FAQs
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {spec.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                      {faq.question}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {spec.relatedLinks && spec.relatedLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <span className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                Explore related capabilities:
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
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
