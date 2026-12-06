import React from "react";
import { SectionBackdrop } from "./SectionBackdrop";
import { BarChart3, Clock, CheckCircle2, Layers } from "lucide-react";

const REPORT_CATEGORIES = [
  {
    icon: BarChart3,
    title: "Message & Conversation Activity",
    desc: "Monitor incoming and resolved conversation trends across your organization.",
  },
  {
    icon: Layers,
    title: "Channel & Campaign Performance",
    desc: "Compare activity by connected channel and track outbound campaign delivery.",
  },
  {
    icon: Clock,
    title: "Agent Performance & Response Time",
    desc: "Review first-response and resolution times by team and agent.",
  },
  {
    icon: CheckCircle2,
    title: "Resolution Trends",
    desc: "Track open, unanswered, and resolved conversations over custom date ranges.",
  },
];

const SAMPLE_BARS = [
  { day: "Mon", incoming: 64, resolved: 52 },
  { day: "Tue", incoming: 78, resolved: 68 },
  { day: "Wed", incoming: 72, resolved: 65 },
  { day: "Thu", incoming: 90, resolved: 82 },
  { day: "Fri", incoming: 84, resolved: 76 },
];

export function AnalyticsSection() {
  return (
    <section
      id="analytics"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]"
    >
      <SectionBackdrop variant="light" flip />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy */}
        <div className="lg:col-span-5 space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Analytics & Reporting
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Understand Your Customer Communication Performance.
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            Built-in reporting helps owners and managers track conversation volume, channel
            activity, campaign performance, response times, and resolution trends.
          </p>

          <div className="space-y-3 pt-1">
            {REPORT_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div key={cat.title} className="flex items-start gap-3">
                  <span className="p-2 rounded-lg bg-white border border-[#E2E8F0] text-[#2563EB] shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">{cat.title}</div>
                    <div className="text-xs text-[#64748B] mt-0.5">{cat.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Clean Illustrative Chart Preview */}
        <div className="lg:col-span-7">
          <div className="rounded-xl bg-white border border-[#E2E8F0] shadow-sm p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
              <div>
                <div className="text-sm font-bold text-[#111827]">
                  Conversation Traffic & Resolution
                </div>
                <div className="text-xs text-[#64748B]">
                  Illustrative sample report view (not live customer data)
                </div>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#111827]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" />
                  Incoming
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#111827]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#0D9488]" />
                  Resolved
                </span>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-4 items-end h-48 pt-4">
              {SAMPLE_BARS.map((bar) => (
                <div key={bar.day} className="flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-1.5 h-36">
                    <div
                      className="w-4 sm:w-5 rounded-t bg-[#2563EB]"
                      style={{ height: `${bar.incoming}%` }}
                      aria-hidden="true"
                    />
                    <div
                      className="w-4 sm:w-5 rounded-t bg-[#0D9488]"
                      style={{ height: `${bar.resolved}%` }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-xs font-medium text-[#64748B]">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
