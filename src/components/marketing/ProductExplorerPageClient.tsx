"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { ProductExplorer, ExplorerTabId } from "@/components/product-explorer/ProductExplorer";
import { PRODUCT_MENU_GROUPS } from "@/lib/navigation";

export function ProductExplorerPageClient() {
  const [activeTab, setActiveTab] = useState<ExplorerTabId>("inbox");

  return (
    <SiteLayout darkHeaderAtTop>
      {/* Compact Navy Hero */}
      <section className="bg-[#101D35] text-white pt-28 pb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
            Interactive Product Explorer
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Explore Noxira Before You Sign In.
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Switch between live product modules below using isolated demonstration data. Every view
            reflects the actual Noxira Client Workspace without calling production APIs.
          </p>
        </div>
      </section>

      {/* Full Interactive Product Explorer */}
      <ProductExplorer activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Dedicated Feature Deep-Dives Directory */}
      <section className="bg-white dark:bg-slate-900 py-16 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Module Deep Dives
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
              Inspect Every Capability in Detail
            </h2>
            <p className="text-sm text-[#64748B] dark:text-slate-400">
              Open any product page to see workflows, permissions, and supported channel integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCT_MENU_GROUPS.map((group) => (
              <div
                key={group.heading}
                className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 space-y-4"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  {group.heading}
                </div>
                <div className="space-y-3">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group block rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-4 hover:border-[#2563EB] transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <Icon className="w-4 h-4 text-[#2563EB]" />
                            <span className="text-sm font-semibold text-[#111827] dark:text-white">
                              {item.title}
                            </span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] transition-colors" />
                        </div>
                        <p className="mt-1.5 text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                          {item.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
