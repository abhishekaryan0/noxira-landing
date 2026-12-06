"use client";

import React, { useState } from "react";
import { Mail, Building2, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { ContactSalesModal } from "@/components/ContactSalesModal";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { SITE_CONFIG } from "@/lib/constants";

export function ContactPageClient() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    teamSize: "5-15 Agents",
    channels: "WhatsApp, Instagram, Website Chat",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <Navbar
        onOpenContact={() => setContactModalOpen(true)}
        onSelectExplorerTab={() => {}}
      />

      <main className="flex-1">
        <section className="relative bg-[#101D35] text-white pt-28 pb-12 overflow-hidden border-b border-white/10">
          <SectionBackdrop variant="navy" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Contact Noxira
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Talk to Our Team About Your Workspace.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Whether you are onboarding a support team, connecting multiple WhatsApp and social
              accounts, or planning an Enterprise deployment, we are here to help.
            </p>
          </div>
        </section>

        <section className="py-12 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Direct Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <h2 className="text-base font-bold text-[#111827] dark:text-white">
                  Sales &amp; Onboarding
                </h2>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  Reach out directly for plan guidance, multi-account setup, or custom Enterprise
                  contracts.
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.salesEmail}`}
                  className="inline-block text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  {SITE_CONFIG.salesEmail}
                </a>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-[#0D9488] flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <h2 className="text-base font-bold text-[#111827] dark:text-white">
                  What We Help With
                </h2>
                <ul className="space-y-2 text-xs text-[#64748B] dark:text-slate-400">
                  {[
                    "WhatsApp Business, Facebook, Instagram & Telegram onboarding",
                    "Team routing, role permissions & multi-brand organization",
                    "Enterprise custom limits & postpaid billing options",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Inquiry Form */}
            <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#111827] dark:text-white">
                    Inquiry Ready
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-md mx-auto">
                    Thank you, {form.name}. You can also email us directly at{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.salesEmail}`}
                      className="text-[#2563EB] font-semibold hover:underline"
                    >
                      {SITE_CONFIG.salesEmail}
                    </a>{" "}
                    with your workspace details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-lg bg-[#101D35] dark:bg-[#2563EB] text-white text-xs font-semibold"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111827] dark:text-slate-200 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aarav Mehta"
                        className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-2 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827] dark:text-slate-200 mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="aarav@company.in"
                        className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-2 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111827] dark:text-slate-200 mb-1">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Your Business Name"
                        className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-2 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#111827] dark:text-slate-200 mb-1">
                        Team Size
                      </label>
                      <select
                        value={form.teamSize}
                        onChange={(e) => setForm({ ...form, teamSize: e.target.value })}
                        className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-2 text-xs text-[#111827] dark:text-white"
                      >
                        <option>1-4 Agents</option>
                        <option>5-15 Agents</option>
                        <option>16-50 Agents</option>
                        <option>50+ Agents (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111827] dark:text-slate-200 mb-1">
                      Channels You Want to Connect
                    </label>
                    <input
                      type="text"
                      value={form.channels}
                      onChange={(e) => setForm({ ...form, channels: e.target.value })}
                      className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-2 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111827] dark:text-slate-200 mb-1">
                      How can we help?
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your customer support or campaign workflow..."
                      className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-2 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
                  >
                    <span>Submit Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <FinalCtaAndFooter onOpenContact={() => setContactModalOpen(true)} />
      <ContactSalesModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />
    </div>
  );
}
