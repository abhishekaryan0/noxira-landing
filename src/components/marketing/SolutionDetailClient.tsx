"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { DemoDashboardFrame } from "@/components/shared/DemoDashboardFrame";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { SITE_CONFIG } from "@/lib/constants";
import type { SolutionPageSpec } from "@/data/solutions-pages";

const UnifiedInboxDemo = dynamic(() => import("@/components/demo/UnifiedInboxDemo"));
const SocialChannelsDemo = dynamic(() => import("@/components/demo/SocialChannelsDemo"));
const TeamManagementDemo = dynamic(() => import("@/components/demo/TeamManagementDemo"));
const BroadcastDemo = dynamic(() => import("@/components/demo/BroadcastDemo"));
const WebsiteChatDemo = dynamic(() => import("@/components/demo/WebsiteChatDemo"));

export function SolutionDetailClient({ spec }: { spec: SolutionPageSpec }) {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Solutions for {spec.segment}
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
              <span>Explore in Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 text-sm font-semibold text-[#111827] dark:text-white transition-colors"
            >
              <span>View Plans</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Challenges + How Noxira Helps */}
      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
              Common Operational Gaps
            </div>
            <h2 className="text-lg font-bold text-[#111827] dark:text-white">
              Problems {spec.segment} Face
            </h2>
            <ul className="space-y-3">
              {spec.challenges.map((ch) => (
                <li key={ch} className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {spec.howNoxiraHelps.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                <h3 className="text-sm font-bold text-[#111827] dark:text-white">{item.title}</h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Preview + Practical Workflow */}
      <section className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                Workspace Preview
              </h2>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Illustrative interface using isolated sample data.
              </p>
            </div>
            <DemoBadge />
          </div>

          <DemoDashboardFrame activeTab={spec.previewTab}>
            {spec.previewTab === "inbox" && <UnifiedInboxDemo />}
            {spec.previewTab === "channels" && <SocialChannelsDemo />}
            {spec.previewTab === "team" && <TeamManagementDemo />}
            {spec.previewTab === "broadcast" && <BroadcastDemo />}
            {spec.previewTab === "website-chat" && <WebsiteChatDemo />}
          </DemoDashboardFrame>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {spec.workflowExample.map((w, idx) => (
              <div
                key={w.step}
                className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-4 space-y-1.5"
              >
                <div className="text-[11px] font-mono font-bold text-[#2563EB]">STEP 0{idx + 1}</div>
                <div className="text-sm font-semibold text-[#111827] dark:text-white">{w.step}</div>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">{w.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="text-xs font-semibold text-[#64748B]">Related modules:</span>
            {spec.relevantLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={lnk.href}
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                {lnk.label}
              </Link>
            ))}
          </div>

          {spec.faqs && spec.faqs.length > 0 && (
            <div className="pt-8 border-t border-[#E2E8F0] dark:border-slate-800 space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  Frequently Asked Questions
                </div>
                <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                  {spec.segment} Communication FAQs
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
        </div>
      </section>
    </SiteLayout>
  );
}
