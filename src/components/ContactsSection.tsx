import React from "react";
import { Search, Tag, Users, History } from "lucide-react";

const SAMPLE_CONTACTS = [
  {
    name: "Ananya Sharma",
    channel: "WhatsApp",
    identifier: "+91 98XXX X4210",
    tags: ["Repeat Buyer", "Priority"],
    group: "VIP Customers",
  },
  {
    name: "Rohan Verma",
    channel: "Instagram",
    identifier: "@rohan.verma",
    tags: ["Product Inquiry"],
    group: "Social Leads",
  },
  {
    name: "Priya Nair",
    channel: "Messenger",
    identifier: "fb.me/priyanair",
    tags: ["Support Resolved"],
    group: "Recent Buyers",
  },
];

export function ContactsSection() {
  return (
    <section id="contacts" className="bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Contacts UI Illustration */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="rounded-xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-lg bg-white border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#64748B] flex-1">
                <Search className="w-3.5 h-3.5" />
                <span>Search contacts by name, phone, or tag...</span>
              </div>
              <span className="text-[11px] font-medium text-[#64748B]">Contact Directory</span>
            </div>

            <div className="divide-y divide-[#E2E8F0]">
              {SAMPLE_CONTACTS.map((c) => (
                <div
                  key={c.name}
                  className="px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">{c.name}</div>
                    <div className="text-xs text-[#64748B] font-mono">
                      {c.channel} · {c.identifier}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    {c.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]">
                      {c.group}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Narrative */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Contacts & Customer Directory
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Know Your Customers. Keep Every Conversation Organized.
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            Maintain a searchable customer directory across connected channels. Group contacts for
            campaigns, apply tags, and keep conversation context accessible for your team.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {[
              { icon: Users, label: "Centralized contact profiles" },
              { icon: Tag, label: "Tags & contact groups" },
              { icon: History, label: "Cross-channel conversation history" },
              { icon: Search, label: "Fast search and filtering" },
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
        </div>
      </div>
    </section>
  );
}
