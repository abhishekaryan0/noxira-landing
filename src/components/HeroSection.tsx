"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionBackdrop } from "./SectionBackdrop";
import { OmnichannelHubIllustration } from "./OmnichannelHubIllustration";
import { SITE_CONFIG } from "@/lib/constants";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative bg-[#101D35] text-white pt-24 pb-12 lg:pt-28 lg:pb-16 overflow-hidden"
    >
      <SectionBackdrop variant="navy" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Preserved Hero Copy */}
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold tracking-wider uppercase text-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
            Omnichannel Customer Communication
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight leading-[1.13] text-white">
            Every Customer Conversation.{" "}
            <span className="text-blue-400">One Connected Workspace.</span>
          </h1>

          <p className="text-base text-slate-300 leading-relaxed">
            Connect your messaging channels, bring every conversation together, and empower your
            team to engage customers from one intelligent workspace.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="/product"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>Explore the Platform</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#channels"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              <span>View Features</span>
            </a>
            <a
              href={SITE_CONFIG.loginUrl}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-slate-200 hover:text-white text-sm font-medium transition-colors"
            >
              <span>Login</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
            {[
              "WhatsApp & Social Channels",
              "Website Live Chat",
              "Team Routing & Campaigns",
            ].map((label) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D9488]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Omnichannel Communication Hub Illustration */}
        <div className="lg:col-span-7">
          <OmnichannelHubIllustration />
        </div>
      </div>
    </section>
  );
}
