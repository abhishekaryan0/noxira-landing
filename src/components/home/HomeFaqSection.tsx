"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { HOME_FAQS } from "@/data/home-faqs";

export function HomeFaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Frequently Asked Questions About Noxira.
          </h2>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `home-faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] dark:hover:bg-slate-800/60 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#111827] dark:text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-4 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed border-t border-[#E2E8F0]/70 dark:border-slate-800/70 pt-3"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
