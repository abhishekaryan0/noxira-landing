"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PlatformArchitectureSection } from "./PlatformArchitectureSection";
import { ProductExplorer, ExplorerTabId } from "./product-explorer/ProductExplorer";
import { FinalCtaAndFooter } from "./FinalCtaAndFooter";
import { ContactSalesModal } from "./ContactSalesModal";

export function LandingShell({ children }: { children: React.ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [explorerTab, setExplorerTab] = useState<ExplorerTabId>("inbox");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        onSelectExplorerTab={(tab) => setExplorerTab(tab)}
        darkHeaderAtTop
      />
      <main className="flex-1">
        <HeroSection />
        <PlatformArchitectureSection />
        <ProductExplorer activeTab={explorerTab} onSelectTab={setExplorerTab} />
        {children}
      </main>
      <FinalCtaAndFooter onOpenContact={() => setContactOpen(true)} />
      <ContactSalesModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
