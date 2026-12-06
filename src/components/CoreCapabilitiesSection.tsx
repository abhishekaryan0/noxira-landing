"use client";

import React from "react";
import {
  Inbox,
  Users,
  UserSquare2,
  Send,
  Zap,
  MessageSquare,
  BarChart2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const CAPABILITIES = [
  {
    id: "unified-inbox",
    icon: Inbox,
    title: "Unified Omnichannel Inbox",
    desc: "Handle WhatsApp, Messenger, Instagram, Telegram, and website chat in one 3-panel workspace with tags, internal notes, and saved replies.",
  },
  {
    id: "team-collaboration",
    icon: Users,
    title: "Team Collaboration & Routing",
    desc: "Assign multiple connected accounts to specific teams, set default routing teams, and control agent visibility with role-based access.",
  },
  {
    id: "contacts-crm",
    icon: UserSquare2,
    title: "Contacts & Customer Profiles",
    desc: "Maintain searchable customer records, contact groups, channel identifiers, and full conversation history in one place.",
  },
  {
    id: "campaigns",
    icon: Send,
    title: "Broadcasts & Campaigns",
    desc: "Organize audience segments, compose channel messages, preview layouts, and monitor delivery status from a single campaign workflow.",
  },
  {
    id: "automation",
    icon: Zap,
    title: "Workflows & Routing Rules",
    desc: "Automate conversation assignment with Manual, Round Robin, or Balanced routing strategies and channel-level defaults.",
  },
  {
    id: "website-chat",
    icon: MessageSquare,
    title: "Website Live Chat Widgets",
    desc: "Embed customizable chat widgets on your site with pre-chat fields and reply to website visitors directly inside the Unified Inbox.",
  },
  {
    id: "analytics",
    icon: BarChart2,
    title: "Reports & Insights",
    desc: "Track conversation volume, channel performance, team response activity, and campaign results across custom date ranges.",
  },
  {
    id: "role-workspaces",
    icon: ShieldCheck,
    title: "Role-Based Workspaces",
    desc: "Dedicated views for Client Owners, Managers, and Agents — plus separate SaaS subscriptions and Communication Wallet billing.",
  },
];

export function CoreCapabilitiesSection() {
  return (
    <section
      id="unified-inbox"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-12 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Platform Capabilities
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Everything Your Communication Team Needs.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Built to match the exact Noxira Client Workspace — from inbox routing to campaign
            delivery and analytics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.id}
                id={cap.id === "unified-inbox" ? undefined : cap.id}
                className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-3 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#111827] dark:text-white">{cap.title}</h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
                <a
                  href="#product-explorer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] dark:text-blue-400 hover:underline pt-1"
                >
                  <span>Try in Explorer</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
