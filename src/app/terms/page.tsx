import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description: "Terms of Service for Noxira — omnichannel business communication platform.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827]">
      <header className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" aria-label="Back to Noxira Home">
            <Image
              src="/brand/noxira-logo-light.png"
              alt="Noxira"
              width={140}
              height={30}
              className="h-7 w-auto object-contain"
            />
          </Link>
          <Link href="/" className="text-sm font-semibold text-[#2563EB] hover:underline">
            Back to Home
          </Link>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
        <p className="text-sm text-[#64748B]">Last updated: 2026</p>
        <div className="rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-8 space-y-4 text-sm text-[#64748B] leading-relaxed">
          <p>
            Use of the Noxira platform is governed by the agreement between Noxira and your
            organization. Connected third-party messaging channels (including WhatsApp Business,
            Facebook Messenger, Instagram, and Telegram) remain subject to their respective provider
            policies and terms.
          </p>
          <p>
            Organizations are responsible for managing team access, agent permissions, and lawful
            customer communication within their workspace.
          </p>
        </div>
      </main>
    </div>
  );
}
