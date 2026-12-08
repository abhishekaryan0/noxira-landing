import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  WhatsAppIcon,
  MessengerIcon,
  InstagramIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "./ChannelIcons";

const CHANNELS = [
  {
    name: "WhatsApp Business",
    href: "/channels/whatsapp",
    description:
      "Connect business phone numbers to handle customer inquiries, order updates, and team-routed support.",
    icon: WhatsAppIcon,
    iconWrap: "bg-[#E8F8EE] text-[#128C7E]",
  },
  {
    name: "Instagram",
    href: "/channels/instagram",
    description:
      "Respond to Instagram Direct messages across brand and regional accounts without switching apps.",
    icon: InstagramIcon,
    iconWrap: "bg-pink-50 text-pink-600",
  },
  {
    name: "Facebook Messenger",
    href: "/channels/facebook-messenger",
    description:
      "Manage messages from multiple Facebook Pages in one inbox with clear team access and assignment.",
    icon: MessengerIcon,
    iconWrap: "bg-blue-50 text-[#0084FF]",
  },
  {
    name: "Telegram Bot",
    href: "/channels/telegram",
    badge: "Bot API",
    description:
      "Connect multiple BotFather bots with dedicated webhooks, team routing, and automated support flows.",
    icon: TelegramIcon,
    iconWrap: "bg-sky-50 text-[#0088cc]",
  },
  {
    name: "Telegram Personal Account",
    href: "/channels/telegram",
    badge: "MTProto",
    description:
      "Sign in securely with your personal Telegram phone number (MTProto) to sync 1:1 chats directly into your inbox.",
    icon: TelegramIcon,
    iconWrap: "bg-sky-50 text-[#2AABEE]",
  },
  {
    name: "Website Live Chat",
    href: "/channels/website-chat",
    description:
      "Embed a customizable chat widget on your website and route visitor conversations straight to your teams.",
    icon: WebsiteChatIcon,
    iconWrap: "bg-indigo-50 text-indigo-600",
  },
];

export function ChannelsSection() {
  return (
    <section
      id="channels"
      className="bg-white dark:bg-slate-900 py-14 border-b border-[#E2E8F0] dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Supported Communication Channels
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            All Your Business Communication Channels. One Platform.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Bring your customer conversations together across the messaging channels your business
            already uses.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <Link
                key={channel.name}
                href={channel.href}
                className="group rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-5 hover:border-[#2563EB] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3.5">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${channel.iconWrap}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {"badge" in channel && channel.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] border border-blue-200 dark:border-blue-800">
                        {channel.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-[#111827] dark:text-white group-hover:text-[#2563EB] transition-colors">
                    {channel.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                    {channel.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                  <span>Explore {channel.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-[#64748B] dark:text-slate-400">
          Channel names and icons represent supported third-party messaging integrations. Noxira is
          an independent platform and is not affiliated with Meta, WhatsApp, or Telegram.
        </p>
      </div>
    </section>
  );
}
