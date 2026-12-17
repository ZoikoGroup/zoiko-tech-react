import type { Metadata } from "next";
import {
  HeroSection,
  AccessControlsSection,
  InsidePortalSection,
  AccessHelpSection,
  SecuritySection,
  QuestionsSection,
} from "@/components/partner-portal";

export const metadata: Metadata = {
  title: "Partner Portal | Zoiko Tech",
  description:
    "The secure workspace for organizations that already have an approved partnership with Zoiko Tech — and for the people they invite.",
};

export default function PartnerPortalPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <AccessControlsSection />
      <InsidePortalSection />
      <AccessHelpSection />
      <SecuritySection />
      <QuestionsSection />
    </div>
  );
}
