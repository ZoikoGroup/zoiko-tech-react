import type { Metadata } from "next";
import {
  DestinationsSection,
  EligibilitySection,
  FaqSection,
  HeroAndRoutesSection,
  HowInquiriesWorkSection,
  InquiryFormSection,
  ThemesSection,
  VisualStripSection,
} from "@/components/partners";

export const metadata: Metadata = {
  title: "Partner With ZoikoTech | Partner With Us | Zoiko Tech",
  description:
    "Explore ways your organization may work with Zoiko Tech. Choose the most relevant partnership path or submit a general inquiry when available.",
};

export default function PartnersPage() {
  return (
    <div className="w-full bg-white">
      <HeroAndRoutesSection />
      <ThemesSection />
      <EligibilitySection />
      <HowInquiriesWorkSection />
      <InquiryFormSection />
      <VisualStripSection />
      <DestinationsSection />
      <FaqSection />
    </div>
  );
}
