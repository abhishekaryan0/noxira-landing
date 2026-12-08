import React from "react";
import type { Metadata } from "next";
import { LandingShell } from "@/components/LandingShell";
import { ChannelsSection } from "@/components/ChannelsSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import {
  ChallengesSection,
  CoreFeaturesSection,
  WorkflowDiagramSection,
  BroadcastsShowcaseSection,
  TeamCollaborationHomeSection,
  HowNoxiraWorksSection,
  SecurityControlSection,
} from "@/components/home/HomepageSections";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { HOME_FAQS } from "@/data/home-faqs";
import { JsonLd } from "@/components/JsonLd";
import {
  buildFaqSchema,
  buildPageMetadata,
  buildSoftwareApplicationSchema,
} from "@/lib/seo";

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
        data={[
          buildSoftwareApplicationSchema({
            featureList: [
              "Unified Inbox",
              "WhatsApp Business, Instagram Direct, Facebook Messenger, Telegram & Website Live Chat",
              "Broadcasts & Campaigns",
              "Team Management & Smart Conversation Routing",
              "Contacts & CRM Segmentation",
              "Automation & Saved Replies",
              "Reports & Analytics",
            ],
          }),
          buildFaqSchema(HOME_FAQS),
        ]}
      />
      <LandingShell>
        {/* Section 2: Supported Communication Channels */}
        <ChannelsSection />
        {/* Section 3: Business Communication Challenges */}
        <ChallengesSection />
        {/* Section 4: Core Platform Features */}
        <CoreFeaturesSection />
        {/* Section 5: How Noxira Connects Your Communication Workflow */}
        <WorkflowDiagramSection />
        {/* Section 6: Business Broadcasts and Campaign Management */}
        <BroadcastsShowcaseSection />
        {/* Section 7: Team Collaboration */}
        <TeamCollaborationHomeSection />
        {/* Section 8: Solutions for Different Businesses */}
        <UseCasesSection />
        {/* Section 9: How Noxira Works */}
        <HowNoxiraWorksSection />
        {/* Section 10: Security and Workspace Control */}
        <SecurityControlSection />
        {/* Section 11: Frequently Asked Questions */}
        <HomeFaqSection />
      </LandingShell>
    </>
  );
}
