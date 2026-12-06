import React from "react";
import { Megaphone, Users, CalendarClock, BarChart2, Info } from "lucide-react";

const SAMPLE_CAMPAIGNS = [
  {
    name: "Seasonal Order Dispatch Notice",
    channel: "WhatsApp Business",
    audience: "Recent Buyers",
    status: "Scheduled",
    statusClass: "bg-blue-50 text-[#2563EB] border-blue-200",
  },
  {
    name: "Weekend Storefront Update",
    channel: "WhatsApp Business",
    audience: "VIP Customers",
    status: "Completed",
    statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    name: "Service Renewal Reminder",
    channel: "SMS / Messaging",
    audience: "Active Subscribers",
    status: "Draft",
    statusClass: "bg-slate-100 text-[#64748B] border-[#E2E8F0]",
  },
];

export function CampaignsSection() {
  return (
    <section id="campaigns" className="bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy */}
        <div className="lg:col-span-5 space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Campaigns & Broadcasts
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Reach Your Audience With Organized Campaigns.
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            Plan, schedule, and monitor outbound messaging campaigns to segmented contact groups —
            with clear status visibility and delivery reporting in one place.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {[
              { icon: Megaphone, label: "Campaign creation & templates" },
              { icon: Users, label: "Contact group segmentation" },
              { icon: CalendarClock, label: "Scheduled send windows" },
              { icon: BarChart2, label: "Delivery & status tracking" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-lg bg-white border border-[#E2E8F0] px-3.5 py-2.5 text-sm font-medium text-[#111827]"
                >
                  <Icon className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2 rounded-lg bg-white border border-[#E2E8F0] p-3 text-xs text-[#64748B]">
            <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span>
              Outbound messaging is subject to applicable channel, template approval, and provider
              policies.
            </span>
          </div>
        </div>

        {/* Right: Campaign Table Mockup */}
        <div className="lg:col-span-7">
          <div className="rounded-xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between">
              <span className="text-sm font-bold text-[#111827]">Campaign History</span>
              <span className="text-[11px] text-[#64748B]">Sample Campaign View</span>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {SAMPLE_CAMPAIGNS.map((c) => (
                <div
                  key={c.name}
                  className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">{c.name}</div>
                    <div className="text-xs text-[#64748B] mt-0.5">
                      {c.channel} · Audience: {c.audience}
                    </div>
                  </div>
                  <span
                    className={`self-start sm:self-center text-xs font-semibold px-2.5 py-1 rounded-full border ${c.statusClass}`}
                  >
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
