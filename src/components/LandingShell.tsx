"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { FinalCtaAndFooter } from "./FinalCtaAndFooter";
import { ContactSalesModal } from "./ContactSalesModal";

export function LandingShell({ children }: { children: React.ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        darkHeaderAtTop
      />
      <main className="flex-1">
        <HeroSection />
        {children}
      </main>
      <FinalCtaAndFooter onOpenContact={() => setContactOpen(true)} />
      <ContactSalesModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
