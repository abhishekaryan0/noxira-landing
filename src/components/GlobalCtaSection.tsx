"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SectionBackdrop } from "./SectionBackdrop";
import {
  WhatsAppIcon,
  InstagramIcon,
  MessengerIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "./ChannelIcons";

export interface GlobalCtaConfig {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string };
  visualVariant?: "default" | "compact";
}

const DEFAULT_CTA: Required<Omit<GlobalCtaConfig, "visualVariant">> = {
  eyebrow: "ONE CONNECTED COMMUNICATION PLATFORM",
  heading: "Bring Every Business Conversation Together.",
  description:
    "Connect your messaging channels, empower your team, and manage customer communication through one intelligent workspace.",
  primaryCta: { label: "Explore Noxira", href: "/product" },
  secondaryCta: { label: "Book a Demo" },
};

function getContextAwareCta(pathname: string): Required<Omit<GlobalCtaConfig, "visualVariant">> {
  if (pathname === "/cpaas-platform") {
    return {
      ...DEFAULT_CTA,
      heading: "Build Better Business Communication With Noxira.",
      description:
        "Unify messaging channels, team routing, and broadcast workflows in one workspace without maintaining custom telecom infrastructure.",
    };
  }
  if (pathname === "/omnichannel-communication") {
    return {
      ...DEFAULT_CTA,
      heading: "Connect Every Customer Communication Channel.",
      description:
        "Bring WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram, and Website Live Chat into one context-aware team inbox.",
    };
  }
  if (pathname === "/business-messaging") {
    return {
      ...DEFAULT_CTA,
      heading: "Turn Customer Conversations Into Connected Workflows.",
      description:
        "Give support, sales, and marketing teams one structured workspace for daily replies, segmented contacts, and broadcasts.",
    };
  }
  if (pathname === "/channels/whatsapp") {
    return {
      ...DEFAULT_CTA,
      heading: "Bring Your WhatsApp Business Conversations Together.",
      description:
        "Route WhatsApp Business inquiries to the right teams, reply faster with Saved Replies, and manage segmented broadcasts.",
    };
  }
  if (pathname === "/channels/instagram") {
    return {
      ...DEFAULT_CTA,
      heading: "Manage Every Instagram DM From One Shared Inbox.",
      description:
        "Handle brand Direct messages alongside WhatsApp, Messenger, and Website Live Chat without sharing account passwords.",
    };
  }
  if (pathname === "/channels/facebook-messenger") {
    return {
      ...DEFAULT_CTA,
      heading: "Route Every Facebook Page Conversation With Clarity.",
      description:
        "Connect multiple Facebook Pages to Noxira and let teams resolve Messenger threads with internal notes and clear ownership.",
    };
  }
  if (pathname === "/channels/telegram") {
    return {
      ...DEFAULT_CTA,
      heading: "Unify Telegram Bots and Personal Accounts in Noxira.",
      description:
        "Run BotFather bots and MTProto personal accounts side by side inside one structured Unified Inbox.",
    };
  }
  if (pathname === "/channels/website-chat" || pathname === "/product/live-chat") {
    return {
      ...DEFAULT_CTA,
      heading: "Turn Website Visitors Into Live Inbox Conversations.",
      description:
        "Embed a branded chat widget on your website and answer visitor inquiries right next to your social messaging channels.",
    };
  }
  if (pathname === "/product/broadcasts") {
    return {
      ...DEFAULT_CTA,
      heading: "Make Every Business Campaign More Connected.",
      description:
        "Build opted-in contact segments, schedule compliant broadcasts, and manage customer replies inside one Unified Inbox.",
    };
  }
  if (pathname === "/product/unified-inbox" || pathname === "/product/team-management") {
    return {
      ...DEFAULT_CTA,
      heading: "Give Your Team One Place to Manage Conversations.",
      description:
        "Assign threads with Manual, Round Robin, or Balanced routing and collaborate privately with Internal Notes.",
    };
  }
  if (pathname === "/product/automation") {
    return {
      ...DEFAULT_CTA,
      heading: "Make Customer Communication Work Smarter.",
      description:
        "Combine deterministic channel-to-team routing, Saved Replies, and Website Live Chat greetings in one connected workspace.",
    };
  }
  if (pathname === "/pricing") {
    return {
      ...DEFAULT_CTA,
      heading: "Choose a Plan Built for Connected Business Communication.",
      description:
        "Start with transparent workspace seats, channel slots, and a prepaid Communication Wallet designed to scale with your team.",
    };
  }
  if (pathname.startsWith("/solutions")) {
    return {
      ...DEFAULT_CTA,
      heading: "Bring Every Team and Customer Channel Together.",
      description:
        "Equip support, sales, and marketing teams with one shared workspace for WhatsApp, social DMs, Telegram, and Website Live Chat.",
    };
  }
  if (pathname.startsWith("/resources")) {
    return {
      ...DEFAULT_CTA,
      heading: "Put Omnichannel Business Communication Into Practice.",
      description:
        "Explore Noxira's interactive workspace or schedule a walkthrough with our team to configure your channels.",
    };
  }
  return DEFAULT_CTA;
}

