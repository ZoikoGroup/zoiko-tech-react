import type { Metadata } from "next";
import {
  EcosystemHeroSection,
  EcosystemAnchorBar,
  EcosystemCatalogSection,
  EcosystemStatusStripSection,
  EcosystemArchitectureSection,
  EcosystemMiddleSections,
  EcosystemFaqTalkRelatedSection,
} from "@/components/platform-ecosystem";

export const metadata: Metadata = {
  title: "Platform Ecosystem | Technology | Zoiko Tech",
  description:
    "Explore the Zoiko platform suite — what each platform is for, how they’re organized, and how the ecosystem is designed to fit together.",
};

export default function PlatformEcosystemPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <EcosystemHeroSection />
      <EcosystemAnchorBar />
      <EcosystemCatalogSection />
      <EcosystemStatusStripSection />
      <EcosystemArchitectureSection />
      <EcosystemMiddleSections />
      <EcosystemFaqTalkRelatedSection />
    </div>
  );
}
