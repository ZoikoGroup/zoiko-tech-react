import type { Metadata } from "next";
import {
  SolutionsHeroSection,
  SolutionFamiliesSection,
  ChallengeExplorerSection,
  ApproachAndProofSection,
  FaqAndBottomSection,
} from "@/components/solutions";

export const metadata: Metadata = {
  title: "Solutions | Zoiko Tech",
  description:
    "Explore solution areas designed around the needs of businesses, teams, and customers.",
};

export default function SolutionsPage() {
  return (
    <div className="w-full bg-white">
      <SolutionsHeroSection />
      <SolutionFamiliesSection />
      <ChallengeExplorerSection />
      <ApproachAndProofSection />
      <FaqAndBottomSection />
    </div>
  );
}
