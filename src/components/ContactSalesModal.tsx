"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function ContactSalesModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [teamSize, setTeamSize] = useState("10-50");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName("");
    setCompany("");
    setEmail("");
    setNotes("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-sales-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
          <div>
            <h2 id="contact-sales-title" className="text-lg font-bold text-[#111827]">
              Contact Noxira Sales
            </h2>
            <p className="text-xs text-[#64748B]">
              Tell us about your team and messaging channels.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
            className="p-1.5 rounded-lg text-[#64748B] hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-[#0D9488] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#111827]">Inquiry Prepared</h3>
            <p className="text-sm text-[#64748B]">
              Thank you, {name || "there"}. You can also reach our sales team directly at{" "}
              <a
                href={`mailto:${SITE_CONFIG.salesEmail}?subject=${encodeURIComponent(
                  `Noxira Inquiry from ${company || name}`,
                )}`}
                className="text-[#2563EB] font-semibold hover:underline"
              >
                {SITE_CONFIG.salesEmail}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-5 py-2.5 rounded-lg bg-[#101D35] text-white text-sm font-semibold"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Company Name
                </label>
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Retail"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Work Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#111827] mb-1">
                  Team Size
                </label>
                <select
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="1-10">1–10 members</option>
                  <option value="10-50">10–50 members</option>
                  <option value="50-200">50–200 members</option>
                  <option value="200+">200+ members</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111827] mb-1">
                Channels & Requirements
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us which channels and teams you want to organize..."
                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <a
                href={`mailto:${SITE_CONFIG.salesEmail}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#111827]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{SITE_CONFIG.salesEmail}</span>
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] text-sm font-semibold text-[#111827]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold"
                >
                  Send Inquiry
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
