"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Send,
  UserCheck,
  CheckCheck,
  MapPin,
  Tag,
} from "lucide-react";
import { SectionBackdrop } from "./SectionBackdrop";
import { DemoDashboardFrame } from "./shared/DemoDashboardFrame";
import {
  WhatsAppIcon,
  InstagramIcon,
  MessengerIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "./ChannelIcons";
import {
  INITIAL_DEMO_CONVERSATIONS,
  DemoChannelType,
  DemoConversation,
} from "@/data/demo-conversations";
import { SITE_CONFIG } from "@/lib/constants";

const CHANNEL_ICON: Record<
  DemoChannelType,
  { icon: React.ComponentType<{ className?: string }>; color: string; label: string }
> = {
  whatsapp: { icon: WhatsAppIcon, color: "text-[#25D366]", label: "WhatsApp" },
  instagram: { icon: InstagramIcon, color: "text-pink-600", label: "Instagram" },
  messenger: { icon: MessengerIcon, color: "text-[#0084FF]", label: "Messenger" },
  telegram: { icon: TelegramIcon, color: "text-[#0088cc]", label: "Telegram" },
  website: { icon: WebsiteChatIcon, color: "text-indigo-600", label: "Website" },
};

export function HeroSection() {
  const [conversations, setConversations] = useState<DemoConversation[]>(
    INITIAL_DEMO_CONVERSATIONS.slice(0, 5),
  );
  const [selectedId, setSelectedId] = useState<string>("conv-1");
  const [channelFilter, setChannelFilter] = useState<"all" | DemoChannelType>("all");
  const [draft, setDraft] = useState("");

  const visibleConversations =
    channelFilter === "all"
      ? conversations.slice(0, 4)
      : conversations.filter((c) => c.channelType === channelFilter);

  const activeConv =
    visibleConversations.find((c) => c.id === selectedId) ||
    visibleConversations[0] ||
    conversations[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !activeConv) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id
          ? {
              ...c,
              lastMessageTime: "Just now",
              messages: [
                ...c.messages,
                {
                  id: `hero-msg-${Date.now()}`,
                  sender: "agent",
                  senderName: "You (Demo)",
                  content: text,
                  timestamp: "Just now",
                  status: "delivered",
                },
              ],
            }
          : c,
      ),
    );
    setDraft("");
  };

  return (
    <section
      id="top"
      className="relative bg-[#101D35] text-white pt-24 pb-12 lg:pt-28 lg:pb-14 overflow-hidden"
    >
      <SectionBackdrop variant="navy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Hero Copy */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold tracking-wider uppercase text-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
            Omnichannel Customer Communication
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.13] text-white">
            Every Customer Conversation.{" "}
            <span className="text-blue-400">One Connected Workspace.</span>
          </h1>

          <p className="text-base text-slate-300 leading-relaxed">
            Connect your messaging channels, bring every conversation together, and empower your
            team to engage customers from one intelligent workspace.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/product"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>Explore the Platform</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#channels"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              <span>View Features</span>
            </a>
            <a
              href={SITE_CONFIG.loginUrl}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Login</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
            {[
              "WhatsApp & Social Channels",
              "Website Live Chat",
              "Team Routing & Campaigns",
            ].map((label) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Actual Noxira Client Dashboard Showcase */}
        <div className="lg:col-span-7">
          <DemoDashboardFrame activeTab="inbox" compact>
            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[390px]">
              {/* Conversation List */}
              <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-2.5 space-y-2">
                <div className="flex flex-wrap items-center gap-1 pb-0.5">
                  {(["all", "whatsapp", "instagram", "messenger", "telegram"] as const).map(
                    (ch) => (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setChannelFilter(ch)}
                        className={`px-2 py-1 rounded text-[10px] font-semibold capitalize transition-colors shrink-0 ${
                          channelFilter === ch
                            ? "bg-[#111827] dark:bg-[#2563EB] text-white"
                            : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900"
                        }`}
                      >
                        {ch}
                      </button>
                    ),
                  )}
                </div>

                <div className="space-y-1.5">
                  {visibleConversations.map((conv) => {
                    const meta = CHANNEL_ICON[conv.channelType];
                    const Icon = meta.icon;
                    const isActive = activeConv?.id === conv.id;
                    const lastMsg = conv.messages[conv.messages.length - 1];
                    return (
                      <button
                        key={conv.id}
                        type="button"
                        onClick={() => setSelectedId(conv.id)}
                        className={`w-full text-left rounded-lg p-2 border transition-colors ${
                          isActive
                            ? "bg-white dark:bg-slate-900 border-[#2563EB] shadow-sm"
                            : "bg-white/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {conv.customerName}
                          </span>
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${meta.color}`} />
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {lastMsg?.content}
                        </p>
                        <div className="flex items-center justify-between mt-1.5 text-[10px]">
                          <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 font-medium">
                            {conv.assignedTeam}
                          </span>
                          <span className="text-slate-400">{conv.lastMessageTime}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Message Thread + Customer Details */}
              <div className="md:col-span-7 flex flex-col justify-between p-3 bg-white dark:bg-slate-900">
                {activeConv && (
                  <>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {activeConv.customerName}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            {activeConv.accountName}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#0D9488] bg-teal-50 dark:bg-teal-950/50 px-2 py-0.5 rounded-full shrink-0">
                          <UserCheck className="w-3 h-3" />
                          {activeConv.assignedAgent}
                        </span>
                      </div>

                      {/* Mini Customer Details Strip */}
                      <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-2.5 py-1.5 rounded-md border border-slate-200/80 dark:border-slate-800">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {activeConv.customerCity}
                        </span>
                        <span>•</span>
                        <span>{activeConv.customerIdentifier}</span>
                        {activeConv.tags[0] && (
                          <span className="ml-auto inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium">
                            <Tag className="w-2.5 h-2.5" />
                            {activeConv.tags[0]}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1 text-[11px]">
                        {activeConv.messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`rounded-lg px-2.5 py-2 ${
                              msg.sender === "agent"
                                ? "ml-auto max-w-[85%] bg-[#2563EB] text-white"
                                : msg.sender === "note"
                                ? "bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200 text-[10px]"
                                : "max-w-[85%] bg-[#F8FAFC] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100"
                            }`}
                          >
                            <div>{msg.content}</div>
                            <div
                              className={`mt-1 flex items-center justify-end gap-1 text-[9px] ${
                                msg.sender === "agent"
                                  ? "text-blue-100"
                                  : "text-slate-400"
                              }`}
                            >
                              <span>{msg.timestamp}</span>
                              {msg.sender === "agent" && <CheckCheck className="w-3 h-3" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <form
                      onSubmit={handleSend}
                      className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5"
                    >
                      <input
                        type="text"
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder={`Reply as ${activeConv.assignedAgent}...`}
                        className="flex-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                      />
                      <button
                        type="submit"
                        aria-label="Send sample reply"
                        className="p-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </DemoDashboardFrame>
        </div>
      </div>
    </section>
  );
}
