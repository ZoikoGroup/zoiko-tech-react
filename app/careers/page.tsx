import type { Metadata } from "next";
import {
  HeroSection,
  TheWorkSection,
  WhereAndHowSection,
  HowApplyingWorksSection,
  SupportAndSafetySection,
  CandidateQuestionsSection,
  ReadyCtaSection,
} from "@/components/careers";

export const metadata: Metadata = {
  title: "Careers | Zoiko Tech",
  description:
    "Build technology that works in the real world — AI, digital infrastructure, enterprise software, communications, financial systems and industry platforms.",
};

export default function CareersPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <HeroSection />
      <TheWorkSection />
      <WhereAndHowSection />
      <HowApplyingWorksSection />
      <SupportAndSafetySection />
      <CandidateQuestionsSection />
      <ReadyCtaSection />
    </div>
  );
}
