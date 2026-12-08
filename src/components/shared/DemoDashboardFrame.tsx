"use client";

import React from "react";
import Image from "next/image";
import {
  Inbox,
  Radio,
  MessageSquare,
  MessageSquareQuote,
  Users,
  Send,
  UserCheck,
  BarChart2,
  CreditCard,
  Sparkles,
  Store,
} from "lucide-react";
import { DemoBadge } from "./DemoBadge";

export type DashboardNavId =
  | "inbox"
  | "channels"
  | "website-chat"
  | "contacts"
  | "broadcast"
  | "team"
  | "analytics"
  | "automation"
  | "subscription";

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  tab?: DashboardNavId;
  badge?: string;
}

const NAV_GROUPS: Array<{ title: string; items: SidebarItem[] }> = [
  {
    title: "Messaging",
    items: [
      { id: "inbox", label: "Unified Inbox", icon: Inbox, tab: "inbox", badge: "3" },
      { id: "channels", label: "Channels", icon: Radio, tab: "channels" },
      { id: "website-chat", label: "Live Chat", icon: MessageSquare, tab: "website-chat" },
      { id: "automation", label: "Automation", icon: MessageSquareQuote, tab: "automation" },
    ],
  },
  {
    title: "Operations",
    items: [
      { id: "contacts", label: "Contacts", icon: Users, tab: "contacts" },
      { id: "broadcast", label: "Broadcasts", icon: Send, tab: "broadcast" },
      { id: "team", label: "Team Members", icon: UserCheck, tab: "team" },
      { id: "analytics", label: "Reports", icon: BarChart2, tab: "analytics" },
    ],
  },
  {
    title: "Account",
    items: [{ id: "subscription", label: "Subscription", icon: CreditCard, tab: "subscription" }],
  },
];

export function DemoDashboardFrame({
  activeTab,
  onSelectTab,
  compact = false,
  title,
  subtitle,
  children,
}: {
  activeTab: DashboardNavId;
  onSelectTab?: (tab: DashboardNavId) => void;
  compact?: boolean;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-md overflow-hidden text-left">
      <div className="flex">
        {/* Compact Client Sidebar */}
        <aside
          className={`${
            compact ? "hidden md:flex md:w-44" : "hidden lg:flex lg:w-48"
          } shrink-0 flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 select-none`}
        >
          <div className="h-12 px-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Image
              src="/brand/noxira-logo-light.png"
              alt="Noxira"
              width={98}
              height={22}
              className="h-4.5 w-auto object-contain dark:hidden"
            />
            <Image
              src="/brand/noxira-logo-dark.png"
              alt="Noxira"
              width={98}
              height={22}
              className="h-4.5 w-auto object-contain hidden dark:block"
            />
          </div>

          <div className="flex-1 overflow-y-auto py-2.5 px-2 space-y-3">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-0.5">
                <div className="px-2 text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.title}
                </div>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.tab === activeTab;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => item.tab && onSelectTab?.(item.tab)}
                      className={`w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-md text-[11px] transition-colors ${
                        isActive
                          ? "bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] dark:text-blue-400 font-semibold"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 font-medium"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-semibold bg-blue-50 dark:bg-slate-800 text-[#2563EB] dark:text-slate-300 shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Workspace Frame */}
        <div className="flex-1 min-w-0 flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
          {/* Compact Dashboard Header */}
          <div className="h-12 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-md bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Store className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 flex items-baseline gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {title || "Noxira Retail Pvt. Ltd."}
                </span>
                <span className="hidden sm:inline text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {subtitle || "5 Connected Channels"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-900 text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                <Sparkles className="w-3 h-3" />
                <span>Professional</span>
              </span>
              <DemoBadge />
            </div>
          </div>

          <div className="flex-1 min-w-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
