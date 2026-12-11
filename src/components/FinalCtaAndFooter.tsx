import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GlobalCtaSection, type GlobalCtaConfig } from "./GlobalCtaSection";

export function FinalCtaAndFooter({
  onOpenContact,
  cta,
}: {
  onOpenContact: () => void;
  cta?: GlobalCtaConfig;
}) {
  return (
    <>
      <GlobalCtaSection onOpenContact={onOpenContact} cta={cta} />

      <footer className="bg-[#0B1527] text-slate-300 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="col-span-2 sm:col-span-3 lg:col-span-4 space-y-3">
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

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">Product</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/cpaas-platform" className="hover:text-white">CPaaS Platform</Link></li>
                <li><Link href="/omnichannel-communication" className="hover:text-white">Omnichannel</Link></li>
                <li><Link href="/business-messaging" className="hover:text-white">Business Messaging</Link></li>
                <li><Link href="/product/unified-inbox" className="hover:text-white">Unified Inbox</Link></li>
                <li><Link href="/product/social-messaging" className="hover:text-white">Social Messaging</Link></li>
                <li><Link href="/product/team-management" className="hover:text-white">Team Management</Link></li>
                <li><Link href="/product/contacts" className="hover:text-white">Contacts &amp; CRM</Link></li>
                <li><Link href="/product/broadcasts" className="hover:text-white">Broadcasts</Link></li>
                <li><Link href="/product/automation" className="hover:text-white">Automation</Link></li>
                <li><Link href="/product/live-chat" className="hover:text-white">Live Chat</Link></li>
                <li><Link href="/product/analytics" className="hover:text-white">Analytics</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">Channels</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/channels/whatsapp" className="hover:text-white">WhatsApp</Link></li>
                <li><Link href="/channels/instagram" className="hover:text-white">Instagram</Link></li>
                <li><Link href="/channels/facebook-messenger" className="hover:text-white">Facebook Messenger</Link></li>
                <li><Link href="/channels/telegram" className="hover:text-white">Telegram</Link></li>
                <li><Link href="/channels/website-chat" className="hover:text-white">Website Live Chat</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">Solutions</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/solutions/small-business" className="hover:text-white">Small Businesses</Link></li>
                <li><Link href="/solutions/agencies" className="hover:text-white">Agencies</Link></li>
                <li><Link href="/solutions/ecommerce" className="hover:text-white">Ecommerce</Link></li>
                <li><Link href="/solutions/customer-support" className="hover:text-white">Customer Support</Link></li>
                <li><Link href="/solutions/marketing-teams" className="hover:text-white">Marketing Teams</Link></li>
                <li><Link href="/solutions/sales-teams" className="hover:text-white">Sales Teams</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white">Company &amp; Legal</div>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-white">About</Link></li>
                <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                <li><Link href="/resources" className="hover:text-white">Resources</Link></li>
                <li><Link href="/resources/blog" className="hover:text-white">Blog</Link></li>
                <li><Link href="/resources/guides" className="hover:text-white">Guides</Link></li>
                <li><Link href="/resources/glossary" className="hover:text-white">Glossary</Link></li>
                <li><Link href="/resources/help-center" className="hover:text-white">Help Center</Link></li>
                <li><Link href="/compare" className="hover:text-white">Comparisons</Link></li>
                <li><Link href="/questions" className="hover:text-white">Questions &amp; Answers</Link></li>
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>&copy; {new Date().getFullYear()} Noxira. All rights reserved.</div>
            <div>Independent omnichannel business communication platform.</div>
          </div>
        </div>
      </footer>
    </>
  );
}
