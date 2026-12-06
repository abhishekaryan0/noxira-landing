"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What is Noxira?",
    a: "Noxira is a multi-tenant business communication and social messaging management platform. It brings customer conversations from supported messaging channels into one Unified Inbox with team collaboration, role-based workspaces, campaigns, and reporting.",
  },
  {
    q: "Which channels can I connect?",
    a: "Noxira supports WhatsApp Business, Facebook Messenger, Instagram, Telegram, and Website Live Chat widgets.",
  },
  {
    q: "Can I connect multiple social accounts?",
    a: "Yes. Organizations can connect multiple independent accounts per platform — such as multiple Facebook Pages, multiple Instagram professional accounts, and multiple WhatsApp Business phone numbers.",
  },
  {
    q: "Can multiple teams use the same account?",
    a: "Yes. One connected account can be assigned to multiple teams while configuring a single default routing team for new incoming conversations.",
  },
  {
    q: "Can agents access only assigned channels?",
    a: "Yes. Agents only see channels and conversations authorized for their assigned teams, keeping unauthorized department channels hidden.",
  },
  {
    q: "Does Noxira support WhatsApp?",
    a: "Yes. Noxira supports WhatsApp Business accounts and multiple business phone numbers inside the Unified Inbox and Campaigns modules.",
  },
  {
    q: "Can I manage Facebook and Instagram messages together?",
    a: "Yes. Conversations from connected Facebook Pages and Instagram accounts appear together in the Unified Inbox with channel filters and account badges.",
  },
  {
    q: "Does Noxira provide website live chat?",
    a: "Yes. You can configure customizable Website Chat Widgets with branding, welcome and offline messages, and pre-chat visitor fields, and reply directly from the Unified Inbox.",
  },
  {
    q: "Can I manage campaigns?",
    a: "Yes. Noxira includes campaign and broadcast management with contact group segmentation, scheduling, status tracking, and delivery reporting, subject to applicable channel and provider policies.",
  },
  {
    q: "Can teams manage conversations?",
    a: "Yes. Managers and team leads can assign conversations, monitor queues, add internal notes, and configure channel routing strategies (Manual, Round Robin, or Balanced).",
  },
  {
    q: "How does subscription pricing work?",
    a: "Noxira offers transparent Monthly and Annual SaaS subscription plans based on team seats, connected channels, contacts, and monthly broadcast allowances. Optional add-on packs can also be attached to your workspace.",
  },
  {
    q: "Are WhatsApp and SMS usage charges separate?",
    a: "Yes. Your SaaS platform subscription covers workspace features and seat/channel entitlements, while WhatsApp Business and SMS provider messaging charges are metered separately through your Communication Wallet.",
  },
  {
    q: "How can I contact the Noxira team?",
    a: "Use the Contact Sales button in the navigation bar or footer to submit your requirements or reach our team directly.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F8FAFC] dark:bg-slate-950 py-12 border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Answers About Noxira
          </h2>
        </div>

        <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-xl bg-[#F8FAFC]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="bg-white first:rounded-t-xl last:rounded-b-xl">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#111827]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#64748B] leading-relaxed">{item.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
