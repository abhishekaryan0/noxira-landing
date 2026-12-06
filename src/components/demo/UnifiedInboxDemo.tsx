"use client";

import React, { useMemo, useState } from "react";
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
} from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";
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
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            All Your Customer Conversations in One Inbox.
          </div>
          <div className="text-xs text-[#64748B]">
            Filter channels, switch conversations, change statuses, or send a simulated reply or
            internal note.
          </div>
        </div>
        <DemoBadge />
      </div>

      {/* 3-Panel Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
        {/* Left: Conversation List */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E2E8F0] bg-[#F8FAFC] p-3 space-y-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sample conversations..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-white text-xs text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-1">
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
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors shrink-0 ${
                  channelFilter === tab.id
                    ? "bg-[#101D35] text-white"
                    : "bg-white border border-[#E2E8F0] text-[#64748B] hover:text-[#111827]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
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
                    onClick={() => setSelectedId(conv.id)}
                    className={`w-full text-left rounded-lg p-3 border transition-colors ${
                      isSelected
                        ? "bg-white border-[#2563EB] shadow-sm"
                        : "bg-white/80 border-[#E2E8F0] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#111827] truncate">
                        {conv.customerName}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {conv.unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold">
                            {conv.unreadCount}
                          </span>
                        )}
                        <Icon className={`w-3.5 h-3.5 ${meta.color}`} />
                      </div>
                    </div>
                    <p className="text-[11px] text-[#64748B] truncate mt-1">{last?.content}</p>
                    <div className="flex items-center justify-between mt-2 text-[10px]">
                      <span className="px-1.5 py-0.5 rounded bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B] capitalize">
                        {conv.status}
                      </span>
                      <span className="text-[#64748B]">{conv.lastMessageTime}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Center: Message History + Composer */}
        <div className="lg:col-span-5 flex flex-col justify-between p-4 bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
          {active && (
            <>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <div>
                    <div className="text-sm font-bold text-[#111827]">{active.customerName}</div>
                    <div className="text-[11px] text-[#64748B]">{active.accountName}</div>
                  </div>
                  <select
                    aria-label="Conversation status"
                    value={active.status}
                    onChange={(e) => handleStatusChange(e.target.value as DemoConvStatus)}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#111827]"
                  >
                    <option value="open">Open</option>
                    <option value="unread">Unread</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>

                <div className="space-y-2.5 max-h-[270px] overflow-y-auto pr-1 text-xs">
                  {active.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`rounded-lg px-3 py-2 ${
                        msg.sender === "agent"
                          ? "ml-auto max-w-[85%] bg-[#2563EB] text-white"
                          : msg.sender === "note"
                          ? "bg-amber-50 border border-amber-200 text-amber-900"
                          : "max-w-[85%] bg-[#F8FAFC] border border-[#E2E8F0] text-[#111827]"
                      }`}
                    >
                      {msg.sender === "note" && (
                        <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-0.5">
                          Internal Note · {msg.senderName}
                        </div>
                      )}
                      <div>{msg.content}</div>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                          msg.sender === "agent" ? "text-blue-100" : "text-[#64748B]"
                        }`}
                      >
                        <span>{msg.timestamp}</span>
                        {msg.sender === "agent" && <CheckCheck className="w-3 h-3" />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setComposerMode("reply")}
                    className={`px-2.5 py-1 rounded-md font-semibold ${
                      composerMode === "reply"
                        ? "bg-[#2563EB] text-white"
                        : "bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0]"
                    }`}
                  >
                    Reply
                  </button>
                  <button
                    type="button"
                    onClick={() => setComposerMode("note")}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-semibold ${
                      composerMode === "note"
                        ? "bg-amber-500 text-white"
                        : "bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0]"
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
                        : `Type a simulated reply to ${active.customerName}...`
                    }
                    className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#111827] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                  />
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white transition-colors ${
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

        {/* Right: Customer Profile */}
        <div className="lg:col-span-3 bg-[#F8FAFC] p-4 space-y-4 text-xs">
          {active && (
            <>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Customer Profile
                </div>
                <div className="mt-2 font-bold text-sm text-[#111827]">{active.customerName}</div>
                <div className="text-[#64748B] font-mono text-[11px] mt-0.5">
                  {active.customerIdentifier}
                </div>
                <div className="mt-2.5 space-y-1.5 text-[#64748B]">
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

              <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Assignment
                </div>
                <div className="flex items-center gap-1.5 font-medium text-[#111827]">
                  <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>{active.assignedTeam}</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#64748B]">
                  <UserCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{active.assignedAgent}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Tags
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {active.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[11px] text-[#111827]"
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
      </div>
    </div>
  );
}
