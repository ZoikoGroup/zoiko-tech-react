import type { Metadata } from "next";
import {
  Hero,
  OnThisPageNav,
  OverviewSection,
  LeadershipSection,
  GovernanceModelSection,
  TechnologyGovernanceSection,
  DecisionPrinciplesSection,
  GovernanceDisclosuresSection,
  GovernanceFactsSection,
  ContinueExploringSection,
} from "@/components/leadership-and-governance";

export const metadata: Metadata = {
  title: "Leadership & Governance | Zoiko Tech",
  description:
    "How Zoiko Tech is led and governed — clear executive accountability, independent review and operational oversight across global technology platforms.",
};

export default function LeadershipAndGovernancePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <Hero />
      <OnThisPageNav />
      <OverviewSection />
      <LeadershipSection />
      <GovernanceModelSection />
      <TechnologyGovernanceSection />
      <DecisionPrinciplesSection />
      <GovernanceDisclosuresSection />
      <GovernanceFactsSection />
      <ContinueExploringSection />
    </div>
  );
}
