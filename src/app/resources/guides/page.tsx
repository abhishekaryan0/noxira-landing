import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Implementation Guides — Channels, Routing & Broadcast Setup",
  description:
    "Step-by-step setup guides for connecting WhatsApp Business, Telegram Personal Accounts, Telegram Bots, Website Live Chat, and team routing in Noxira.",
  path: "/resources/guides",
  keywords: [
    "Noxira implementation guides",
    "WhatsApp Business setup guide",
    "Telegram MTProto setup",
    "Telegram BotFather setup",
  ],
});

const GUIDES = [
  {
    title: "Connecting a Telegram Bot (Multi-Bot Setup)",
    category: "Channels",
    href: "/channels/telegram",
    summary:
      "Create a bot in @BotFather, validate your token via getMe, review existing webhook warnings, and verify HTTPS webhook registration.",
  },
  {
    title: "Connecting a Personal Telegram Account (MTProto)",
    category: "Channels",
    href: "/channels/telegram",
    summary:
      "Sign in with your international phone number, enter your Telegram verification code and optional 2FA password, and sync 1:1 chats.",
  },
  {
    title: "Setting Up WhatsApp Business & Team Routing",
    category: "Channels",
    href: "/channels/whatsapp",
    summary:
      "Connect one or multiple WhatsApp Business phone numbers and assign default routing teams using Manual, Round Robin, or Balanced rules.",
  },
  {
    title: "Embedding Website Live Chat Widgets",
    category: "Product",
    href: "/product/live-chat",
    summary:
      "Configure widget branding, pre-chat visitor fields, welcome and offline messages, and allowed origin domains.",
  },
  {
    title: "Configuring Team Roles & Channel Permissions",
    category: "Operations",
    href: "/product/team-management",
    summary:
      "Set up Client Owners, Managers, and Agents so every team member only accesses authorized channels and queues.",
  },
  {
    title: "Running Segmented Broadcast Campaigns",
    category: "Engagement",
    href: "/product/broadcasts",
    summary:
      "Group contacts by tags, respect DND/opt-in consent flags, schedule outbound sends, and review campaign delivery states.",
  },
];

export default function GuidesPage() {
  return (
    <SiteLayout>
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <BookOpen className="w-4 h-4" />
            <span>Noxira Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
            Implementation &amp; Setup Guides
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400">
            Practical walkthroughs for configuring channels, team permissions, live chat widgets,
            and campaigns in your Noxira workspace.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((g) => (
            <Link
              key={g.title}
              href={g.href}
              className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#2563EB] transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-blue-50 text-[#2563EB]">
                  {g.category}
                </span>
                <h2 className="text-base font-bold text-[#111827] dark:text-white">{g.title}</h2>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {g.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                <span>Read guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
