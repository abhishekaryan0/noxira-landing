"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { ContactSalesModal } from "@/components/ContactSalesModal";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export function FaqPageClient() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        onSelectExplorerTab={() => {}}
      />

      <main className="flex-1">
        <section className="relative bg-[#101D35] text-white pt-28 pb-10 overflow-hidden border-b border-white/10">
          <SectionBackdrop variant="navy" />
          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Help &amp; Answers
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              Everything you need to know about Noxira channels, team workspaces, billing, and
              campaigns.
            </p>
          </div>
        </section>

        <FaqSection />
      </main>

      <FinalCtaAndFooter onOpenContact={() => setContactOpen(true)} />
      <ContactSalesModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
