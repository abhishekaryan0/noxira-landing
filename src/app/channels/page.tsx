import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { CHANNEL_MENU_ITEMS } from "@/lib/navigation";
import { JsonLd } from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Supported Messaging Channels — WhatsApp, Instagram, Messenger, Telegram & Live Chat",
  description:
    "Connect WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram (Bot & Personal Account), and Website Live Chat into one Unified Inbox.",
  path: "/channels",
  keywords: [
    "omnichannel messaging channels",
    "WhatsApp Business integration",
    "Telegram Bot and MTProto",
    "Instagram Direct and Messenger inbox",
  ],
});

export default function ChannelsOverviewPage() {
  return (
    <SiteLayout>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Channels", path: "/channels" },
        ])}
      />
      <section className="bg-white dark:bg-slate-900 pt-14 pb-12 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Channel Ecosystem
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111827] dark:text-white">
            All Your Customer Channels. One Connected Workspace.
          </h1>
          <p className="text-base text-[#64748B] dark:text-slate-400 leading-relaxed">
            Explore how each supported messaging integration connects to Noxira, routes into teams,
            and synchronizes inside the Unified Inbox.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] dark:bg-slate-950 py-14 border-b border-[#E2E8F0] dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHANNEL_MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#2563EB] transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-[#2563EB] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-[#2563EB]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-bold text-[#111827] dark:text-white">{item.title}</h2>
                  <p className="text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                  <span>View integration details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
