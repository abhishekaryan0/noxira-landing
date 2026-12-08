"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  BarChart2,
  Radio,
  UserSquare2,
  Users,
  Zap,
} from "lucide-react";
import {
  WhatsAppIcon,
  InstagramIcon,
  MessengerIcon,
  TelegramIcon,
  WebsiteChatIcon,
} from "./ChannelIcons";

type ChannelKey = "whatsapp" | "instagram" | "messenger" | "telegram" | "website";

interface ChannelNode {
  key: ChannelKey;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
  cx: number;
  cy: number;
  stroke: string;
  iconBg: string;
  floatClass: string;
  dur: string;
  begin: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CHANNEL_NODES: ChannelNode[] = [
  {
    key: "whatsapp",
    label: "WhatsApp Business",
    shortLabel: "WhatsApp",
    x: 108,
    y: 112,
    cx: 195,
    cy: 150,
    stroke: "#25D366",
    iconBg: "bg-[#25D366]/15 text-[#25D366] border-[#25D366]/35",
    floatClass: "hub-float-a",
    dur: "3.8s",
    begin: "0s",
    icon: WhatsAppIcon,
  },
  {
    key: "instagram",
    label: "Instagram Direct",
    shortLabel: "Instagram",
    x: 492,
    y: 112,
    cx: 405,
    cy: 150,
    stroke: "#EC4899",
    iconBg: "bg-pink-500/15 text-pink-400 border-pink-400/35",
    floatClass: "hub-float-b",
    dur: "4.1s",
    begin: "0.7s",
    icon: InstagramIcon,
  },
  {
    key: "messenger",
    label: "Facebook Messenger",
    shortLabel: "Messenger",
    x: 530,
    y: 266,
    cx: 430,
    cy: 256,
    stroke: "#0084FF",
    iconBg: "bg-[#0084FF]/15 text-[#38BDF8] border-[#0084FF]/35",
    floatClass: "hub-float-c",
    dur: "3.9s",
    begin: "1.3s",
    icon: MessengerIcon,
  },
  {
    key: "telegram",
    label: "Telegram (Bot & Personal)",
    shortLabel: "Telegram",
    x: 468,
    y: 414,
    cx: 390,
    cy: 365,
    stroke: "#2AABEE",
    iconBg: "bg-[#2AABEE]/15 text-[#38BDF8] border-[#2AABEE]/35",
    floatClass: "hub-float-a",
    dur: "4.2s",
    begin: "1.9s",
    icon: TelegramIcon,
  },
  {
    key: "website",
    label: "Website Live Chat",
    shortLabel: "Live Chat",
    x: 124,
    y: 410,
    cx: 205,
    cy: 365,
    stroke: "#6366F1",
    iconBg: "bg-indigo-500/15 text-indigo-300 border-indigo-400/35",
    floatClass: "hub-float-b",
    dur: "4.0s",
    begin: "2.4s",
    icon: WebsiteChatIcon,
  },
];

const SUPPORTING_NODES = [
  { label: "Broadcasts", x: 222, y: 58, icon: Radio },
  { label: "Automation", x: 382, y: 58, icon: Zap },
  { label: "Teams", x: 66, y: 262, icon: Users },
  { label: "Contacts", x: 232, y: 462, icon: UserSquare2 },
  { label: "Analytics", x: 368, y: 462, icon: BarChart2 },
];

export function OmnichannelHubIllustration() {
  const [hovered, setHovered] = useState<ChannelKey | null>(null);

  return (
    <div
      className="relative w-full max-w-[600px] mx-auto select-none"
      aria-label="Noxira Omnichannel Communication Hub connecting WhatsApp, Instagram, Facebook Messenger, Telegram, and Website Live Chat"
    >
      {/* Ambient Navy/Blue/Teal Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.22),rgba(13,148,136,0.1)_48%,transparent_72%)] blur-xl"
      />

      <div className="relative w-full aspect-[600/520] overflow-hidden">
        {/* Vector Connection Paths & Orbital Rings */}
        <svg
          viewBox="0 0 600 520"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <filter id="hub-particle-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Concentric Orbital Rings */}
          <circle
            cx="300"
            cy="260"
            r="96"
            fill="none"
            stroke="rgba(148,163,184,0.14)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="300"
            cy="260"
            r="168"
            fill="none"
            stroke="rgba(148,163,184,0.1)"
            strokeWidth="1"
          />
          <circle
            cx="300"
            cy="260"
            r="230"
            fill="none"
            stroke="rgba(148,163,184,0.06)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />

          {/* Subtle Connectors for Supporting Capabilities */}
          {SUPPORTING_NODES.map((node) => (
            <line
              key={node.label}
              x1={node.x}
              y1={node.y}
              x2="300"
              y2="260"
              stroke="rgba(148,163,184,0.12)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}

          {/* Primary Channel Paths + Flowing Signal Particles */}
          {CHANNEL_NODES.map((ch) => {
            const pathD = `M ${ch.x} ${ch.y} Q ${ch.cx} ${ch.cy} 300 260`;
            const isHighlighted = hovered === ch.key;
            const isDimmed = hovered !== null && !isHighlighted;
            return (
              <g key={ch.key}>
                <path
                  id={`hub-path-${ch.key}`}
                  d={pathD}
                  fill="none"
                  stroke={isHighlighted ? ch.stroke : "rgba(148, 163, 184, 0.28)"}
                  strokeWidth={isHighlighted ? 2.4 : 1.35}
                  strokeOpacity={isDimmed ? 0.25 : isHighlighted ? 0.95 : 0.7}
                  className="transition-all duration-300"
                />
                <circle
                  r={isHighlighted ? 4 : 3}
                  fill={ch.stroke}
                  fillOpacity={isDimmed ? 0.2 : 0.9}
                  filter="url(#hub-particle-glow)"
                >
                  <animateMotion dur={ch.dur} begin={ch.begin} repeatCount="indefinite" path={pathD} />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* Central Noxira Communication Hub */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center"
        >
          <div className="hub-pulse-ring absolute -inset-3 rounded-3xl border border-[#2563EB]/35 bg-[#2563EB]/10" />
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#0D182E]/95 border border-white/15 shadow-2xl backdrop-blur-md flex flex-col items-center justify-center p-2.5 text-center">
            <Image
              src="/brand/noxira-logo-dark.png"
              alt="Noxira"
              width={92}
              height={22}
              className="h-5 sm:h-6 w-auto object-contain"
            />
            <span className="mt-1.5 text-[9px] sm:text-[10px] font-semibold tracking-wide uppercase text-teal-300">
              Unified Hub
            </span>
          </div>
        </div>

        {/* Supporting Capability Nodes */}
        {SUPPORTING_NODES.map((node) => {
          const Icon = node.icon;
          const leftPct = `${(node.x / 600) * 100}%`;
          const topPct = `${(node.y / 520) * 100}%`;
          return (
            <div
              key={node.label}
              style={{ left: leftPct, top: topPct }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#152544]/90 border border-white/10 text-[10px] font-medium text-slate-300 backdrop-blur-sm shadow-sm"
            >
              <Icon className="w-3 h-3 text-teal-400" />
              <span>{node.label}</span>
            </div>
          );
        })}

        {/* 5 Primary Channel Nodes */}
        {CHANNEL_NODES.map((ch) => {
          const Icon = ch.icon;
          const leftPct = `${(ch.x / 600) * 100}%`;
          const topPct = `${(ch.y / 520) * 100}%`;
          const isHighlighted = hovered === ch.key;
          const isDimmed = hovered !== null && !isHighlighted;

          return (
            <div
              key={ch.key}
              style={{ left: leftPct, top: topPct }}
              onMouseEnter={() => setHovered(ch.key)}
              onMouseLeave={() => setHovered(null)}
              className={`absolute z-20 ${ch.floatClass} transition-opacity duration-300 ${
                isDimmed ? "opacity-45" : "opacity-100"
              }`}
            >
              <div className="flex flex-col items-center gap-1.5 cursor-default">
                <div
                  className={`w-11 h-11 sm:w-13 sm:h-13 rounded-2xl border backdrop-blur-md flex items-center justify-center shadow-lg transition-transform duration-200 ${
                    ch.iconBg
                  } ${isHighlighted ? "scale-110 ring-2 ring-white/30" : ""}`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                {/* Always clean short label on mobile; full highlighted label on desktop hover */}
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap border transition-all duration-200 ${
                    isHighlighted
                      ? "bg-white text-[#101D35] border-white shadow-md"
                      : "bg-[#0D182E]/90 text-slate-200 border-white/15"
                  }`}
                >
                  {isHighlighted ? ch.label : ch.shortLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
