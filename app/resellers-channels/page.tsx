import type { Metadata } from "next";
import {
  HeroSection,
  OverviewSection,
  CollaborationModelsSection,
  AudienceSection,
  ProcessStepsSection,
  SharedResponsibilitiesSection,
  EnablementAndStripSection,
  ConversationAndRoutesSection,
  GlossaryAndFaqSection,
} from "@/components/resellers-channels";

export const metadata: Metadata = {
  title: "Resellers & Channels | Partner With Us | Zoiko Tech",
  description:
    "Explore potential reseller and channel relationships with Zoiko Tech. Learn about commercial collaboration paths and how to start a conversation.",
};

export default function ResellersChannelsPage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <OverviewSection />
      <CollaborationModelsSection />
      <AudienceSection />
      <ProcessStepsSection />
      <SharedResponsibilitiesSection />
      <EnablementAndStripSection />
      <ConversationAndRoutesSection />
      <GlossaryAndFaqSection />
    </div>
  );
}
