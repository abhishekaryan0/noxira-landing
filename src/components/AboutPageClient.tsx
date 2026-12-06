"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Inbox,
  Radio,
  Users,
  ShieldCheck,
  Send,
  MessageSquare,
  BarChart2,
  Wallet,
  Lock,
  Layers,
  ArrowRight,
  CheckCircle2,
  Building2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FinalCtaAndFooter } from "@/components/FinalCtaAndFooter";
import { ContactSalesModal } from "@/components/ContactSalesModal";
import { SectionBackdrop } from "@/components/SectionBackdrop";
import {
  WhatsAppIcon,
  MessengerIcon,
  InstagramIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "@/components/ChannelIcons";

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

const WORKSPACE_ROLES = [
  {
    role: "Client Owner",
    badge: "Full Workspace Control",
    points: [
      "Connect & manage all social channels and website chat widgets",
      "Create teams, invite members, and assign role permissions",
      "Manage SaaS subscription plans, add-ons, invoices & Communication Wallet",
      "Access organization-wide reports, broadcasts, and contacts",
    ],
  },
  {
    role: "Manager",
    badge: "Team & Queue Oversight",
    points: [
      "Monitor conversations across assigned teams and channels",
      "Assign or reassign inquiries between agents and teams",
      "Review channel activity, response times, and agent performance",
      "Coordinate campaign schedules and saved reply standards",
    ],
  },
  {
    role: "Agent",
    badge: "Focused Inbox Execution",
    points: [
      "View only conversations from channels authorized for their team",
      "Reply across WhatsApp, Messenger, Instagram, Telegram & Web Chat",
      "Collaborate privately with Internal Notes and Saved Replies",
      "Update conversation status (Open, Unread, Resolved) and customer tags",
    ],
  },
];

const ARCHITECTURE_STEPS = [
  {
    step: "01",
    title: "Connect Channels",
    desc: "Link WhatsApp Business numbers, Facebook Pages, Instagram accounts, Telegram bots, and Website Live Chat widgets.",
  },
  {
    step: "02",
    title: "Configure Teams & Routing",
    desc: "Assign channel access to Sales, Support, or Marketing teams and pick Manual, Round Robin, or Balanced routing.",
  },
  {
    step: "03",
    title: "Manage Unified Inbox",
    desc: "Handle incoming inquiries with full customer context, tags, internal notes, and saved replies in one place.",
  },
  {
    step: "04",
    title: "Engage with Broadcasts",
    desc: "Organize contact groups and send targeted campaigns across supported channels with preview and delivery tracking.",
  },
  {
    step: "05",
    title: "Track Performance & Usage",
    desc: "Monitor response metrics, channel volume, team productivity, and plan/wallet usage from Reports & Billing.",
  },
];

export function AboutPageClient() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        onSelectExplorerTab={() => {}}
      />

      <main className="flex-1">
        {/* Navy Hero */}
        <section className="relative bg-[#101D35] text-white pt-28 pb-14 overflow-hidden border-b border-white/10">
          <SectionBackdrop variant="navy" />
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold tracking-wider uppercase text-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
              About Noxira • Powering Business Communication
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight">
              One Connected Workspace for Every Customer Conversation.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Noxira is a multi-tenant omnichannel customer communication platform built for modern
              businesses, support teams, sales organizations, and agencies. Instead of juggling
              personal phones, disconnected social apps, and spreadsheets, Noxira brings every
              supported messaging channel, team workflow, campaign, and analytics view together.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/#product-explorer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                <span>Explore Interactive Product</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <span>View Plans &amp; Pricing</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Supported Channels Strip */}
        <section className="bg-white dark:bg-slate-900 py-8 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-[#111827] dark:text-slate-200">
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" /> WhatsApp Business
            </span>
            <span className="inline-flex items-center gap-2">
              <MessengerIcon className="w-4 h-4 text-[#0084FF]" /> Facebook Messenger
            </span>
            <span className="inline-flex items-center gap-2">
              <InstagramIcon className="w-4 h-4 text-pink-600" /> Instagram Direct
            </span>
            <span className="inline-flex items-center gap-2">
              <TelegramIcon className="w-4 h-4 text-[#0088cc]" /> Telegram Bots
            </span>
            <span className="inline-flex items-center gap-2">
              <WebsiteChatIcon className="w-4 h-4 text-indigo-600" /> Website Live Chat
            </span>
          </div>
        </section>

        {/* Core Platform Architecture */}
        <section className="py-12 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl mx-auto text-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Platform Architecture
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
                How Noxira Solves Fragmented Communication
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                Every module inside Noxira is designed around multi-channel clarity, strict team
                access control, and measurable operational visibility.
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

        {/* Role-Based Workspaces */}
        <section className="bg-white dark:bg-slate-900 py-12 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl mx-auto text-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                Role-Based Access Control
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
                Tailored Workspaces for Every Role
              </h2>
              <p className="text-sm text-[#64748B] dark:text-slate-400">
                Keep sensitive billing, channel credentials, and team queues cleanly separated across
                your organization.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {WORKSPACE_ROLES.map((item) => (
                <div
                  key={item.role}
                  className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-6 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#111827] dark:text-white">
                      {item.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400">
                      {item.badge}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-[#64748B] dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5-Step Workflow + Security & Isolation */}
        <section className="py-12 border-b border-[#E2E8F0] dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl mx-auto text-center space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                End-to-End Workflow
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
                From Channel Connection to Measurable Results
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ARCHITECTURE_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 p-5 space-y-2"
                >
                  <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-400">
                    Step {s.step}
                  </span>
                  <h3 className="text-sm font-bold text-[#111827] dark:text-white">{s.title}</h3>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Security & Multi-Tenant Isolation Banner */}
            <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827] dark:text-white">
                    Tenant-Isolated Workspaces
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
                    Every organization&apos;s contacts, channels, conversations, and wallet ledger are
                    strictly isolated per workspace.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-[#0D9488] flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827] dark:text-white">
                    Plan &amp; Entitlement Controls
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
                    Real-time usage metering across team seats, channels, contacts, broadcasts, and
                    automations with modular add-on support.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 flex items-center justify-center shrink-0">
                  <BarChart2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#111827] dark:text-white">
                    Actionable Reporting
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1 leading-relaxed">
                    Track incoming/outgoing message trends, channel breakdown, agent resolution
                    speed, and campaign delivery in one place.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FinalCtaAndFooter onOpenContact={() => setContactOpen(true)} />
      <ContactSalesModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
