import type { Metadata } from "next";
import {
  FaqSection,
  GuidelinesSection,
  HeroSection,
  PhotoStripSection,
  ProcessTimelineSection,
  ReportingStepsSection,
  RouteSelectorSection,
  SubmissionRouteSection,
} from "@/components/responsible-disclosure";

export const metadata: Metadata = {
  title: "Responsible Disclosure | Trust & Security | Zoiko Tech",
  description:
    "Help Zoiko Tech address potential security vulnerabilities by following our responsible disclosure guidance.",
};

export default function ResponsibleDisclosurePage() {
  return (
    <div className="w-full bg-white">
      <HeroSection />
      <RouteSelectorSection />
      <GuidelinesSection />
      <ReportingStepsSection />
      <SubmissionRouteSection />
      <PhotoStripSection />
      <ProcessTimelineSection />
      <FaqSection />
    </div>
  );
}
