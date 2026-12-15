import type { Metadata } from "next";
import {
  Hero,
  StrategyAtAGlanceSection,
  OnThisPageNav,
  EstateMapSection,
  SharedFoundationsSection,
  OperatingModelSection,
  MaturityModelSection,
  TrustSection,
  DeveloperSection,
  ResearchSection,
  NextStepSection,
} from "@/components/technology-strategy";

export const metadata: Metadata = {
  title: "Technology Strategy | Zoiko Tech",
  description:
    "Build once. Integrate intelligently. Govern continuously — how Zoiko Tech connects AI, infrastructure, developer capabilities, identity, security and platforms.",
};

export default function TechnologyStrategyPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <Hero />
      <StrategyAtAGlanceSection />
      <OnThisPageNav />
      <EstateMapSection />
      <SharedFoundationsSection />
      <OperatingModelSection />
      <MaturityModelSection />
      <TrustSection />
      <DeveloperSection />
      <ResearchSection />
      <NextStepSection />
    </div>
  );
}
