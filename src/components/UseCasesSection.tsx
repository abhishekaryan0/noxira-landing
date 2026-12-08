import React from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Headphones,
  TrendingUp,
  Briefcase,
  Wrench,
  Building2,
  ArrowRight,
} from "lucide-react";

const USE_CASES = [
  {
    icon: Briefcase,
    title: "Marketing Agencies",
    href: "/solutions/agencies",
    problem: "Managing multiple client social pages and brand accounts across separate logins.",
    solution:
      "Manage multiple client communication accounts, organize teams, and coordinate campaigns with isolated access.",
  },
  {
    icon: ShoppingBag,
    title: "Ecommerce Businesses",
    href: "/solutions/ecommerce",
    problem: "Order questions arrive across Instagram DMs, WhatsApp, Website Chat, and Messenger.",
    solution:
      "Manage customer questions, order-related conversations, and customer engagement from one inbox.",
  },
  {
    icon: Building2,
    title: "Small Businesses",
    href: "/solutions/small-business",
    problem: "Customer messages are scattered across personal phones and multiple social apps.",
    solution:
      "Bring customer messages from supported channels into one organized workspace with role-based access.",
  },
  {
    icon: Wrench,
    title: "Service Businesses",
    href: "/solutions/small-business",
    problem: "Appointment and service inquiries arrive through website chat and WhatsApp.",
    solution:
      "Manage customer inquiries, website conversations, and follow-ups in one shared contact timeline.",
  },
  {
    icon: Headphones,
    title: "Customer Support Teams",
    href: "/solutions/customer-support",
    problem: "Agents lose context switching between tools and lack private thread collaboration.",
    solution:
      "Organize incoming conversations, assign them to authorized agents, and collaborate with internal notes.",
  },
  {
    icon: TrendingUp,
    title: "Sales Teams",
    href: "/solutions/sales-teams",
    problem: "High-intent social and website leads get buried in general inboxes.",
    solution:
      "Keep customer conversations organized, route leads cleanly, and improve team coordination.",
  },
];

export function UseCasesSection() {
  return (
    <section
      id="use-cases"
      className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Solutions for Different Businesses
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Built for Businesses That Communicate With Customers Every Day.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            See how agencies, ecommerce brands, small businesses, support teams, and sales teams
            organize customer communication with Noxira.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 space-y-3 hover:border-[#2563EB] transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 text-[#2563EB] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    <strong className="text-[#111827] dark:text-slate-200">Challenge:</strong>{" "}
                    {item.problem}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    <strong className="text-[#0D9488]">With Noxira:</strong> {item.solution}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] pt-1">
                  <span>View Solution</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
