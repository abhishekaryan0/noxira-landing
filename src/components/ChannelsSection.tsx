import React from "react";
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
    description:
      "Connect business phone numbers to handle customer inquiries, order updates, and team-routed support.",
    icon: WhatsAppIcon,
    iconWrap: "bg-[#E8F8EE] text-[#128C7E]",
  },
  {
    name: "Facebook Messenger",
    description:
      "Manage messages from multiple Facebook Pages in one inbox with clear team access and assignment.",
    icon: MessengerIcon,
    iconWrap: "bg-blue-50 text-[#0084FF]",
  },
  {
    name: "Instagram",
    description:
      "Respond to Instagram Direct messages across brand and regional accounts without switching apps.",
    icon: InstagramIcon,
    iconWrap: "bg-pink-50 text-pink-600",
  },
  {
    name: "Telegram Bot",
    badge: "New",
    description:
      "Connect multiple BotFather bots with dedicated webhooks, team routing, and automated support flows.",
    icon: TelegramIcon,
    iconWrap: "bg-sky-50 text-[#0088cc]",
  },
  {
    name: "Telegram Personal Account",
    badge: "New",
    description:
      "Sign in securely with your personal Telegram phone number (MTProto) to sync 1:1 chats directly into your inbox.",
    icon: TelegramIcon,
    iconWrap: "bg-sky-50 text-[#2AABEE]",
  },
  {
    name: "Website Live Chat",
    description:
      "Embed a customizable chat widget on your website and route visitor conversations straight to your teams.",
    icon: WebsiteChatIcon,
    iconWrap: "bg-indigo-50 text-indigo-600",
  },
];

export function ChannelsSection() {
  return (
    <section id="channels" className="bg-white dark:bg-slate-900 py-12 border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            Supported Channels
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            All Your Customer Channels. One Place to Manage.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-400">
            Connect your business communication channels and manage conversations from one
            centralized workspace.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon;
            return (
              <div
                key={channel.name}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 hover:border-blue-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div
                      className={`w-11 h-11 rounded-lg flex items-center justify-center ${channel.iconWrap}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {"badge" in channel && channel.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                        {channel.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-[#111827]">{channel.name}</h3>
                  <p className="mt-2 text-sm text-[#64748B] leading-relaxed">
                    {channel.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-[#64748B]">
          Channel names and icons represent supported third-party messaging integrations. Noxira is
          an independent platform and is not affiliated with Meta, WhatsApp, or Telegram.
        </p>
      </div>
    </section>
  );
}
