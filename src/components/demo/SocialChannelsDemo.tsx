"use client";

import React, { useState } from "react";
import { CheckCircle2, Users, Star, X } from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { WhatsAppIcon, MessengerIcon, InstagramIcon, TelegramIcon } from "@/components/ChannelIcons";
import {
  INITIAL_DEMO_CHANNELS,
  DemoChannelAccount,
  DemoPlatform,
} from "@/data/demo-channels";

const PLATFORM_META: Record<
  DemoPlatform,
  { icon: React.ComponentType<{ className?: string }>; badge: string }
> = {
  facebook: { icon: MessengerIcon, badge: "bg-blue-50 text-[#0084FF]" },
  instagram: { icon: InstagramIcon, badge: "bg-pink-50 text-pink-600" },
  whatsapp: { icon: WhatsAppIcon, badge: "bg-[#E8F8EE] text-[#128C7E]" },
  telegram: { icon: TelegramIcon, badge: "bg-sky-50 text-[#0088cc]" },
};

const ALL_DEMO_TEAMS = ["Customer Support", "Sales", "Marketing"];

export default function SocialChannelsDemo() {
  const [accounts, setAccounts] = useState<DemoChannelAccount[]>(INITIAL_DEMO_CHANNELS);
  const [platformFilter, setPlatformFilter] = useState<"all" | DemoPlatform>("all");
  const [selectedAccount, setSelectedAccount] = useState<DemoChannelAccount>(
    INITIAL_DEMO_CHANNELS[0],
  );
  const [editingAccount, setEditingAccount] = useState<DemoChannelAccount | null>(null);
  const [draftTeams, setDraftTeams] = useState<string[]>([]);
  const [draftDefaultTeam, setDraftDefaultTeam] = useState<string>("");

  const filtered =
    platformFilter === "all"
      ? accounts
      : accounts.filter((a) => a.platform === platformFilter);

  const openManageAccess = (acc: DemoChannelAccount) => {
    setEditingAccount(acc);
    setDraftTeams(acc.assignedTeams);
    setDraftDefaultTeam(acc.defaultRoutingTeam);
  };

  const toggleTeam = (team: string) => {
    setDraftTeams((prev) => {
      if (prev.includes(team)) {
        const next = prev.filter((t) => t !== team);
        if (draftDefaultTeam === team) setDraftDefaultTeam(next[0] || "");
        return next;
      }
      const next = [...prev, team];
      if (!draftDefaultTeam) setDraftDefaultTeam(team);
      return next;
    });
  };

  const saveDemoAccess = () => {
    if (!editingAccount) return;
    const updated: DemoChannelAccount = {
      ...editingAccount,
      assignedTeams: draftTeams,
      defaultRoutingTeam: draftDefaultTeam || draftTeams[0] || "Unassigned",
    };
    setAccounts((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    if (selectedAccount.id === updated.id) setSelectedAccount(updated);
    setEditingAccount(null);
  };

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden relative">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Connect Multiple Business Accounts. Manage Them Together.
          </div>
          <div className="text-xs text-[#64748B]">
            Sample demo accounts shown below. Filter by platform or click Manage Access to preview
            team assignments.
          </div>
        </div>
        <DemoBadge />
      </div>

      {/* Filters */}
      <div className="px-5 pt-4 flex flex-wrap items-center gap-2">
        {(
          [
            { id: "all", label: `All Platforms (${accounts.length})` },
            { id: "facebook", label: "Facebook" },
            { id: "instagram", label: "Instagram" },
            { id: "whatsapp", label: "WhatsApp" },
            { id: "telegram", label: "Telegram" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setPlatformFilter(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              platformFilter === tab.id
                ? "bg-[#101D35] text-white"
                : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B] hover:text-[#111827]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 p-5 gap-5">
        {/* Account Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {filtered.map((acc) => {
            const meta = PLATFORM_META[acc.platform];
            const Icon = meta.icon;
            const isSelected = selectedAccount.id === acc.id;
            return (
              <div
                key={acc.id}
                onClick={() => setSelectedAccount(acc)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setSelectedAccount(acc);
                }}
                className={`rounded-xl border p-4 cursor-pointer transition-colors flex flex-col justify-between gap-3 ${
                  isSelected
                    ? "border-[#2563EB] bg-blue-50/30"
                    : "border-[#E2E8F0] bg-[#F8FAFC] hover:bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${meta.badge}`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#111827]">{acc.name}</div>
                      <div className="text-[11px] text-[#64748B] font-mono">{acc.identifier}</div>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    {acc.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
                  <div className="flex flex-wrap gap-1">
                    {acc.assignedTeams.map((team) => (
                      <span
                        key={team}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium border ${
                          team === acc.defaultRoutingTeam
                            ? "bg-amber-50 text-amber-800 border-amber-200"
                            : "bg-white text-[#64748B] border-[#E2E8F0]"
                        }`}
                      >
                        {team === acc.defaultRoutingTeam && (
                          <Star className="w-2.5 h-2.5 fill-current" />
                        )}
                        {team}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openManageAccess(acc);
                    }}
                    className="text-[11px] font-semibold text-[#2563EB] hover:underline"
                  >
                    Manage Access
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Account Details */}
        <div className="lg:col-span-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3 text-xs">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
            Sample Account Details
          </div>
          <div>
            <div className="text-sm font-bold text-[#111827]">{selectedAccount.name}</div>
            <div className="text-[#64748B]">{selectedAccount.platformLabel}</div>
          </div>
          <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Connected Date</span>
              <span className="font-semibold text-[#111827]">{selectedAccount.connectedDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Default Routing Team</span>
              <span className="font-semibold text-[#111827]">
                {selectedAccount.defaultRoutingTeam}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Routing Strategy</span>
              <span className="font-semibold text-[#2563EB]">
                {selectedAccount.routingStrategy}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openManageAccess(selectedAccount)}
            className="w-full mt-2 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#101D35] text-white font-semibold"
          >
            <Users className="w-3.5 h-3.5" />
            Preview Team Access Change
          </button>
        </div>
      </div>

      {/* Demo Manage Access Modal */}
      {editingAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white border border-[#E2E8F0] shadow-xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#111827]">
                  Manage Team Access (Demo Preview)
                </h3>
                <p className="text-xs text-[#64748B]">{editingAccount.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingAccount(null)}
                className="p-1 rounded text-[#64748B] hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {ALL_DEMO_TEAMS.map((team) => {
                const checked = draftTeams.includes(team);
                const isDefault = draftDefaultTeam === team;
                return (
                  <div
                    key={team}
                    className="flex items-center justify-between rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs"
                  >
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-[#111827]">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTeam(team)}
                      />
                      <span>{team}</span>
                    </label>
                    {checked && (
                      <button
                        type="button"
                        onClick={() => setDraftDefaultTeam(team)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                          isDefault
                            ? "bg-amber-50 text-amber-800 border-amber-200"
                            : "text-[#64748B] border-[#E2E8F0]"
                        }`}
                      >
                        {isDefault ? "★ Default Route" : "Set Default"}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setEditingAccount(null)}
                className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#111827]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveDemoAccess}
                className="px-4 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-semibold"
              >
                Apply Demo Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
