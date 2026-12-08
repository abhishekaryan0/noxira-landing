import React from "react";
import Link from "next/link";
import { Inbox, Radio, Users, ShieldCheck, Send, Wallet } from "lucide-react";

const PLATFORM_PILLARS = [
  {
    icon: Inbox,
    title: "3-Panel Unified Inbox",
    detail:
      "Every customer conversation from WhatsApp Business, Facebook Messenger, Instagram Direct, Telegram, and Website Live Chat lands in one structured inbox. Agents can filter by channel or status, switch conversations, use Saved Replies, add Internal Notes, and update tags without leaving the thread.",
  },
  {
    icon: Radio,
    title: "Multi-Account Channel Hub",
    detail:
      "Organizations can connect multiple independent accounts per platform — such as separate WhatsApp Business numbers for Sales and Support, multiple Facebook Pages, Instagram professional accounts, and Telegram bots — with real-time connection status and routing controls.",
  },
  {
    icon: Users,
    title: "Team Collaboration & Smart Routing",
    detail:
      "Map each connected channel to one or more teams while setting a single default routing team for new inquiries. Choose Manual, Round Robin, or Balanced workload distribution so incoming conversations reach the right specialist immediately.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Workspaces (Owner, Manager, Agent)",
    detail:
      "Client Owners manage billing, channels, and workspace settings; Managers oversee team queues and performance reports; Agents work inside a focused inbox scoped strictly to their assigned team channels.",
  },
  {
    icon: Send,
    title: "Contacts, Groups & Broadcast Campaigns",
    detail:
      "Maintain unified customer profiles with channel identifiers, tags, and conversation history. Segment contacts into groups and run structured broadcast campaigns with channel selection, audience targeting, message preview, and delivery reporting.",
  },
  {
    icon: Wallet,
    title: "SaaS Subscriptions + Separate Communication Wallet",
    detail:
      "Platform features, team seats, channel slots, and automation limits are governed by transparent SaaS plans and modular add-ons, while WhatsApp Business and SMS provider messaging charges are metered separately in a prepaid Communication Wallet.",
  },
];

export function PlatformArchitectureSection() {
  return (
    <section
      id="platform-architecture"
      className="bg-[#F8FAFC] dark:bg-slate-950 py-12 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Platform Architecture
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            How Noxira Solves Fragmented Communication
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Every module inside Noxira is designed around multi-channel clarity, strict team access
            control, and measurable operational visibility across{" "}
            <Link href="/cpaas-platform" className="text-[#2563EB] hover:underline font-medium">
              CPaaS
            </Link>
            ,{" "}
            <Link href="/omnichannel-communication" className="text-[#2563EB] hover:underline font-medium">
              omnichannel communication
            </Link>
            , and{" "}
            <Link href="/business-messaging" className="text-[#2563EB] hover:underline font-medium">
              business messaging
            </Link>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PLATFORM_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#111827] dark:text-white">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
