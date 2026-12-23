import type { Metadata } from "next";
import {
  HeroSection,
  OnThisPageNav,
  CompanyFactsSection,
  PressKitSection,
  SpokespeopleSection,
  PhotoStripSection,
  BrandGuidelinesSection,
  InterviewRequestSection,
  FaqAndRelatedSection,
} from "@/components/press-and-media";

export const metadata: Metadata = {
  title: "Press & Media | Zoiko Tech",
  description:
    "Official media resources for journalists and creators — company facts, brand guidance, press kit assets and a route to request an interview.",
};

export default function PressAndMediaPage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <OnThisPageNav />
      <CompanyFactsSection />
      <PressKitSection />
      <SpokespeopleSection />
      <PhotoStripSection />
      <BrandGuidelinesSection />
      <InterviewRequestSection />
      <FaqAndRelatedSection />
    </div>
  );
}
