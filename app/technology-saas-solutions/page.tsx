import type { Metadata } from "next";
import {
  TechSaasHeroSection,
  TechSaasAnchorBar,
  TechSaasWhoSection,
  TechSaasCapabilitiesSection,
  TechSaasUseCasesSection,
  TechSaasHowItWorksSection,
  TechSaasInteroperabilitySection,
  TechSaasTrustSection,
  TechSaasEvidenceSection,
  TechSaasChecklistSection,
  TechSaasFaqSection,
  TechSaasTalkRelatedSection,
} from "@/components/technology-saas-solutions";

export const metadata: Metadata = {
  title: "Technology & SaaS Solutions | Zoiko Tech",
  description:
    "Software and cloud-aligned solutions that help organizations modernize systems, connect tools and give teams dependable building blocks — evaluated against your requirements.",
};

export default function TechnologySaasSolutionsPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <TechSaasHeroSection />
      <TechSaasAnchorBar />
      <TechSaasWhoSection />
      <TechSaasCapabilitiesSection />
      <TechSaasUseCasesSection />
      <TechSaasHowItWorksSection />
      <TechSaasInteroperabilitySection />
      <TechSaasTrustSection />
      <TechSaasEvidenceSection />
      <TechSaasChecklistSection />
      <TechSaasFaqSection />
      <TechSaasTalkRelatedSection />
    </div>
  );
}
