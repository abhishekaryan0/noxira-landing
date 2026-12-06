"use client";

import React, { useState } from "react";
import { Users, Shield, Radio, MessageSquare } from "lucide-react";
import { DemoBadge } from "@/components/shared/DemoBadge";
import { DEMO_TEAMS, DEMO_TEAM_MEMBERS, DemoTeamMember } from "@/data/demo-teams";

export default function TeamManagementDemo() {
  const [view, setView] = useState<"teams" | "members">("teams");
  const [selectedTeamId, setSelectedTeamId] = useState<string>(DEMO_TEAMS[0].id);
  const [selectedMember, setSelectedMember] = useState<DemoTeamMember>(DEMO_TEAM_MEMBERS[0]);

  const activeTeam = DEMO_TEAMS.find((t) => t.id === selectedTeamId) || DEMO_TEAMS[0];
  const teamMembers = DEMO_TEAM_MEMBERS.filter((m) => m.teamId === activeTeam.id);

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-bold text-[#111827]">
            Organize Your Team. Control Channel Access.
          </div>
          <div className="text-xs text-[#64748B]">
            Switch between teams, inspect assigned channels, and view member workload.
          </div>
        </div>
        <DemoBadge />
      </div>

      {/* Sub-navigation */}
      <div className="px-5 pt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setView("teams")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              view === "teams"
                ? "bg-[#101D35] text-white"
                : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]"
            }`}
          >
            Team Overview
          </button>
          <button
            type="button"
            onClick={() => setView("members")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
              view === "members"
                ? "bg-[#101D35] text-white"
                : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]"
            }`}
          >
            All Members ({DEMO_TEAM_MEMBERS.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          {DEMO_TEAMS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSelectedTeamId(t.id);
                const first = DEMO_TEAM_MEMBERS.find((m) => m.teamId === t.id);
                if (first) setSelectedMember(first);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                selectedTeamId === t.id
                  ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                  : "border-[#E2E8F0] bg-white text-[#64748B]"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 p-5 gap-5">
        {/* Left/Center: Team Card + Members */}
        <div className="lg:col-span-8 space-y-4">
          {view === "teams" ? (
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#111827]">{activeTeam.name}</h3>
                  <p className="text-xs text-[#64748B]">{activeTeam.description}</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] font-semibold text-[#111827]">
                    {activeTeam.activeChats} Active Chats
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 font-semibold text-amber-800">
                    {activeTeam.unassignedQueue} Unassigned
                  </span>
                </div>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Assigned Channels ({activeTeam.assignedChannels.length})
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeTeam.assignedChannels.map((ch) => (
                    <span
                      key={ch}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-xs font-medium text-[#111827]"
                    >
                      <Radio className="w-3 h-3 text-[#0D9488]" />
                      {ch}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mb-2">
                  Team Members ({teamMembers.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {teamMembers.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSelectedMember(m)}
                      className={`text-left rounded-lg border p-3 transition-colors ${
                        selectedMember.id === m.id
                          ? "bg-white border-[#2563EB] shadow-sm"
                          : "bg-white border-[#E2E8F0] hover:border-slate-300"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#111827]">{m.name}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            m.status === "Online"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {m.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-[#64748B] mt-1 flex items-center justify-between">
                        <span>{m.role}</span>
                        <span>
                          {m.activeConversations}/{m.maxCapacity} chats
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E2E8F0] divide-y divide-[#E2E8F0]">
              {DEMO_TEAM_MEMBERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMember(m)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-2 transition-colors ${
                    selectedMember.id === m.id ? "bg-blue-50/50" : "hover:bg-[#F8FAFC]"
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#111827]">{m.name}</div>
                    <div className="text-[11px] text-[#64748B]">
                      {m.role} · {m.teamName}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-[#64748B]">{m.activeConversations} active</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                        m.status === "Online"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {m.status}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Member Detail & Role Distinction */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-3">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              Selected Member
            </div>
            <div>
              <div className="text-sm font-bold text-[#111827]">{selectedMember.name}</div>
              <div className="text-xs text-[#64748B]">{selectedMember.email}</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-white border border-[#E2E8F0] p-2.5">
                <div className="text-[10px] text-[#64748B]">Role</div>
                <div className="font-bold text-[#111827]">{selectedMember.role}</div>
              </div>
              <div className="rounded-lg bg-white border border-[#E2E8F0] p-2.5">
                <div className="text-[10px] text-[#64748B]">Workload</div>
                <div className="font-bold text-[#2563EB]">
                  {selectedMember.activeConversations} / {selectedMember.maxCapacity}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-2.5 text-xs">
            <div className="font-bold text-[#111827] flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#0D9488]" />
              Role Scope Summary
            </div>
            <div className="text-[#64748B]">
              <strong className="text-[#111827]">Client Owner:</strong> Full channels, teams,
              billing & analytics.
            </div>
            <div className="text-[#64748B]">
              <strong className="text-[#111827]">Manager:</strong> Team queues, agent workload &
              permitted channels.
            </div>
            <div className="text-[#64748B]">
              <strong className="text-[#111827]">Agent:</strong> Assigned chats & availability
              status only.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
