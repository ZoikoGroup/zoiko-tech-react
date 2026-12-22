import type { Metadata } from "next";
import {
  EscalationSection,
  FaqSection,
  HelpPathsSection,
  HeroAndSearchSection,
  PhotoStripSection,
  PlatformsSection,
  ServiceHealthSection,
  SpecialistRoutesSection,
  TopicsSection,
} from "@/components/help-support";

export const metadata: Metadata = {
  title: "Help & Support | Zoiko Tech",
  description:
    "Find the right Zoiko Tech help path, from self-service guidance and technical documentation to service status and support escalation.",
};

export default function HelpSupportPage() {
  return (
    <div className="w-full bg-white">
      <HeroAndSearchSection />
      <HelpPathsSection />
      <PlatformsSection />
      <TopicsSection />
      <ServiceHealthSection />
      <PhotoStripSection />
      <EscalationSection />
      <SpecialistRoutesSection />
      <FaqSection />
    </div>
  );
}
