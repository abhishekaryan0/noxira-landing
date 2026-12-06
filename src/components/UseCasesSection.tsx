import React from "react";
import { ShoppingBag, Headphones, TrendingUp, Briefcase, Wrench, Building2 } from "lucide-react";

const USE_CASES = [
  {
    icon: ShoppingBag,
    title: "E-commerce & Retail",
    problem: "Order questions arrive across Instagram DMs, WhatsApp, and Facebook Pages.",
    solution:
      "Route store inquiries to Sales and post-purchase updates to Support inside one Unified Inbox.",
  },
  {
    icon: Headphones,
    title: "Customer Support Teams",
    problem: "Agents lose context switching between tools and shared logins.",
    solution:
      "Give support agents dedicated queues, internal notes, saved replies, and clear availability controls.",
  },
  {
    icon: TrendingUp,
    title: "Sales Teams",
    problem: "High-intent social leads get buried in general support inboxes.",
    solution:
      "Assign dedicated Facebook Store and WhatsApp Sales accounts directly to the Sales Team.",
  },
  {
    icon: Briefcase,
    title: "Marketing Agencies",
    problem: "Managing multiple client social pages and brand accounts is fragmented.",
    solution:
      "Organize separate connected accounts with team-level access and campaign visibility.",
  },
  {
    icon: Wrench,
    title: "Service Businesses",
    problem: "Appointment and service inquiries come through website chat and WhatsApp.",
    solution:
      "Capture website visitors with Website Live Chat and follow up in the same customer contact record.",
  },
  {
    icon: Building2,
    title: "Small Businesses",
    problem: "Customer messages are scattered across personal phones and multiple social apps.",
    solution:
      "Bring WhatsApp, social DMs, and website chat into one shared workspace with role-based access.",
  },
];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="bg-white dark:bg-slate-900 py-12 border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Business Use Cases
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Built for Teams Across Industries.
          </h2>
          <p className="text-base text-[#64748B]">
            See how different businesses organize channels, teams, and customer conversations with
            Noxira.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-[#E2E8F0] text-[#2563EB] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#111827]">{item.title}</h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  <strong className="text-[#111827]">Challenge:</strong> {item.problem}
                </p>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  <strong className="text-[#0D9488]">With Noxira:</strong> {item.solution}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
