import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, FileText, HelpCircle, Library } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Resources — Blog, Guides, Glossary & Help Center",
  description:
    "Explore Noxira's CPaaS and omnichannel communication blog, step-by-step channel implementation guides, terminology glossary, and Help Center.",
  path: "/resources",
  keywords: [
    "Noxira resources",
    "CPaaS guides",
    "omnichannel communication blog",
    "business messaging glossary",
  ],
});

const RESOURCE_SECTIONS = [
  {
    title: "Editorial Blog",
    description:
      "In-depth articles covering CPaaS, omnichannel messaging, WhatsApp Business broadcasts, shared team inboxes, and communication automation.",
    href: "/resources/blog",
    cta: "Read Articles",
    icon: FileText,
  },
  {
    title: "Implementation Guides",
    description:
      "Step-by-step setup walkthroughs for connecting WhatsApp Business, Telegram Bots, Personal Telegram (MTProto), Website Live Chat, and team routing.",
    href: "/resources/guides",
    cta: "View Guides",
    icon: BookOpen,
  },
  {
    title: "Communication Glossary",
    description:
      "Clear definitions of CPaaS, omnichannel communication, Round Robin routing, MTProto vs. Bot API, Communication Wallet, and opt-in consent.",
    href: "/resources/glossary",
    cta: "Browse Glossary",
    icon: Library,
  },
  {
    title: "Help Center & FAQ",
    description:
      "Direct answers on workspaces, supported channels, role-based access, and subscription billing.",
    href: "/resources/help-center",
    cta: "Open Help Center",
    icon: HelpCircle,
  },
  {
    title: "Platform Comparisons",
    description:
      "Transparent, criteria-based comparisons covering omnichannel messaging, shared inboxes, and channel coverage.",
    href: "/compare",
    cta: "View Comparisons",
    icon: BookOpen,
  },
  {
    title: "Questions & Answers",
    description:
      "Direct answers to common search questions about unified inboxes, WhatsApp accounts, and team workflows.",
    href: "/questions",
    cta: "Browse Q&A",
    icon: HelpCircle,
  },
];

export default function ResourcesHubPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
        ])}
      />
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Noxira Resources
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            Guides, Insights, and Documentation for Modern Business Communication
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Learn how to unify customer conversations, set up supported channels, and structure
            your team inbox workflows in Noxira.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESOURCE_SECTIONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3 hover:border-[#2563EB] transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-bold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] pt-1">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
