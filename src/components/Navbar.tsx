"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight, Sun, Moon } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import type { ExplorerTabId } from "@/components/product-explorer/ProductExplorer";

const PLATFORM_LINKS: Array<{ label: string; tab: ExplorerTabId }> = [
  { label: "Unified Inbox", tab: "inbox" },
  { label: "Social Channels", tab: "channels" },
  { label: "Team Management", tab: "team" },
  { label: "Contacts & CRM", tab: "contacts" },
  { label: "Broadcasts & Campaigns", tab: "broadcast" },
  { label: "Workflows & Automation", tab: "automation" },
  { label: "Website Live Chat", tab: "website-chat" },
  { label: "Reports & Analytics", tab: "analytics" },
  { label: "Subscription & Usage", tab: "subscription" },
];

export function Navbar({
  onOpenContact,
  onSelectExplorerTab,
}: {
  onOpenContact: () => void;
  onSelectExplorerTab: (tab: ExplorerTabId) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("noxira_landing_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("noxira_landing_theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePlatformJump = (tab: ExplorerTabId) => {
    onSelectExplorerTab(tab);
    setPlatformOpen(false);
    setMobileOpen(false);
    const el = document.getElementById("product-explorer");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/#product-explorer";
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800 shadow-sm"
          : "bg-[#101D35]/90 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/#top" className="flex items-center shrink-0" aria-label="Noxira Home">
          <Image
            src={scrolled && !isDark ? "/brand/noxira-logo-light.png" : "/brand/noxira-logo-dark.png"}
            alt="Noxira – Powering Business Communication"
            width={156}
            height={34}
            priority
            className="h-8 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          <div
            className="relative"
            onMouseEnter={() => setPlatformOpen(true)}
            onMouseLeave={() => setPlatformOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPlatformOpen((v) => !v)}
              aria-expanded={platformOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-[#111827] dark:text-slate-100 hover:text-[#2563EB]"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              <span>Product</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {platformOpen && (
              <div className="absolute left-0 top-full pt-2 w-60">
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-lg py-2">
                  {PLATFORM_LINKS.map((item) => (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={() => handlePlatformJump(item.tab)}
                      className="w-full text-left block px-4 py-2 text-sm text-[#111827] dark:text-slate-200 hover:bg-[#F8FAFC] dark:hover:bg-slate-800 hover:text-[#2563EB] transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {[
            { label: "Features", href: "/#unified-inbox" },
            { label: "Channels", href: "/#channels" },
            { label: "Solutions", href: "/#use-cases" },
            ...(SITE_CONFIG.publicPricingEnabled
              ? [{ label: "Pricing", href: SITE_CONFIG.pricingUrl }]
              : []),
            { label: "About", href: "/about" },
          ].map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? "text-[#111827] dark:text-slate-100 hover:text-[#2563EB]"
                  : "text-slate-200 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark mode"
            className={`p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-[#64748B] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                : "text-slate-300 hover:bg-white/10"
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <a
            href={SITE_CONFIG.loginUrl}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
              scrolled
                ? "text-[#111827] dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
                : "text-white hover:bg-white/10"
            }`}
          >
            Login
          </a>
          <a
            href="#product-explorer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white transition-colors"
          >
            <span>Explore Product</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className={`lg:hidden p-2 rounded-lg transition-colors ${
            scrolled ? "text-[#111827] hover:bg-slate-100" : "text-white hover:bg-white/10"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-[#E2E8F0] dark:border-slate-800 px-4 py-4 space-y-2 shadow-lg">
          <a
            href="#product-explorer"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-[#111827] dark:text-slate-100"
          >
            Product Explorer
          </a>
          <a
            href="#unified-inbox"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-[#111827] dark:text-slate-100"
          >
            Features
          </a>
          <a
            href="#channels"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-[#111827] dark:text-slate-100"
          >
            Channels
          </a>
          <a
            href="#use-cases"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-[#111827] dark:text-slate-100"
          >
            Solutions
          </a>
          {SITE_CONFIG.publicPricingEnabled && (
            <Link
              href={SITE_CONFIG.pricingUrl}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-semibold text-[#111827] dark:text-slate-100"
            >
              Pricing
            </Link>
          )}
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-semibold text-[#111827] dark:text-slate-100"
          >
            About
          </Link>
          <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-col gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#111827] dark:text-slate-100"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
            </button>
            <a
              href={SITE_CONFIG.loginUrl}
              className="w-full text-center px-4 py-2.5 text-sm font-semibold rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#111827] dark:text-slate-100"
            >
              Login
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="w-full px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#2563EB] text-white"
            >
              Contact Sales
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
