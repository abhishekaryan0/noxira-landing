import React from "react";
import { LandingShell } from "@/components/LandingShell";
import { ChannelsSection } from "@/components/ChannelsSection";
import { CoreCapabilitiesSection } from "@/components/CoreCapabilitiesSection";
import { BenefitsAndWorkflowSection } from "@/components/BenefitsAndWorkflowSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { FaqSection } from "@/components/FaqSection";

export default function LandingPage() {
  return (
    <LandingShell>
      <ChannelsSection />
      <CoreCapabilitiesSection />
      <BenefitsAndWorkflowSection />
      <UseCasesSection />
      <FaqSection />
    </LandingShell>
  );
}
