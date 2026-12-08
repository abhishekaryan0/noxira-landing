"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Send,
  StickyNote,
  Tag,
  UserCheck,
  Users,
  Mail,
  MapPin,
  CheckCheck,
  PanelRight,
} from "lucide-react";
import {
  WhatsAppIcon,
  InstagramIcon,
  MessengerIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "@/components/ChannelIcons";
import {
  INITIAL_DEMO_CONVERSATIONS,
  DemoChannelType,
  DemoConvStatus,
  DemoConversation,
} from "@/data/demo-conversations";

const CHANNEL_META: Record<
  DemoChannelType,
  { icon: React.ComponentType<{ className?: string }>; color: string; label: string }
> = {
  whatsapp: { icon: WhatsAppIcon, color: "text-[#25D366]", label: "WhatsApp" },
  instagram: { icon: InstagramIcon, color: "text-pink-600", label: "Instagram" },
  messenger: { icon: MessengerIcon, color: "text-[#0084FF]", label: "Facebook" },
  telegram: { icon: TelegramIcon, color: "text-[#0088cc]", label: "Telegram" },
  website: { icon: WebsiteChatIcon, color: "text-indigo-600", label: "Website" },
};

export default function UnifiedInboxDemo() {
  const [conversations, setConversations] = useState<DemoConversation[]>(INITIAL_DEMO_CONVERSATIONS);
  const [selectedId, setSelectedId] = useState<string>("conv-1");
  const [channelFilter, setChannelFilter] = useState<"all" | DemoChannelType>("all");
  const [search, setSearch] = useState("");
  const [composerMode, setComposerMode] = useState<"reply" | "note">("reply");
  const [draft, setDraft] = useState("");
  const [mobilePane, setMobilePane] = useState<"list" | "chat" | "profile">("chat");
  const [showProfile, setShowProfile] = useState(true);
  const messagesScrollRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    return conversations.filter((c) => {
      if (channelFilter !== "all" && c.channelType !== channelFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          c.customerName.toLowerCase().includes(q) ||
          c.accountName.toLowerCase().includes(q) ||
          c.messages.some((m) => m.content.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [conversations, channelFilter, search]);

  const active = filtered.find((c) => c.id === selectedId) || filtered[0] || conversations[0];

  useEffect(() => {
    const el = messagesScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [active?.id, active?.messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !active) return;
    setConversations((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              unreadCount: 0,
              lastMessageTime: "Just now",
              messages: [
                ...c.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: composerMode === "note" ? "note" : "agent",
                  senderName: composerMode === "note" ? "Internal Note (Demo)" : active.assignedAgent,
                  content: text,
                  timestamp: "Just now",
                  status: composerMode === "reply" ? "delivered" : undefined,
                },
              ],
            }
          : c,
      ),
    );
    setDraft("");
  };

  const handleStatusChange = (status: DemoConvStatus) => {
    if (!active) return;
    setConversations((prev) =>
      prev.map((c) => (c.id === active.id ? { ...c, status, unreadCount: 0 } : c)),
    );
  };

  return (
    <div className="bg-white dark:bg-slate-900 flex flex-col">
      {/* Mobile Pane Switcher */}
      <div className="flex lg:hidden border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-1.5 gap-1">
        {(
          [
            { id: "list", label: `Chats (${filtered.length})` },
            { id: "chat", label: "Conversation" },
            { id: "profile", label: "Contact" },
          ] as const
        ).map((pane) => (
          <button
            key={pane.id}
            type="button"
            onClick={() => setMobilePane(pane.id)}
            className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              mobilePane === pane.id
                ? "bg-[#101D35] text-white"
                : "text-[#64748B] hover:text-[#111827] dark:text-slate-300"
            }`}
          >
            {pane.label}
          </button>
        ))}
      </div>

      {/* Compact Bounded-Height 3-Column Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 h-[450px] min-h-0 overflow-hidden">
        {/* Column 1: Conversation List */}
        <div
          className={`${
            mobilePane === "list" ? "flex" : "hidden lg:flex"
          } lg:col-span-4 flex-col min-h-0 h-full border-r border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950`}
        >
          <div className="shrink-0 p-2.5 border-b border-[#E2E8F0] dark:border-slate-800 space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sample conversations..."
                className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "whatsapp", label: "WhatsApp" },
                  { id: "instagram", label: "Instagram" },
                  { id: "messenger", label: "Facebook" },
                  { id: "telegram", label: "Telegram" },
                  { id: "website", label: "Website" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChannelFilter(tab.id)}
                  className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-colors shrink-0 ${
                    channelFilter === tab.id
                      ? "bg-[#101D35] dark:bg-[#2563EB] text-white"
                      : "bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 text-[#64748B] dark:text-slate-300 hover:text-[#111827]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto p-2 space-y-1.5">
            {filtered.length === 0 ? (
              <div className="text-xs text-center text-[#64748B] py-6">
                No matching sample conversations.
              </div>
            ) : (
              filtered.map((conv) => {
                const meta = CHANNEL_META[conv.channelType];
                const Icon = meta.icon;
                const isSelected = active?.id === conv.id;
                const last = conv.messages[conv.messages.length - 1];
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(conv.id);
                      setMobilePane("chat");
                    }}
                    className={`w-full text-left rounded-lg p-2.5 border transition-colors ${
                      isSelected
                        ? "bg-white dark:bg-slate-900 border-[#2563EB] shadow-sm"
                        : "bg-white/80 dark:bg-slate-900/60 border-[#E2E8F0] dark:border-slate-800 hover:bg-white dark:hover:bg-slate-900"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#111827] dark:text-white truncate">
                        {conv.customerName}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {conv.unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[9px] font-bold">
                            {conv.unreadCount}
                          </span>
                        )}
                        <Icon className={`w-3.5 h-3.5 ${meta.color}`} />
                      </div>
                    </div>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate mt-0.5">
                      {last?.content}
                    </p>
                    <div className="flex items-center justify-between mt-1.5 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-[#F8FAFC] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[#64748B] dark:text-slate-300 capitalize">
                        {conv.status}
                      </span>
                      <span className="text-[#64748B] dark:text-slate-400">{conv.lastMessageTime}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Column 2: Active Conversation Panel (Header + Scrollable Messages + Bottom Composer) */}
        <div
          className={`${
            mobilePane === "chat" ? "flex" : "hidden lg:flex"
          } ${
            showProfile ? "lg:col-span-5" : "lg:col-span-8"
          } flex-col min-h-0 h-full bg-white dark:bg-slate-900 border-r border-[#E2E8F0] dark:border-slate-800`}
        >
          {active && (
            <>
              {/* Contact Header */}
              <div className="shrink-0 px-4 py-2.5 border-b border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#111827] dark:text-white truncate">
                    {active.customerName}
                  </div>
                  <div className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">
                    {active.accountName}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label="Conversation status"
                    value={active.status}
                    onChange={(e) => handleStatusChange(e.target.value as DemoConvStatus)}
                    className="rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-2 py-1 text-[11px] font-semibold text-[#111827] dark:text-white"
                  >
                    <option value="open">Open</option>
                    <option value="unread">Unread</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowProfile((v) => !v)}
                    title={showProfile ? "Hide contact panel" : "Show contact panel"}
                    className="hidden lg:inline-flex p-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#64748B] hover:text-[#111827] dark:hover:text-white"
                  >
                    <PanelRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Scrollable Message History (flex-1 min-h-0 eliminates white void!) */}
              <div
                ref={messagesScrollRef}
                className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-2.5 text-xs bg-[#F8FAFC]/50 dark:bg-slate-950/30"
              >
                {active.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl px-3 py-2 ${
                      msg.sender === "agent"
                        ? "ml-auto max-w-[82%] bg-[#2563EB] text-white"
                        : msg.sender === "note"
                        ? "bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200"
                        : "max-w-[82%] bg-white dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 text-[#111827] dark:text-slate-100"
                    }`}
                  >
                    {msg.sender === "note" && (
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-0.5">
                        Internal Note · {msg.senderName}
                      </div>
                    )}
                    <div className="leading-relaxed">{msg.content}</div>
                    <div
                      className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                        msg.sender === "agent" ? "text-blue-100" : "text-[#64748B] dark:text-slate-400"
                      }`}
                    >
                      <span>{msg.timestamp}</span>
                      {msg.sender === "agent" && <CheckCheck className="w-3 h-3" />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Fixed Bottom Message Composer */}
              <div className="shrink-0 px-3.5 py-2.5 border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setComposerMode("reply")}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                      composerMode === "reply"
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#F8FAFC] dark:bg-slate-800 text-[#64748B] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700"
                    }`}
                  >
                    Reply
                  </button>
                  <button
                    type="button"
                    onClick={() => setComposerMode("note")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold transition-colors ${
                      composerMode === "note"
                        ? "bg-amber-500 text-white"
                        : "bg-[#F8FAFC] dark:bg-slate-800 text-[#64748B] dark:text-slate-300 border border-[#E2E8F0] dark:border-slate-700"
                    }`}
                  >
                    <StickyNote className="w-3 h-3" />
                    Internal Note
                  </button>
                </div>

                <form onSubmit={handleSend} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      composerMode === "note"
                        ? "Add a team-only internal note..."
                        : `Reply to ${active.customerName}...`
                    }
                    className="flex-1 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-1.5 text-xs text-[#111827] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                  />
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors ${
                      composerMode === "note"
                        ? "bg-amber-600 hover:bg-amber-700"
                        : "bg-[#2563EB] hover:bg-blue-700"
                    }`}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>

        {/* Column 3: Compact Collapsible Customer Profile */}
        {showProfile && (
          <div
            className={`${
              mobilePane === "profile" ? "flex" : "hidden lg:flex"
            } lg:col-span-3 flex-col min-h-0 h-full overflow-y-auto bg-[#F8FAFC] dark:bg-slate-950 p-3.5 space-y-3.5 text-xs`}
          >
            {active && (
              <>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    Customer Profile
                  </div>
                  <div className="mt-1.5 font-bold text-sm text-[#111827] dark:text-white">
                    {active.customerName}
                  </div>
                  <div className="text-[#64748B] font-mono text-[11px] mt-0.5">
                    {active.customerIdentifier}
                  </div>
                  <div className="mt-2 space-y-1 text-[#64748B] dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{active.customerEmail}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{active.customerCity}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800 space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                    Assignment
                  </div>
                  <div className="flex items-center gap-1.5 font-medium text-[#111827] dark:text-white">
                    <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>{active.assignedTeam}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#64748B] dark:text-slate-400">
                    <UserCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                    <span>{active.assignedAgent}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
                    Tags
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 text-[10px] text-[#111827] dark:text-slate-200"
                      >
                        <Tag className="w-2.5 h-2.5 text-[#2563EB]" />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
