"use client";

import React, { useState } from "react";
import { CreditCard, Wallet, Users, Radio, Send, Zap, CheckCircle2, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { DEMO_PLANS, DEMO_CURRENT_USAGE } from "@/data/demo-subscription";

export default function SubscriptionDemo() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>("professional");
  const [billingInterval, setBillingInterval] = useState<"MONTHLY" | "ANNUAL">("MONTHLY");

  const activePlan = DEMO_PLANS.find((p) => p.id === selectedPlanId) || DEMO_PLANS[1];
  const displayPrice =
    billingInterval === "ANNUAL" ? activePlan.annualPriceINR : activePlan.monthlyPriceINR;

  const usageMeters = [
    {
      label: "Team Seats",
      used: DEMO_CURRENT_USAGE.seatsUsed,
      limit: activePlan.limits.seats,
      icon: Users,
    },
    {
      label: "Connected Channels",
      used: DEMO_CURRENT_USAGE.channelsUsed,
      limit: activePlan.limits.channels,
      icon: Radio,
    },
    {
      label: "Monthly Broadcasts",
      used: DEMO_CURRENT_USAGE.broadcastsUsed,
      limit: activePlan.limits.broadcastsPerMonth,
      icon: Send,
    },
    {
      label: "Active Workflows",
      used: DEMO_CURRENT_USAGE.automationsUsed,
      limit: activePlan.limits.automations,
      icon: Zap,
    },
  ];

  return (
    <div className="p-5 space-y-5 bg-[#F8FAFC] dark:bg-slate-950">
      {/* Top Plan & Wallet Summary Row matching frontend/src/app/subscription/page.tsx */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                <CreditCard className="w-3.5 h-3.5" />
                <span>Subscription & Plan Entitlements</span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {activePlan.name} Plan
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                  ACTIVE
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {activePlan.description}
              </p>
            </div>

            <div className="text-right">
              <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                ₹{displayPrice.toLocaleString("en-IN")}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                per {billingInterval === "ANNUAL" ? "year" : "month"}
              </div>
            </div>
          </div>

          {/* Usage Progress Bars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {usageMeters.map((meter) => {
              const Icon = meter.icon;
              const pct = Math.min(100, Math.round((meter.used / meter.limit) * 100));
              return (
                <div
                  key={meter.label}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-2.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                      <Icon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      {meter.label}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {meter.used.toLocaleString("en-IN")} / {meter.limit.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        pct > 85 ? "bg-amber-500" : "bg-[#2563EB]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Separate Communication Wallet Card */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                <Wallet className="w-3.5 h-3.5" />
                <span>Communication Wallet</span>
              </div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
                ₹{DEMO_CURRENT_USAGE.walletBalanceINR.toLocaleString("en-IN")}.00
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Metered separately from your SaaS subscription for WhatsApp &amp; SMS provider usage.
              </p>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Recent Sample Ledger
            </div>
            {DEMO_CURRENT_USAGE.recentWalletTxns.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between text-xs py-1 border-b last:border-b-0 border-slate-100 dark:border-slate-800"
              >
                <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300 truncate">
                  {tx.type === "credit" ? (
                    <ArrowDownRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  )}
                  <span className="truncate">{tx.label}</span>
                </span>
                <span
                  className={`font-semibold shrink-0 ml-2 ${
                    tx.type === "credit"
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-slate-900 dark:text-slate-100"
                  }`}
                >
                  {tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Plan Switcher */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-bold text-slate-900 dark:text-white">
            Compare Plans &amp; Preview Entitlement Limits (Sample Data)
          </div>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-800">
            {(["MONTHLY", "ANNUAL"] as const).map((interval) => (
              <button
                key={interval}
                type="button"
                onClick={() => setBillingInterval(interval)}
                className={`px-3 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  billingInterval === interval
                    ? "bg-[#2563EB] text-white"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {interval === "MONTHLY" ? "Monthly" : "Annual"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {DEMO_PLANS.map((plan) => {
            const isSelected = plan.id === selectedPlanId;
            const price =
              billingInterval === "ANNUAL" ? plan.annualPriceINR : plan.monthlyPriceINR;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`text-left rounded-xl border p-3.5 transition-all ${
                  isSelected
                    ? "border-[#2563EB] bg-blue-50/40 dark:bg-blue-950/30 ring-1 ring-[#2563EB]"
                    : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </span>
                  <span className="text-sm font-extrabold text-[#2563EB] dark:text-blue-400">
                    ₹{price.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="mt-2 space-y-1">
                  {plan.features.map((f) => (
                    <div
                      key={f}
                      className="flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
