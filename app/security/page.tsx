import type { Metadata } from "next";
import {
  AssuranceEvidenceSection,
  FaqSection,
  HeroSection,
  OverviewSection,
  PhotoStripSection,
  ProductCoverageSection,
  ReportingRoutesSection,
  SecurityPillarsSection,
  SharedResponsibilitySection,
} from "@/components/security";

export const metadata: Metadata = {
  title: "Security | Trust & Security | Zoiko Tech",
  description:
    "Learn about Zoiko Tech’s security approach, product security practices, and available assurance information.",
};

export default function SecurityPage() {
  return (
    <div className="w-full bg-white">
      <HeroSection />
      <OverviewSection />
      <SecurityPillarsSection />
      <ProductCoverageSection />
      <AssuranceEvidenceSection />
      <SharedResponsibilitySection />
      <PhotoStripSection />
      <ReportingRoutesSection />
      <FaqSection />
    </div>
  );
}