const HUB_CHANNELS = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    Icon: WhatsAppIcon,
    iconColor: "text-[#25D366]",
    left: "16%",
    top: "22%",
    path: "M 58 55 Q 115 80 180 125",
    floatClass: "hub-float-a",
    particleBegin: "0s",
  },
  {
    id: "instagram",
    label: "Instagram",
    Icon: InstagramIcon,
    iconColor: "text-pink-400",
    left: "84%",
    top: "22%",
    path: "M 302 55 Q 245 80 180 125",
    floatClass: "hub-float-b",
    particleBegin: "0.9s",
  },
  {
    id: "messenger",
    label: "Messenger",
    Icon: MessengerIcon,
    iconColor: "text-sky-400",
    left: "14%",
    top: "76%",
    path: "M 50 190 Q 115 162 180 125",
    floatClass: "hub-float-c",
    particleBegin: "1.8s",
  },
  {
    id: "telegram",
    label: "Telegram",
    Icon: TelegramIcon,
    iconColor: "text-cyan-300",
    left: "86%",
    top: "76%",
    path: "M 310 190 Q 245 162 180 125",
    floatClass: "hub-float-a",
    particleBegin: "2.6s",
  },
  {
    id: "webchat",
    label: "Live Chat",
    Icon: WebsiteChatIcon,
    iconColor: "text-blue-400",
    left: "50%",
    top: "14%",
    path: "M 180 35 L 180 125",
    floatClass: "hub-float-b",
    particleBegin: "1.4s",
  },
];

function CtaCommunicationHub({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full max-w-[390px] mx-auto select-none ${
        compact ? "h-[225px] sm:h-[245px]" : "h-[240px] sm:h-[265px]"
      }`}
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-52 rounded-full bg-[#2563EB]/20 blur-2xl"
      />

      {/* SVG Connections + Animated Data Particles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 250"
        className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
      >
        <defs>
          <linearGradient id="ctaLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Subtle orbital ring */}
        <circle
          cx="180"
          cy="125"
          r="86"
          fill="none"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {HUB_CHANNELS.map((ch) => (
          <g key={ch.id}>
            <path
              d={ch.path}
              fill="none"
              stroke="url(#ctaLineGrad)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle r="2.6" fill="#2DD4BF" opacity="0.9">
              <animateMotion
                dur="3.6s"
                begin={ch.particleBegin}
                repeatCount="indefinite"
                path={ch.path}
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* Central Noxira Hub */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
        <div
          aria-hidden="true"
          className="hub-pulse-ring absolute -inset-2.5 rounded-2xl border border-[#2563EB]/45 bg-[#2563EB]/15"
        />
        <div className="relative w-[88px] h-[88px] rounded-xl bg-[#0B162C]/95 border border-blue-400/45 shadow-2xl backdrop-blur-md flex flex-col items-center justify-center p-2.5">
          <Image
            src="/brand/noxira-icon-512.png"
            alt="Noxira Communication Hub"
            width={40}
            height={40}
            className="w-9 h-9 object-contain"
          />
          <span className="mt-1 text-[9px] font-bold tracking-wider uppercase text-teal-300 leading-none">
            Noxira Hub
          </span>
        </div>
      </div>

      {/* Connected Channel Nodes */}
      {HUB_CHANNELS.map((ch) => {
        const Icon = ch.Icon;
        return (
          <div
            key={ch.id}
            style={{
              left: ch.left,
              top: ch.top,
            }}
            className={`${ch.floatClass} -translate-x-1/2 -translate-y-1/2 absolute z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0F1F3D]/95 border border-white/15 hover:border-blue-400/50 shadow-lg backdrop-blur-sm transition-colors`}
          >
            <Icon className={`w-3.5 h-3.5 shrink-0 ${ch.iconColor}`} />
            <span className="text-[11px] font-medium text-slate-100 whitespace-nowrap">
              {ch.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function GlobalCtaSection({
  onOpenContact,
  cta,
}: {
  onOpenContact: () => void;
  cta?: GlobalCtaConfig;
}) {
  const pathname = usePathname() || "/";
  const resolved = getContextAwareCta(pathname);

  const eyebrow = cta?.eyebrow ?? resolved.eyebrow;
  const heading = cta?.heading ?? resolved.heading;
  const description = cta?.description ?? resolved.description;
  const primaryCta = cta?.primaryCta ?? resolved.primaryCta;
  const secondaryCta = cta?.secondaryCta ?? resolved.secondaryCta;

  return (
    <section
      aria-labelledby="global-cta-heading"
      className="relative bg-[#101D35] text-white py-10 lg:py-12 overflow-hidden border-b border-white/10"
    >
      <SectionBackdrop variant="navy" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Message & Two Primary CTAs */}
        <div className="lg:col-span-6 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold tracking-wider uppercase text-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
            <span>{eyebrow}</span>
          </div>

          <h2
            id="global-cta-heading"
            className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight leading-[1.15] text-white"
          >
            {heading}
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
            {description}
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>{primaryCta.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              <span>{secondaryCta.label}</span>
            </button>
          </div>
        </div>

        {/* Right: Noxira Communication Hub Illustration */}
        <div className="lg:col-span-6">
          <CtaCommunicationHub compact={cta?.visualVariant === "compact"} />
        </div>
      </div>
    </section>
  );
}
