import type { Metadata } from "next";
import {
  ResourcesHeroSection,
  ResourcesLibrarySection,
  ExpectAndStripSection,
  PathwaysAndLearningSection,
  ResourcesFaqSection,
} from "@/components/resources";

export const metadata: Metadata = {
  title: "Resources | Zoiko Tech",
  description:
    "Explore guides, insights, and practical resources across Zoiko Tech solutions and technologies.",
};

export default function ResourcesPage() {
  return (
    <div className="w-full bg-white">
      <ResourcesHeroSection />
      <ResourcesLibrarySection />
      <ExpectAndStripSection />
      <PathwaysAndLearningSection />
      <ResourcesFaqSection />
    </div>
  );
}
