"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  Inbox,
  Send,
  Users,
  Radio,
  UserSquare2,
  Zap,
  MessageSquare,
  BarChart2,
  CreditCard,
} from "lucide-react";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import { DemoDashboardFrame } from "@/components/shared/DemoDashboardFrame";

export type ExplorerTabId =
  | "inbox"
  | "channels"
  | "team"
  | "contacts"
  | "broadcast"
  | "automation"
  | "website-chat"
  | "analytics"
  | "subscription";

function DemoSkeleton() {
  return (
    <div className="p-12 text-center text-sm text-[#64748B] dark:text-slate-400">
      Loading interactive product demonstration...
    </div>
  );
}

const UnifiedInboxDemo = dynamic(() => import("@/components/demo/UnifiedInboxDemo"), {
  loading: () => <DemoSkeleton />,
});
const BroadcastDemo = dynamic(() => import("@/components/demo/BroadcastDemo"), {
  loading: () => <DemoSkeleton />,
});
const TeamManagementDemo = dynamic(() => import("@/components/demo/TeamManagementDemo"), {
  loading: () => <DemoSkeleton />,
});
const SocialChannelsDemo = dynamic(() => import("@/components/demo/SocialChannelsDemo"), {
  loading: () => <DemoSkeleton />,
});
const ContactsDemo = dynamic(() => import("@/components/demo/ContactsDemo"), {
  loading: () => <DemoSkeleton />,
});
const AutomationDemo = dynamic(() => import("@/components/demo/AutomationDemo"), {
  loading: () => <DemoSkeleton />,
});
const WebsiteChatDemo = dynamic(() => import("@/components/demo/WebsiteChatDemo"), {
  loading: () => <DemoSkeleton />,
});
const AnalyticsDemo = dynamic(() => import("@/components/demo/AnalyticsDemo"), {
  loading: () => <DemoSkeleton />,
});
const SubscriptionDemo = dynamic(() => import("@/components/demo/SubscriptionDemo"), {
  loading: () => <DemoSkeleton />,
});

export const EXPLORER_TABS: Array<{
  id: ExplorerTabId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "inbox", label: "Unified Inbox", icon: Inbox },
  { id: "channels", label: "Social Channels", icon: Radio },
  { id: "team", label: "Team Management", icon: Users },
  { id: "contacts", label: "Contacts & CRM", icon: UserSquare2 },
  { id: "broadcast", label: "Broadcasts & Campaigns", icon: Send },
  { id: "automation", label: "Automation", icon: Zap },
  { id: "website-chat", label: "Website Live Chat", icon: MessageSquare },
  { id: "analytics", label: "Reports & Analytics", icon: BarChart2 },
  { id: "subscription", label: "Subscription & Usage", icon: CreditCard },
];

export function ProductExplorer({
  activeTab,
  onSelectTab,
}: {
  activeTab: ExplorerTabId;
  onSelectTab: (tab: ExplorerTabId) => void;
}) {
  return (
    <section
      id="product-explorer"
      className="relative overflow-hidden bg-[#F8FAFC] dark:bg-slate-950 py-8 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <SectionBackdrop variant="light" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="max-w-3xl mx-auto text-center space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Interactive Product Explorer
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Explore Everything You Can Do with Noxira
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Explore the product, interact with its features and see how Noxira helps manage your
            entire customer communication workflow.
          </p>
        </div>

        {/* Horizontally scrollable on mobile, clean wrapped row on desktop */}
        <div
          role="tablist"
          aria-label="Noxira product modules"
          className="flex items-center gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:justify-center"
        >
          {EXPLORER_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onSelectTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                  active
                    ? "bg-[#101D35] dark:bg-[#2563EB] text-white border-[#101D35] dark:border-[#2563EB] shadow-sm"
                    : "bg-white dark:bg-slate-900 text-[#64748B] dark:text-slate-300 border-[#E2E8F0] dark:border-slate-800 hover:text-[#111827] dark:hover:text-white hover:border-slate-300"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Lazy-Loaded Demo inside the actual Noxira Client Dashboard Frame */}
        <DemoDashboardFrame
          activeTab={activeTab}
          onSelectTab={(tab) => onSelectTab(tab)}
        >
          {activeTab === "inbox" && <UnifiedInboxDemo />}
          {activeTab === "broadcast" && <BroadcastDemo />}
          {activeTab === "team" && <TeamManagementDemo />}
          {activeTab === "channels" && <SocialChannelsDemo />}
          {activeTab === "contacts" && <ContactsDemo />}
          {activeTab === "automation" && <AutomationDemo />}
          {activeTab === "website-chat" && <WebsiteChatDemo />}
          {activeTab === "analytics" && <AnalyticsDemo />}
          {activeTab === "subscription" && <SubscriptionDemo />}
        </DemoDashboardFrame>
      </div>
    </section>
  );
}
