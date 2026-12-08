import React from "react";
import { CheckCircle2, Star, Users, GitBranch } from "lucide-react";
import { WhatsAppIcon, MessengerIcon, InstagramIcon, TelegramIcon } from "./ChannelIcons";

const SAMPLE_ACCOUNTS = [
  {
    platform: "Facebook Messenger",
    name: "Noxira Store Page",
    handle: "Page ID: 10849••••",
    teams: ["Sales Team"],
    defaultTeam: "Sales Team",
    routing: "Round Robin",
    icon: MessengerIcon,
    badgeClass: "bg-blue-50 text-[#0084FF]",
  },
  {
    platform: "Facebook Messenger",
    name: "Noxira Support Page",
    handle: "Page ID: 20491••••",
    teams: ["Customer Support"],
    defaultTeam: "Customer Support",
    routing: "Balanced",
    icon: MessengerIcon,
    badgeClass: "bg-blue-50 text-[#0084FF]",
  },
  {
    platform: "Instagram",
    name: "Noxira Official",
    handle: "@noxira.official",
    teams: ["Marketing Team", "Sales Team"],
    defaultTeam: "Marketing Team",
    routing: "Manual Queue",
    icon: InstagramIcon,
    badgeClass: "bg-pink-50 text-pink-600",
  },
  {
    platform: "WhatsApp Business",
    name: "Sales Number",
    handle: "+91 98XXX XX101",
    teams: ["Sales Team"],
    defaultTeam: "Sales Team",
    routing: "Balanced",
    icon: WhatsAppIcon,
    badgeClass: "bg-[#E8F8EE] text-[#128C7E]",
  },
  {
    platform: "WhatsApp Business",
    name: "Support Number",
    handle: "+91 98XXX XX202",
    teams: ["Customer Support"],
    defaultTeam: "Customer Support",
    routing: "Round Robin",
    icon: WhatsAppIcon,
    badgeClass: "bg-[#E8F8EE] text-[#128C7E]",
  },
  {
    platform: "Telegram Bot",
    name: "Support & Order Bots",
    handle: "@NoxiraSupportBot",
    teams: ["Customer Support"],
    defaultTeam: "Customer Support",
    routing: "Balanced",
    icon: TelegramIcon,
    badgeClass: "bg-sky-50 text-[#0088cc]",
  },
  {
    platform: "Telegram Personal",
    name: "Founder Telegram",
    handle: "+91 98XXX XX410",
    teams: ["Sales Team"],
    defaultTeam: "Sales Team",
    routing: "Manual Queue",
    icon: TelegramIcon,
    badgeClass: "bg-sky-50 text-[#2AABEE]",
  },
];

export function MultiAccountSection() {
  return (
    <section id="multi-account" className="bg-white py-20 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Connected Account Management Interface Preview */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]">
              <div>
                <div className="text-sm font-bold text-[#111827]">Connected Channel Accounts</div>
                <div className="text-xs text-[#64748B]">
                  Illustrative multi-account configuration (credentials kept private on backend)
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white border border-[#E2E8F0] text-[#111827]">
                {SAMPLE_ACCOUNTS.length} Active Accounts
              </span>
            </div>

            <div className="space-y-2.5">
              {SAMPLE_ACCOUNTS.map((acc) => {
                const Icon = acc.icon;
                return (
                  <div
                    key={acc.name}
                    className="rounded-lg bg-white border border-[#E2E8F0] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${acc.badgeClass}`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-[#111827]">{acc.name}</span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Connected
                          </span>
                        </div>
                        <div className="text-xs text-[#64748B] font-mono">{acc.handle}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      {acc.teams.map((team) => (
                        <span
                          key={team}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-medium ${
                            team === acc.defaultTeam
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : "bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]"
                          }`}
                        >
                          {team === acc.defaultTeam && <Star className="w-2.5 h-2.5 fill-current" />}
                          {team}
                        </span>
                      ))}
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-medium">
                        {acc.routing}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Narrative */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Multi-Account Management
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
            Manage Multiple Business Accounts From One Workspace.
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            Organizations are never limited to one account per platform. Connect multiple Facebook
            Pages, Instagram professional accounts, and WhatsApp Business phone numbers — each with
            independent connection status, team access, and default routing.
          </p>

          <ul className="space-y-3 pt-1">
            {[
              {
                icon: CheckCircle2,
                title: "Independent account connections",
                desc: "Connect, reconnect, or disconnect individual accounts without affecting historical messages.",
              },
              {
                icon: Users,
                title: "Account-level team access",
                desc: "Grant specific teams access to only the accounts they are responsible for managing.",
              },
              {
                icon: GitBranch,
                title: "Default routing configuration",
                desc: "Set a default routing team and strategy (Manual, Round Robin, or Balanced) per account.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-[#0D9488] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#111827]">{item.title}</div>
                    <div className="text-sm text-[#64748B]">{item.desc}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
