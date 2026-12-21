import type { Metadata } from "next";
import {
  AiCoverageSection,
  ConcernsCtaSection,
  DocumentationSection,
  FaqSection,
  HeroSection,
  LifecycleSection,
  PhotoStripSection,
  PrinciplesSection,
  RiskSafeguardsSection,
  TransparencyLimitationsSection,
} from "@/components/responsible-ai";

export const metadata: Metadata = {
  title: "Responsible AI | Trust & Security | Zoiko Tech",
  description:
    "Learn how Zoiko Tech approaches responsible AI design, oversight, and transparency.",
};

export default function ResponsibleAiPage() {
  return (
    <div className="w-full bg-white">
      <HeroSection />
      <PrinciplesSection />
      <LifecycleSection />
      <AiCoverageSection />
      <RiskSafeguardsSection />
      <PhotoStripSection />
      <TransparencyLimitationsSection />
      <DocumentationSection />
      <ConcernsCtaSection />
      <FaqSection />
    </div>
  );
}
