import React from "react";
import type { Metadata } from "next";
import { LandingShell } from "@/components/LandingShell";
import { ChannelsSection } from "@/components/ChannelsSection";
import { CoreCapabilitiesSection } from "@/components/CoreCapabilitiesSection";
import { BenefitsAndWorkflowSection } from "@/components/BenefitsAndWorkflowSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildSoftwareApplicationSchema } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Noxira | CPaaS & Omnichannel Business Communication Platform",
  absoluteTitle: true,
  description:
    "Explore Noxira, a business communication platform for omnichannel messaging, WhatsApp broadcasts, team inbox management, customer engagement, and communication automation.",
  path: "/",
  keywords: [
    "CPaaS platform",
    "Communication Platform as a Service",
    "omnichannel communication platform",
    "business communication platform",
    "WhatsApp Business messaging platform",
    "unified inbox software",
    "customer engagement platform",
  ],
});

export default function LandingPage() {
  return (
    <>
      <JsonLd
        data={buildSoftwareApplicationSchema({
          featureList: [
            "3-Panel Unified Omnichannel Inbox",
            "WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram & Website Live Chat",
            "Segmented Broadcast Campaigns",
            "Team Management & Smart Conversation Routing",
            "Contacts & CRM Segmentation",
            "Saved Replies & Chat Widget Automation",
            "Messaging & Team Workload Analytics",
          ],
        })}
      />
      <LandingShell>
        <ChannelsSection />
        <CoreCapabilitiesSection />
        <BenefitsAndWorkflowSection />
        <UseCasesSection />
      </LandingShell>
    </>
  );
}
