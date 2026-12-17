import type { Metadata } from "next";
import {
  HeroSection,
  OnThisPageNav,
  ApproachSection,
  EvidenceLanesSection,
  IndicatorsAndStoriesSection,
  MethodologySection,
  EvidenceLibrarySection,
  QuestionsAndCtaSection,
} from "@/components/sustainability";

export const metadata: Metadata = {
  title: "Sustainability & Impact | Zoiko Tech",
  description:
    "How Zoiko Tech governs environmental and social priorities, measures performance and publishes evidence.",
};

export default function SustainabilityPage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <OnThisPageNav />
      <ApproachSection />
      <EvidenceLanesSection />
      <IndicatorsAndStoriesSection />
      <MethodologySection />
      <EvidenceLibrarySection />
      <QuestionsAndCtaSection />
    </div>
  );
}
