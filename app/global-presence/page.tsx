import type { Metadata } from "next";
import {
  HeroSection,
  HeadquartersSection,
  LocationMeaningSection,
  LocationRegistrySection,
  ContactByIntentSection,
  FieldNotesSection,
  StartConversationCtaSection,
} from "@/components/global-presence";

export const metadata: Metadata = {
  title: "Global Presence | Zoiko Tech",
  description:
    "See Zoiko Tech’s verified headquarters in Sacramento and London, our approved location registry, and clear routes for enterprise, careers, partnerships and general enquiries.",
};

export default function GlobalPresencePage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <HeroSection />
      <HeadquartersSection />
      <LocationMeaningSection />
      <LocationRegistrySection />
      <ContactByIntentSection />
      <FieldNotesSection />
      <StartConversationCtaSection />
    </div>
  );
}
