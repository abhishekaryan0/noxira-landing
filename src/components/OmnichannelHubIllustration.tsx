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
    x: 112,
    y: 112,
    cx: 196,
    cy: 152,
    stroke: "#25D366",
    iconBg: "bg-[#25D366]/20 text-[#25D366] border-[#25D366]/45",
    floatClass: "hub-float-a",
    dur: "3.8s",
    begin: "0s",
    icon: WhatsAppIcon,
  },
  {
    key: "instagram",
    label: "Instagram Direct",
    shortLabel: "Instagram",
    x: 488,
    y: 112,
    cx: 404,
    cy: 152,
    stroke: "#EC4899",
    iconBg: "bg-pink-500/20 text-pink-400 border-pink-400/45",
    floatClass: "hub-float-b",
    dur: "4.1s",
    begin: "0.7s",
    icon: InstagramIcon,
  },
  {
    key: "messenger",
    label: "Facebook Messenger",
    shortLabel: "Messenger",
    x: 524,
    y: 264,
    cx: 428,
    cy: 256,
    stroke: "#0084FF",
    iconBg: "bg-[#0084FF]/20 text-[#38BDF8] border-[#0084FF]/45",
    floatClass: "hub-float-c",
    dur: "3.9s",
    begin: "1.3s",
    icon: MessengerIcon,
  },
  {
    key: "telegram",
    label: "Telegram (Bot & Personal)",
    shortLabel: "Telegram",
    x: 466,
    y: 412,
    cx: 392,
    cy: 364,
    stroke: "#2AABEE",
    iconBg: "bg-[#2AABEE]/20 text-[#38BDF8] border-[#2AABEE]/45",
    floatClass: "hub-float-a",
    dur: "4.2s",
    begin: "1.9s",
    icon: TelegramIcon,
  },
  {
    key: "website",
    label: "Website Live Chat",
    shortLabel: "Live Chat",
    x: 126,
    y: 408,
    cx: 204,
    cy: 364,
    stroke: "#6366F1",
    iconBg: "bg-indigo-500/20 text-indigo-300 border-indigo-400/45",
    floatClass: "hub-float-b",
    dur: "4.0s",
    begin: "2.4s",
    icon: WebsiteChatIcon,
  },
];

const SUPPORTING_NODES = [
  { label: "Broadcasts", x: 222, y: 54, icon: Radio },
  { label: "Automation", x: 382, y: 54, icon: Zap },
  { label: "Teams", x: 74, y: 262, icon: Users },
  { label: "Contacts", x: 230, y: 464, icon: UserSquare2 },
  { label: "Analytics", x: 370, y: 464, icon: BarChart2 },
];

export function OmnichannelHubIllustration() {
  const [hovered, setHovered] = useState<ChannelKey | null>(null);

  return (
    <div
      className="relative w-full max-w-[660px] mx-auto select-none"
      aria-label="Noxira Communication Hub connecting WhatsApp, Instagram, Facebook Messenger, Telegram, and Website Live Chat"
    >
      {/* Subtle Blue / Teal Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.28),rgba(13,148,136,0.14)_50%,transparent_74%)] blur-xl"
      />

      {/* In-flow SVG sets intrinsic 600x520 aspect dimensions so container never collapses */}
      <div className="relative w-full min-h-[300px] sm:min-h-[420px]">
        <svg
          viewBox="0 0 600 520"
          width={600}
          height={520}
          className="w-full h-auto block"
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
            r="98"
            fill="none"
            stroke="rgba(148,163,184,0.2)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="300"
            cy="260"
            r="170"
            fill="none"
            stroke="rgba(148,163,184,0.14)"
            strokeWidth="1"
          />
          <circle
            cx="300"
            cy="260"
            r="230"
            fill="none"
            stroke="rgba(148,163,184,0.08)"
            strokeWidth="1"
            strokeDasharray="2 8"
          />

          {/* Connectors for Supporting Capabilities */}
          {SUPPORTING_NODES.map((node) => (
            <line
              key={node.label}
              x1={node.x}
              y1={node.y}
              x2="300"
              y2="260"
              stroke="rgba(148,163,184,0.18)"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          ))}

          {/* Primary Channel Connection Paths + Flowing Signal Particles */}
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
                  stroke={isHighlighted ? ch.stroke : "rgba(148, 163, 184, 0.44)"}
                  strokeWidth={isHighlighted ? 2.8 : 1.65}
                  strokeOpacity={isDimmed ? 0.25 : isHighlighted ? 1 : 0.9}
                  className="transition-all duration-300"
                />
                <circle
                  cx={ch.x}
                  cy={ch.y}
                  r={isHighlighted ? 4.4 : 3.4}
                  fill={ch.stroke}
                  fillOpacity={isDimmed ? 0.2 : 0.95}
                  filter="url(#hub-particle-glow)"
                >
                  <animateMotion dur={ch.dur} begin={ch.begin} repeatCount="indefinite" path={pathD} />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* Central Noxira Communication Hub */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center">
          <div className="hub-pulse-ring absolute -inset-3.5 rounded-3xl border border-[#2563EB]/50 bg-[#2563EB]/15" />
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl bg-[#0B162C]/95 border border-blue-400/45 shadow-2xl backdrop-blur-md flex flex-col items-center justify-center p-3.5 text-center">
            <Image
              src="/brand/noxira-icon-512.png"
              alt="Noxira"
              width={64}
              height={64}
              priority
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
            />
            <span className="mt-2 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-teal-300 leading-tight">
              Noxira Communication Hub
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
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#152544]/95 border border-white/15 text-[10px] font-medium text-slate-200 backdrop-blur-sm shadow-sm"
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
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border backdrop-blur-md flex items-center justify-center shadow-lg transition-transform duration-200 ${
                    ch.iconBg
                  } ${isHighlighted ? "scale-110 ring-2 ring-white/35" : ""}`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold whitespace-nowrap border transition-all duration-200 ${
                    isHighlighted
                      ? "bg-white text-[#101D35] border-white shadow-md"
                      : "bg-[#0B162C]/95 text-slate-100 border-white/20"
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
