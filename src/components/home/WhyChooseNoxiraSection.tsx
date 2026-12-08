import React from "react";
import Link from "next/link";
import {
  Inbox,
  Users,
  Send,
  BarChart2,
  MessageCircle,
  Radio,
  UserCheck,
  CornerUpLeft,
  ArrowRight,
} from "lucide-react";

const VALUE_BLOCKS = [
  {
    icon: Inbox,
    title: "One Connected Workspace",
    description:
      "Manage conversations from supported messaging channels through a centralized workspace.",
    href: "/product/unified-inbox",
    accent: "bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400",
  },
  {
    icon: Users,
    title: "Smarter Team Collaboration",
    description: "Organize teams, assign conversations, and manage workspace permissions.",
    href: "/product/team-management",
    accent: "bg-teal-50 dark:bg-teal-950/50 text-[#0D9488]",
  },
  {
    icon: Send,
    title: "Organized Business Campaigns",
    description: "Manage broadcasts, audiences, and supported customer communication campaigns.",
    href: "/product/broadcasts",
    accent: "bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400",
  },
  {
    icon: BarChart2,
    title: "Clear Communication Insights",
    description:
      "Review available communication activity, campaign information, and team reports.",
    href: "/product/analytics",
    accent: "bg-teal-50 dark:bg-teal-950/50 text-[#0D9488]",
  },
];

const LIFECYCLE_STEPS = [
  {
    label: "Customer Message",
    icon: MessageCircle,
    tone: "text-[#2563EB] bg-blue-50 dark:bg-blue-950/60",
  },
  {
    label: "Connected Channel",
    icon: Radio,
    tone: "text-[#0D9488] bg-teal-50 dark:bg-teal-950/50",
  },
  {
    label: "Noxira Unified Inbox",
    icon: Inbox,
    tone: "text-[#2563EB] bg-blue-50 dark:bg-blue-950/60",
  },
  {
    label: "Team Assignment",
    icon: UserCheck,
    tone: "text-[#0D9488] bg-teal-50 dark:bg-teal-950/50",
  },
  {
    label: "Customer Response",
    icon: CornerUpLeft,
    tone: "text-[#2563EB] bg-blue-50 dark:bg-blue-950/60",
  },
  {
    label: "Reporting",
    icon: BarChart2,
    tone: "text-[#0D9488] bg-teal-50 dark:bg-teal-950/50",
  },
];

export function WhyChooseNoxiraSection() {
  return (
    <section
      id="why-noxira"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Why Businesses Choose Noxira
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Why Businesses Choose Noxira for Connected Communication
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Bring your communication channels, customer conversations, teams, and engagement
            workflows together through one connected business communication platform.
          </p>
        </div>

        {/* Four Value Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUE_BLOCKS.map((block) => {
            const Icon = block.icon;
            return (
              <Link
                key={block.title}
                href={block.href}
                className="group rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 hover:border-[#2563EB] hover:shadow-sm transition-all"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center ${block.accent}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                  {block.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {block.description}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Communication Lifecycle Illustration */}
        <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                Communication Lifecycle
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white mt-0.5">
                How Omnichannel Conversations Move Through Noxira
              </h3>
            </div>
            <Link
              href="/omnichannel-communication"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
            >
              <span>Explore Omnichannel Workflow</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-stretch">
            {LIFECYCLE_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.label} className="relative flex items-center">
                  <div className="w-full h-full rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-4 flex flex-col items-center text-center justify-center gap-2.5">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${step.tone}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-[#111827] dark:text-white leading-snug">
                      {step.label}
                    </span>
                  </div>
                  {idx < LIFECYCLE_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 items-center justify-center text-[#2563EB]"
                    >
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
