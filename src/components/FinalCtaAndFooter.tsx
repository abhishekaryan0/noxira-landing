import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionBackdrop } from "./SectionBackdrop";

export function FinalCtaAndFooter({ onOpenContact }: { onOpenContact: () => void }) {
  return (
    <>
      <section className="relative bg-[#101D35] text-white py-14 overflow-hidden border-b border-white/10">
        <SectionBackdrop variant="navy" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Bring Every Customer Conversation Together.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Explore a smarter way to manage customer conversations, collaborate with teams and
            organize business communication.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href="#product-explorer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>Explore Noxira</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={SITE_CONFIG.loginUrl}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              <span>Login</span>
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              <span>Contact Us</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B1527] text-slate-300 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <Image
                src="/brand/noxira-logo-dark.png"
                alt="Noxira – Powering Business Communication"
                width={156}
                height={34}
                className="h-8 w-auto object-contain"
              />
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                Powering Business Communication
              </div>
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                A centralized omnichannel customer messaging workspace built for businesses, support
                teams, and agencies.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                Platform
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/#unified-inbox" className="hover:text-white transition-colors">
                    Unified Inbox
                  </Link>
                </li>
                <li>
                  <Link href="/#channels" className="hover:text-white transition-colors">
                    Channels
                  </Link>
                </li>
                <li>
                  <Link href="/#team-collaboration" className="hover:text-white transition-colors">
                    Team Management
                  </Link>
                </li>
                <li>
                  <Link href="/#campaigns" className="hover:text-white transition-colors">
                    Broadcast
                  </Link>
                </li>
                <li>
                  <Link href="/#automation" className="hover:text-white transition-colors">
                    Automation
                  </Link>
                </li>
                <li>
                  <Link href="/#website-chat" className="hover:text-white transition-colors">
                    Website Chat
                  </Link>
                </li>
                <li>
                  <Link href="/#analytics" className="hover:text-white transition-colors">
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                Company
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-white transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <a href={SITE_CONFIG.loginUrl} className="hover:text-white transition-colors">
                    Login
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">
                Legal
              </div>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <span>© 2026 Noxira. All rights reserved.</span>
            <span>Powering Business Communication</span>
          </div>
        </div>
      </footer>
    </>
  );
}
