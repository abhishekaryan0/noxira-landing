"use client";

import React, { useMemo, useState } from "react";
import { Search, Mail, MapPin, Tag, MessageSquare } from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { DEMO_CONTACTS, DemoContact } from "@/data/demo-contacts";

export default function ContactsDemo() {
  const [search, setSearch] = useState("");
  const [channelFilter, setChannelFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [selected, setSelected] = useState<DemoContact>(DEMO_CONTACTS[0]);

  const allTags = Array.from(new Set(DEMO_CONTACTS.flatMap((c) => c.tags)));

  const filtered = useMemo(() => {
    return DEMO_CONTACTS.filter((c) => {
      if (channelFilter !== "all" && c.channel !== channelFilter) return false;
      if (tagFilter !== "all" && !c.tags.includes(tagFilter)) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hit =
          c.name.toLowerCase().includes(q) ||
          c.identifier.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [search, channelFilter, tagFilter]);

  const active = filtered.find((c) => c.id === selected.id) || filtered[0] || selected;

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Keep Your Customer Information Organized.
          </div>
          <div className="text-xs text-[#64748B]">
            Search sample contacts, filter by channel or tag, and inspect recent interactions.
          </div>
        </div>
        <DemoBadge />
      </div>

      {/* Filter Bar */}
      <div className="px-5 pt-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search sample contacts..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#111827]"
          />
        </div>

        <select
          aria-label="Filter contacts by channel"
          value={channelFilter}
          onChange={(e) => setChannelFilter(e.target.value)}
          className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs text-[#111827]"
        >
          <option value="all">All Channels</option>
          <option value="WhatsApp">WhatsApp</option>
          <option value="Instagram">Instagram</option>
          <option value="Messenger">Messenger</option>
        </select>

        <select
          aria-label="Filter contacts by tag"
          value={tagFilter}
          onChange={(e) => setTagFilter(e.target.value)}
          className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs text-[#111827]"
        >
          <option value="all">All Tags</option>
          {allTags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 p-5 gap-5">
        {/* Contacts List */}
        <div className="lg:col-span-7 rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#64748B]">
              No matching sample contacts.
            </div>
          ) : (
            filtered.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelected(c)}
                className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                  active.id === c.id ? "bg-blue-50/50" : "hover:bg-[#F8FAFC]"
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-[#111827]">{c.name}</div>
                  <div className="text-[11px] text-[#64748B] font-mono">
                    {c.channel} · {c.identifier}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 justify-end">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </button>
            ))
          )}
        </div>

        {/* Contact Details */}
        <div className="lg:col-span-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3 text-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            Contact Profile
          </div>
          <div>
            <div className="text-sm font-bold text-[#111827]">{active.name}</div>
            <div className="text-[#64748B]">{active.group}</div>
          </div>
          <div className="space-y-1.5 text-[#64748B] pt-2 border-t border-[#E2E8F0]">
            <div className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" />
              <span>{active.email}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>{active.city}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>{active.tags.join(", ")}</span>
            </div>
          </div>
          <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5">
            <div className="font-semibold text-[#111827] flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#0D9488]" />
              Recent Interaction
            </div>
            <p className="text-[#64748B]">{active.lastInteraction}</p>
            <div className="rounded-lg bg-white border border-[#E2E8F0] p-2.5 text-[11px] text-[#111827]">
              Note: {active.recentNote}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
