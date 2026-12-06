import React from "react";
import { SectionBackdrop } from "./SectionBackdrop";
import { Users, Shield, ArrowRightLeft, Activity } from "lucide-react";
import { WhatsAppIcon, MessengerIcon, InstagramIcon } from "./ChannelIcons";

const TEAMS = [
  {
    name: "Customer Support Team",
    focus: "Resolves post-purchase inquiries and order issues",
    channels: [
      { label: "WhatsApp Support", icon: WhatsAppIcon, color: "text-[#128C7E] bg-[#E8F8EE]" },
      { label: "Facebook Support", icon: MessengerIcon, color: "text-[#0084FF] bg-blue-50" },
    ],
  },
  {
    name: "Sales Team",
    focus: "Handles product inquiries and pre-sales conversations",
    channels: [
      { label: "Facebook Store", icon: MessengerIcon, color: "text-[#0084FF] bg-blue-50" },
      { label: "WhatsApp Sales", icon: WhatsAppIcon, color: "text-[#128C7E] bg-[#E8F8EE]" },
    ],
  },
  {
    name: "Marketing Team",
    focus: "Manages brand engagement and campaign responses",
    channels: [
      { label: "Instagram Official", icon: InstagramIcon, color: "text-pink-600 bg-pink-50" },
    ],
  },
];

export function TeamCollaborationSection() {
  return (
    <section
      id="team-collaboration"
      className="relative overflow-hidden bg-[#F8FAFC] py-20 border-b border-[#E2E8F0]"
    >
      <SectionBackdrop variant="light" flip />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            Team Collaboration
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Give Every Team the Right Conversations.
          </h2>
          <p className="text-base text-[#64748B]">
            Give teams access to the channels they manage while keeping conversations organized and
            responsibilities clear.
          </p>
        </div>

        {/* 3 Department Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TEAMS.map((team) => (
            <div
              key={team.name}
              className="rounded-xl bg-white border border-[#E2E8F0] p-6 space-y-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center">
                  <Users className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#111827]">{team.name}</h3>
                  <p className="text-xs text-[#64748B]">{team.focus}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                  Assigned Channel Access
                </div>
                <div className="space-y-2">
                  {team.channels.map((ch) => {
                    const Icon = ch.icon;
                    return (
                      <div
                        key={ch.label}
                        className="flex items-center gap-2.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-2 text-sm font-medium text-[#111827]"
                      >
                        <span className={`p-1.5 rounded-md ${ch.color}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span>{ch.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Distinction Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Shield,
              title: "Channel Access vs. Assignment",
              desc: "Team channel access controls who can see a channel; conversation assignment tracks which team or agent owns each customer thread.",
            },
            {
              icon: Activity,
              title: "Agent Availability & Workload",
              desc: "Agents manage their live status (Online, Away, Busy, Offline) and active conversation capacity.",
            },
            {
              icon: ArrowRightLeft,
              title: "Role-Based Permissions",
              desc: "Business Owners, Managers, and Agents operate in focused workspaces scoped to their permissions.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-white border border-[#E2E8F0] p-5 flex items-start gap-3"
              >
                <Icon className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[#111827]">{item.title}</div>
                  <p className="text-sm text-[#64748B] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
