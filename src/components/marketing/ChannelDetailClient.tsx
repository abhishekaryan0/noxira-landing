"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import {
  WhatsAppIcon,
  InstagramIcon,
  MessengerIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "@/components/ChannelIcons";
import { SITE_CONFIG } from "@/lib/constants";
import type { ChannelPageSpec } from "@/data/channels-pages";

function getChannelIcon(slug: string) {
  switch (slug) {
    case "whatsapp":
      return { Icon: WhatsAppIcon, bg: "bg-[#E8F8EE] text-[#128C7E]" };
    case "instagram":
      return { Icon: InstagramIcon, bg: "bg-pink-50 text-pink-600" };
    case "facebook-messenger":
      return { Icon: MessengerIcon, bg: "bg-blue-50 text-[#0084FF]" };
    case "telegram":
      return { Icon: TelegramIcon, bg: "bg-sky-50 text-[#0088cc]" };
    default:
      return { Icon: WebsiteChatIcon, bg: "bg-indigo-50 text-indigo-600" };
  }
}

export function ChannelDetailClient({ spec }: { spec: ChannelPageSpec }) {
  const { Icon, bg } = getChannelIcon(spec.slug);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2.5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                {spec.name} Integration
              </span>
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
                <span>Connect in Noxira</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/product"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 text-sm font-semibold text-[#111827] dark:text-white transition-colors"
              >
                <span>Explore Platform</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Telegram Dual Mode Section (Personal MTProto vs Bot API) */}
      {spec.telegramModes && (
        <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Two Separate Connection Types
              </div>
              <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                Telegram Personal Account vs. Telegram Bot
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                Noxira keeps Personal Account (MTProto) and BotFather Bot API integrations completely independent.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {[spec.telegramModes.personal, spec.telegramModes.bot].map((mode) => (
                <div
                  key={mode.title}
                  className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
                >
                  <h3 className="text-lg font-bold text-[#111827] dark:text-white">{mode.title}</h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {mode.summary}
                  </p>
                  <ul className="space-y-2.5 pt-1">
                    {mode.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs text-[#111827] dark:text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Architecture & Setup Steps */}
      <section className="bg-white dark:bg-slate-900 py-16 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                What This Integration Does
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                {spec.whatItDoes}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                How to Connect in Noxira
              </h2>
              <div className="space-y-3">
                {spec.howToConnect.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-4"
                  >
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#2563EB]">
                      0{i + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#111827] dark:text-slate-200 leading-relaxed">
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 p-5 space-y-2">
                <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                  Incoming &amp; Outgoing Messages
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {spec.incomingAndReply}
                </p>
              </div>
              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 p-5 space-y-2">
                <h3 className="text-sm font-bold text-[#111827] dark:text-white">
                  Unified Inbox Integration
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {spec.inboxIntegration}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <AlertCircle className="w-4 h-4" />
                <span>Prerequisites &amp; Scope</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                Before Connecting {spec.name}
              </h3>
              <ul className="space-y-3">
                {spec.prerequisites.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Channel FAQs & Related Internal Links */}
      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {spec.faqs && spec.faqs.length > 0 && (
            <div className="space-y-5">
              <div className="space-y-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                  Common Questions
                </div>
                <h2 className="text-2xl font-bold text-[#111827] dark:text-white">
                  {spec.name} Integration FAQs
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
                Related platform capabilities:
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
