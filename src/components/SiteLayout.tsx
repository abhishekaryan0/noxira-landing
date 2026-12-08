"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { FinalCtaAndFooter } from "./FinalCtaAndFooter";
import { ContactSalesModal } from "./ContactSalesModal";

export function SiteLayout({
  children,
  darkHeaderAtTop = false,
}: {
  children: React.ReactNode;
  darkHeaderAtTop?: boolean;
}) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950">
      <Navbar
        onOpenContact={() => setContactOpen(true)}
        darkHeaderAtTop={darkHeaderAtTop}
      />
      <main className={`flex-1 ${darkHeaderAtTop ? "" : "pt-16"}`}>{children}</main>
      <FinalCtaAndFooter onOpenContact={() => setContactOpen(true)} />
      <ContactSalesModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
