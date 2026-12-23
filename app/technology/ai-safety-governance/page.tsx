import type { Metadata } from "next";
import {
  HeroSection,
  OnThisPageNav,
  RolesSection,
  ScopeResponsibilitySection,
  LifecycleSection,
  RiskClassificationSection,
  EvaluationSection,
  HumanOversightSection,
  InventorySection,
  ChangeControlSection,
  IncidentsSection,
  VendorsBordersSection,
  FaqSection,
  ContactAndRelatedSection,
} from "@/components/technology/ai-safety-governance";

export const metadata: Metadata = {
  title: "AI Safety & Governance | Zoiko Tech",
  description:
    "How AI use cases are evaluated, approved, monitored and governed across their lifecycle — with accountable human owners at every step.",
};

export default function TechnologyAiSafetyGovernancePage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <OnThisPageNav />
      <RolesSection />
      <ScopeResponsibilitySection />
      <LifecycleSection />
      <RiskClassificationSection />
      <EvaluationSection />
      <HumanOversightSection />
      <InventorySection />
      <ChangeControlSection />
      <IncidentsSection />
      <VendorsBordersSection />
      <FaqSection />
      <ContactAndRelatedSection />
    </main>
  );
}
