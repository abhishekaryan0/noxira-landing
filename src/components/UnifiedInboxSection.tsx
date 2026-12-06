import React from "react";
import { SectionBackdrop } from "./SectionBackdrop";
import {
  Inbox,
  Layers,
  History,
  UserSquare2,
  UserCheck,
  StickyNote,
  Tag,
  Bell,
  Filter,
} from "lucide-react";

const CAPABILITIES = [
  { icon: Inbox, label: "Centralized conversation management" },
  { icon: Layers, label: "Multiple connected accounts" },
  { icon: History, label: "Full conversation history" },
  { icon: UserSquare2, label: "Customer profile information" },
  { icon: UserCheck, label: "Team and agent assignment" },
  { icon: StickyNote, label: "Internal team notes" },
  { icon: Tag, label: "Tags and conversation status" },
  { icon: Bell, label: "Real-time message notifications" },
  { icon: Filter, label: "Channel-specific conversation filtering" },
];

export function UnifiedInboxSection() {
  return (
    <section
      id="unified-inbox"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]"
    >
      <SectionBackdrop variant="light" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy + Capabilities */}
        <div className="lg:col-span-6 space-y-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Unified Inbox
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Stop Switching Between Apps. Start Managing Conversations Together.
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            Give your team one organized place to manage customer conversations across connected
            channels — with context, history, tags, internal notes, and clear ownership in a
            single view.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.label}
                  className="flex items-center gap-2.5 rounded-lg bg-white border border-[#E2E8F0] px-3.5 py-2.5 text-sm font-medium text-[#111827]"
                >
                  <Icon className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>{cap.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Structured Inbox Showcase */}
        <div className="lg:col-span-6">
          <div className="rounded-xl bg-white border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-[#111827] text-white font-semibold">
                  All Channels
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[#64748B]">
                  WhatsApp
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[#64748B]">
                  Instagram
                </span>
                <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[#64748B]">
                  Messenger
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#64748B]">
                Account Filter: All Connected Accounts
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                <div>
                  <div className="text-sm font-bold text-[#111827]">Karan Malhotra</div>
                  <div className="text-xs text-[#64748B]">
                    Instagram – Noxira Official · @karan.m
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                    Open
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-50 text-[#0D9488] border border-teal-200">
                    Sales Team
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-[#111827] max-w-[85%]">
                  Hello! Do you support onboarding for multiple regional store pages?
                </div>
                <div className="rounded-lg bg-[#2563EB] text-white p-3 ml-auto max-w-[85%]">
                  Yes, Karan. You can connect multiple pages and assign each to the right team.
                </div>
              </div>

              <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                <span className="font-semibold">Internal Note (Team Only):</span> Customer is
                evaluating multi-brand setup. Follow up with Sales Team checklist.
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-xs text-[#64748B]">
                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#111827]">
                    Multi-Store
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#111827]">
                    Enterprise Inquiry
                  </span>
                </div>
                <span>Assigned to: Aarav S.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
