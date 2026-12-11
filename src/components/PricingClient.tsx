"use client";

import React, { useState } from "react";
import { Check, X, Sparkles, Wallet, Plus, ArrowRight, Building2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { ContactSalesModal } from "@/components/ContactSalesModal";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { SEEDED_PLANS, SEEDED_ADDONS } from "@/data/pricing-catalog";
import { SITE_CONFIG } from "@/lib/constants";

export function PricingClient() {
  const [interval, setInterval] = useState<"MONTHLY" | "ANNUAL">("MONTHLY");
  const [contactOpen, setContactOpen] = useState(false);

  const publicPlans = SEEDED_PLANS.filter((p) => !p.isEnterprise);
  const enterprisePlan = SEEDED_PLANS.find((p) => p.isEnterprise);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        onSelectExplorerTab={() => {}}
      />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="relative bg-[#101D35] text-white pt-28 pb-12 overflow-hidden border-b border-white/10">
          <SectionBackdrop variant="navy" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold tracking-wider uppercase text-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-teal-400" />
              Transparent SaaS Pricing
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Plans Built for Every Stage of Customer Growth.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              All plans include a 14-day trial and full access to the Noxira Unified Inbox. WhatsApp
              Business conversation charges are metered separately in your Communication Wallet.
            </p>

            {/* Billing Interval Toggle */}
            <div className="pt-2 flex justify-center">
              <div className="inline-flex rounded-xl border border-white/15 bg-white/10 p-1">
                <button
                  type="button"
                  onClick={() => setInterval("MONTHLY")}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    interval === "MONTHLY"
                      ? "bg-[#2563EB] text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  type="button"
                  onClick={() => setInterval("ANNUAL")}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 ${
                    interval === "ANNUAL"
                      ? "bg-[#2563EB] text-white"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  <span>Annual Billing</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#0D9488] text-white text-[10px]">
                    2 Months Free
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Seeded Public Plans */}
        <section className="py-12 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {publicPlans.map((plan) => {
                const price =
                  interval === "ANNUAL" ? plan.annualPrice : plan.monthlyPrice;
                const effectiveMonthly =
                  interval === "ANNUAL"
                    ? Math.round(plan.annualPrice / 12)
                    : plan.monthlyPrice;

                return (
                  <div
                    key={plan.key}
                    className={`rounded-2xl border bg-white dark:bg-slate-900 p-6 flex flex-col justify-between transition-all ${
                      plan.isFeatured
                        ? "border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-lg relative"
                        : "border-[#E2E8F0] dark:border-slate-800 shadow-sm"
                    }`}
                  >
                    {plan.isFeatured && (
                      <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold uppercase tracking-wider">
                        Most Popular
                      </div>
                    )}

                    <div className="space-y-4">
                      <div>
                        <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                          {plan.name}
                        </h2>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 min-h-[34px]">
                          {plan.description}
                        </p>
                      </div>

                      <div className="pb-4 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-extrabold text-[#111827] dark:text-white">
                            ₹{price.toLocaleString("en-IN")}
                          </span>
                          <span className="text-xs text-[#64748B] dark:text-slate-400">
                            / {interval === "ANNUAL" ? "year" : "month"}
                          </span>
                        </div>
                        {interval === "ANNUAL" && (
                          <div className="text-[11px] font-medium text-[#0D9488] mt-1">
                            ₹{effectiveMonthly.toLocaleString("en-IN")}/mo effective • 14-day trial
                          </div>
                        )}
                        {interval === "MONTHLY" && (
                          <div className="text-[11px] text-[#64748B] dark:text-slate-400 mt-1">
                            {plan.trialDays}-day free trial included
                          </div>
                        )}
                      </div>

                      {/* Seeded Plan Allowances */}
                      <div className="space-y-1.5 text-xs">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                          Included Allowances
                        </div>
                        <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
                          <span className="text-[#64748B] dark:text-slate-400">Team Seats:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.seats}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">WhatsApp:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.whatsapp}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">FB / IG:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.facebook.split(" ")[0]} / {plan.limits.instagram.split(" ")[0]}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">Telegram Bots:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.telegramBot}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">Telegram Personal:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.telegramPersonal}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">Web Widgets:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.widgets}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">Contacts:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.contacts}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">Broadcasts:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.broadcastsPerMonth}
                          </span>
                          <span className="text-[#64748B] dark:text-slate-400">Recipients:</span>
                          <span className="font-semibold text-[#111827] dark:text-white text-right">
                            {plan.limits.broadcastRecipientsPerMonth}
                          </span>
                        </div>
                      </div>

                      {/* Seeded Feature Flags */}
                      <div className="space-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                          Features
                        </div>
                        {plan.features.map((f) => (
                          <div key={f.label} className="flex items-start gap-2 text-xs">
                            {f.enabled ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            ) : (
                              <X className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                            )}
                            <span
                              className={
                                f.enabled
                                  ? "text-[#111827] dark:text-slate-200"
                                  : "text-slate-400 dark:text-slate-600 line-through"
                              }
                            >
                              {f.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
                      {plan.additionalSeatPrice && plan.additionalChannelPrice && (
                        <div className="text-[10px] text-[#64748B] dark:text-slate-400 text-center">
                          Extra Seat: ₹{plan.additionalSeatPrice}/mo • Extra Channel: ₹
                          {plan.additionalChannelPrice}/mo
                        </div>
                      )}
                      <a
                        href={SITE_CONFIG.loginUrl}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                          plan.isFeatured
                            ? "bg-[#2563EB] hover:bg-blue-700 text-white"
                            : "bg-[#101D35] dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white"
                        }`}
                      >
                        <span>Get Started with {plan.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Seeded Enterprise Custom Plan Banner */}
            {enterprisePlan && (
              <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
                    <Building2 className="w-4 h-4" />
                    <span>Enterprise Plan</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#111827] dark:text-white">
                    Custom Infrastructure &amp; Unlimited Allowances
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-slate-400">
                    {enterprisePlan.description} Includes unlimited seats, channels, contacts,
                    broadcasts, and broadcast recipients.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#101D35] dark:bg-[#2563EB] hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
                >
                  <span>Contact Sales for Enterprise</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Seeded Add-Ons & Communication Wallet Separation */}
        <section className="bg-white dark:bg-slate-900 py-12 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl mx-auto text-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                Modular Add-ons
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
                Expand Seats, Channels &amp; Capabilities Anytime
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                Attach individual capacity packs or feature add-ons directly from your Subscription
                &amp; Plans workspace.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SEEDED_ADDONS.map((addon) => (
                <div
                  key={addon.key}
                  className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111827] dark:text-white">
                        <Plus className="w-3.5 h-3.5 text-[#2563EB]" />
                        {addon.name}
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1.5">
                      {addon.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-baseline justify-between">
                    <span className="text-base font-extrabold text-[#111827] dark:text-white">
                      ₹{addon.price.toLocaleString("en-IN")}
                    </span>
                    <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                      {addon.unitLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Wallet Separation Banner */}
            <div className="rounded-xl border border-teal-200 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/20 p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-teal-100 dark:bg-teal-900/50 text-[#0D9488] dark:text-teal-400 flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <div className="text-sm font-bold text-[#111827] dark:text-white">
                  Communication Wallet is Metered Separately
                </div>
                <p className="text-xs text-[#64748B] dark:text-slate-300 leading-relaxed">
                  Your SaaS plan covers platform access, seats, channels, and broadcast allowances.
                  Provider messaging fees (such as WhatsApp Business conversations) are billed
                  separately through your prepaid Communication Wallet with full transaction-level
                  transparency.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCtaAndFooter onOpenContact={() => setContactOpen(true)} />
      <ContactSalesModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
