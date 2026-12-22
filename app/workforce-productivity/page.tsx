import type { Metadata } from "next";
import {
  WorkforceHeroSection,
  WorkforceAnchorBar,
  WorkforceChallengesSection,
  WorkforcePathwaysSection,
  WorkforceStoryboardSection,
  WorkforceRolesSection,
  WorkforcePhotoStripSection,
  WorkforceIntegrationsSection,
  WorkforceTrustSection,
  WorkforceApproachSection,
  WorkforceFaqSection,
  WorkforceTalkRelatedSection,
} from "@/components/workforce-productivity";

export const metadata: Metadata = {
  title: "Workforce & Productivity | Solutions | Zoiko Tech",
  description:
    "Explore approaches to streamline workforce coordination, simplify repetitive processes, and support effective collaboration—subject to confirmed solution availability.",
};

export default function WorkforceProductivityPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <WorkforceHeroSection />
      <WorkforceAnchorBar />
      <WorkforceChallengesSection />
      <WorkforcePathwaysSection />
      <WorkforceStoryboardSection />
      <WorkforceRolesSection />
      <WorkforcePhotoStripSection />
      <WorkforceIntegrationsSection />
      <WorkforceTrustSection />
      <WorkforceApproachSection />
      <WorkforceFaqSection />
      <WorkforceTalkRelatedSection />
    </div>
  );
}
