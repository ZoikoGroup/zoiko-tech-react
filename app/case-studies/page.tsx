import type { Metadata } from "next";
import {
  HeroSection,
  DirectorySection,
  PhotoStripSection,
  TrustEvidenceSection,
  InsideCaseStudySection,
  FaqSection,
  ContactAndRelatedSection,
} from "@/components/case-studies";

export const metadata: Metadata = {
  title: "Case Studies | Zoiko Tech",
  description:
    "Real stories of challenges, approaches and evidenced outcomes — published only with customer permission and verified results.",
};

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <DirectorySection />
      <PhotoStripSection />
      <TrustEvidenceSection />
      <InsideCaseStudySection />
      <FaqSection />
      <ContactAndRelatedSection />
    </main>
  );
}
