import React from "react";
import { LandingShell } from "@/components/LandingShell";
import { ChannelsSection } from "@/components/ChannelsSection";
import { UnifiedInboxSection } from "@/components/UnifiedInboxSection";
import { MultiAccountSection } from "@/components/MultiAccountSection";
import { TeamCollaborationSection } from "@/components/TeamCollaborationSection";
import { RoleWorkspacesSection } from "@/components/RoleWorkspacesSection";
import { CampaignsSection } from "@/components/CampaignsSection";
import { AutomationSection } from "@/components/AutomationSection";
import { ContactsSection } from "@/components/ContactsSection";
import { WebsiteChatSection } from "@/components/WebsiteChatSection";
import { AnalyticsSection } from "@/components/AnalyticsSection";
import { BenefitsAndWorkflowSection } from "@/components/BenefitsAndWorkflowSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { FaqSection } from "@/components/FaqSection";

export default function LandingPage() {
  return (
    <LandingShell>
      <ChannelsSection />
      <UnifiedInboxSection />
      <MultiAccountSection />
      <TeamCollaborationSection />
      <RoleWorkspacesSection />
      <CampaignsSection />
      <AutomationSection />
      <ContactsSection />
      <WebsiteChatSection />
      <AnalyticsSection />
      <BenefitsAndWorkflowSection />
      <UseCasesSection />
      <FaqSection />
    </LandingShell>
  );
}
