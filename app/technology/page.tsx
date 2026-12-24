import type { Metadata } from "next";
import {
  TechnologyHeroSection,
  OrientationAndCategoriesSection,
  CapabilityAnatomyAndOutcomesSection,
  PhotoStripAndDeepLinksSection,
  ChecklistAndFaqSection,
} from "@/components/technology";

export const metadata: Metadata = {
  title: "Technology | Zoiko Tech",
  description:
    "Explore how technology capabilities can support secure, scalable, and responsible digital experiences.",
};

export default function TechnologyPage() {
  return (
    <div className="w-full bg-white">
      <TechnologyHeroSection />
      <OrientationAndCategoriesSection />
      <CapabilityAnatomyAndOutcomesSection />
      <PhotoStripAndDeepLinksSection />
      <ChecklistAndFaqSection />
    </div>
  );
}
