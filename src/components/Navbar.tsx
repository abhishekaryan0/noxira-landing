"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight, Sun, Moon } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import {
  CHANNEL_MENU_ITEMS,
  PRODUCT_MENU_GROUPS,
  RESOURCES_MENU_ITEMS,
  SOLUTIONS_MENU_ITEMS,
} from "@/lib/navigation";
import type { ExplorerTabId } from "@/components/product-explorer/ProductExplorer";

type MenuKey = "product" | "channels" | "solutions" | "resources" | null;

export function Navbar({
  onOpenContact,
  onSelectExplorerTab,
  darkHeaderAtTop = false,
}: {
  onOpenContact: () => void;
  onSelectExplorerTab?: (tab: ExplorerTabId) => void;
  darkHeaderAtTop?: boolean;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [isDark, setIsDark] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("noxira_landing_theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("noxira_landing_theme", next ? "dark" : "light");
  };

  const handleMouseEnter = (key: MenuKey) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenMenu(key);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => setOpenMenu(null), 130);
  };

  const isLightBar = !darkHeaderAtTop || scrolled;
  const textColor = isLightBar
    ? "text-[#111827] dark:text-slate-100 hover:text-[#2563EB]"
    : "text-slate-200 hover:text-white";

  // Keep onSelectExplorerTab compatible if passed from homepage
  void onSelectExplorerTab;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        isLightBar
          ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-[#E2E8F0] dark:border-slate-800 shadow-sm"
          : "bg-[#101D35]/90 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center shrink-0" aria-label="Noxira Home">
          <Image
            src={isLightBar && !isDark ? "/brand/noxira-logo-light.png" : "/brand/noxira-logo-dark.png"}
            alt="Noxira – Powering Business Communication"
            width={156}
            height={34}
            priority
            className="h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Mega-Menu Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          {/* Product Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("product")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "product" ? null : "product")}
              aria-expanded={openMenu === "product"}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 ${textColor}`}
            >
              <span>Product</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openMenu === "product" && (
              <div className="absolute left-0 top-full pt-2 w-[680px]">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-xl p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    {PRODUCT_MENU_GROUPS.map((group) => (
                      <div key={group.heading} className="space-y-2">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] px-2">
                          {group.heading}
                        </div>
                        <div className="space-y-1">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70 transition-colors"
                              >
                                <Icon className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                                <div>
                                  <div className="text-xs font-semibold text-[#111827] dark:text-white">
                                    {item.title}
                                  </div>
                                  <div className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug mt-0.5">
                                    {item.description}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-[#64748B]">
                      Try the live interactive platform preview before signing in.
                    </span>
                    <Link
                      href="/product"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Open Interactive Product Explorer</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Channels Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("channels")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "channels" ? null : "channels")}
              aria-expanded={openMenu === "channels"}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 ${textColor}`}
            >
              <span>Channels</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openMenu === "channels" && (
              <div className="absolute left-0 top-full pt-2 w-[380px]">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-xl p-3 space-y-1">
                  {CHANNEL_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#111827] dark:text-white">
                              {item.title}
                            </span>
                            {item.badge && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-blue-50 text-[#2563EB]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug mt-0.5">
                            {item.description}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="pt-2 mt-1 border-t border-[#E2E8F0] dark:border-slate-800 px-2.5 py-1">
                    <Link
                      href="/channels"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>View all supported channels</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Solutions Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("solutions")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "solutions" ? null : "solutions")}
              aria-expanded={openMenu === "solutions"}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 ${textColor}`}
            >
              <span>Solutions</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openMenu === "solutions" && (
              <div className="absolute left-0 top-full pt-2 w-[360px]">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-xl p-3 space-y-1">
                  {SOLUTIONS_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-[#111827] dark:text-white">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug mt-0.5">
                            {item.description}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Resources Menu */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("resources")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "resources" ? null : "resources")}
              aria-expanded={openMenu === "resources"}
              className={`inline-flex items-center gap-1 text-sm font-medium transition-colors py-2 ${textColor}`}
            >
              <span>Resources</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openMenu === "resources" && (
              <div className="absolute left-0 top-full pt-2 w-[320px]">
                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-800 shadow-xl p-3 space-y-1">
                  {RESOURCES_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <div>
                          <div className="text-xs font-semibold text-[#111827] dark:text-white">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-[#64748B] dark:text-slate-400 leading-snug mt-0.5">
                            {item.description}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <Link href="/pricing" className={`text-sm font-medium transition-colors ${textColor}`}>
            Pricing
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className={`p-2 rounded-lg border transition-colors ${
              isLightBar
                ? "border-[#E2E8F0] dark:border-slate-700 text-[#64748B] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                : "border-white/20 text-slate-200 hover:bg-white/10"
            }`}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={SITE_CONFIG.loginUrl}
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${textColor}`}
          >
            Login
          </a>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white transition-colors"
          >
            <span>Book a Demo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
          className={`lg:hidden p-2 rounded-lg ${
            isLightBar ? "text-[#111827] dark:text-slate-100" : "text-white"
          }`}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-[#E2E8F0] dark:border-slate-800 px-4 py-4 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              Product
            </div>
            <Link href="/product" className="block py-1 text-sm font-semibold text-[#2563EB]">
              Interactive Product Explorer
            </Link>
            {PRODUCT_MENU_GROUPS.flatMap((g) => g.items).map((item) => (
              <Link key={item.href} href={item.href} className="block py-1 text-sm text-[#111827] dark:text-slate-200">
                {item.title}
              </Link>
            ))}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              Channels
            </div>
            {CHANNEL_MENU_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="block py-1 text-sm text-[#111827] dark:text-slate-200">
                {item.title}
              </Link>
            ))}
          </div>

          <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0] dark:border-slate-800">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
              Solutions &amp; Company
            </div>
            {SOLUTIONS_MENU_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="block py-1 text-sm text-[#111827] dark:text-slate-200">
                {item.title}
              </Link>
            ))}
            <Link href="/pricing" className="block py-1 text-sm font-medium text-[#111827] dark:text-slate-200">
              Pricing
            </Link>
            <Link href="/resources/guides" className="block py-1 text-sm text-[#111827] dark:text-slate-200">
              Guides
            </Link>
            <Link href="/resources/help-center" className="block py-1 text-sm text-[#111827] dark:text-slate-200">
              Help Center
            </Link>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800 flex items-center gap-3">
            <a
              href={SITE_CONFIG.loginUrl}
              className="flex-1 text-center py-2.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-sm font-semibold text-[#111827] dark:text-slate-100"
            >
              Login
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="flex-1 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-semibold"
            >
              Book a Demo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
