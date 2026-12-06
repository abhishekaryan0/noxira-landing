"use client";

import React from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  Inbox,
  Radio,
  MessageSquare,
  MessageSquareQuote,
  Users,
  FolderTree,
  Send,
  History,
  UserCheck,
  BarChart2,
  CreditCard,
  Wallet,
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
    title: "Messaging & Channels",
    items: [
      { id: "inbox", label: "Unified Inbox", icon: Inbox, tab: "inbox", badge: "3 New" },
      { id: "channels", label: "Connected Channels", icon: Radio, tab: "channels", badge: "5 Active" },
      { id: "website-chat", label: "Website Chat Widgets", icon: MessageSquare, tab: "website-chat" },
      { id: "automation", label: "Workflows & Replies", icon: MessageSquareQuote, tab: "automation" },
    ],
  },
  {
    title: "Audience, Campaigns & Team",
    items: [
      { id: "contacts", label: "Contacts", icon: Users, tab: "contacts" },
      { id: "broadcast", label: "Broadcasts", icon: Send, tab: "broadcast" },
      { id: "team", label: "Team Members", icon: UserCheck, tab: "team" },
      { id: "analytics", label: "Reports & Analytics", icon: BarChart2, tab: "analytics" },
    ],
  },
  {
    title: "Billing & Account",
    items: [
      { id: "subscription", label: "Subscription & Plans", icon: CreditCard, tab: "subscription" },
      { id: "wallet", label: "Messaging Wallet", icon: Wallet, tab: "subscription" },
    ],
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
    <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg overflow-hidden text-left">
      <div className="flex min-h-[380px] max-h-[540px]">
        {/* Actual ClientSidebar Match */}
        <aside
          className={`${
            compact ? "hidden md:flex md:w-48" : "hidden lg:flex lg:w-56"
          } shrink-0 flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 select-none`}
        >
          <div className="h-14 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Image
              src="/brand/noxira-logo-light.png"
              alt="Noxira"
              width={110}
              height={24}
              className="h-5 w-auto object-contain dark:hidden"
            />
            <Image
              src="/brand/noxira-logo-dark.png"
              alt="Noxira"
              width={110}
              height={24}
              className="h-5 w-auto object-contain hidden dark:block"
            />
            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              APP
            </span>
          </div>

          <div className="flex-1 overflow-y-auto py-3 px-2.5 space-y-4">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1">
                <div className="px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group.title}
                </div>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.tab === activeTab && item.id !== "wallet";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => item.tab && onSelectTab?.(item.tab)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-[11px] transition-colors ${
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
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Sidebar Subscription Footer Card */}
          <div className="p-2.5 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onSelectTab?.("subscription")}
              className="w-full text-left rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-2.5 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-900 dark:text-white">
                  Professional
                </span>
                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                  ACTIVE
                </span>
              </div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                5/10 seats • 5/10 channels
              </div>
            </button>
          </div>
        </aside>

        {/* Main Client Area */}
        <div className="flex-1 min-w-0 flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
          {/* Actual ClientHeader Match */}
          <div className="h-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-slate-800 border border-blue-200 dark:border-slate-700 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Store className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  {title || "Noxira Retail Pvt. Ltd."}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {subtitle || "E-commerce & Retail • Bengaluru"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-900 text-[10px] font-semibold text-blue-700 dark:text-blue-300">
                <Sparkles className="w-3 h-3" />
                <span>Professional</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                <Inbox className="w-3 h-3 text-blue-600" />
                <span>3 Unread</span>
              </span>
              <span className="hidden xl:inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                <Radio className="w-3 h-3 text-emerald-600" />
                <span>5 Channels</span>
              </span>
              <DemoBadge />
            </div>
          </div>

          <div className="flex-1 min-w-0 overflow-y-auto">{children}</div>
        </div>
      </div>
    </div>
  );
}
