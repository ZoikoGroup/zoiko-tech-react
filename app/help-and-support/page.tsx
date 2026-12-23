import type { Metadata } from "next";
import {
  HeroSection,
  ChooseRouteSection,
  ServiceHealthBanner,
  BrowsePlatformSection,
  BrowseTopicSection,
  EscalationSection,
  SpecialistRoutesSection,
  QuestionsSection,
} from "@/components/help-and-support";

export const metadata: Metadata = {
  title: "Help & Support | Zoiko Tech",
  description:
    "Find the right Zoiko Tech help path, from self-service guidance and technical documentation to service status and support escalation.",
};

export default function HelpAndSupportPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ChooseRouteSection />
      <ServiceHealthBanner />
      <BrowsePlatformSection />
      <BrowseTopicSection />
      <EscalationSection />
      <SpecialistRoutesSection />
      <QuestionsSection />
    </div>
  );
}
