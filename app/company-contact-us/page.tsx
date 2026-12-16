import type { Metadata } from "next";
import {
  HeroSection,
  ChooseRouteSection,
  RouteGuideSafetySection,
  CorporateLocationsSection,
  PrivacySafetySection,
  QuickAnswersSection,
} from "@/components/company-contact-us";

export const metadata: Metadata = {
  title: "Contact Us | Zoiko Tech",
  description:
    "Find the right route for sales, general corporate enquiries, media, developer support or security at Zoiko Tech.",
};

export default function CompanyContactUsPage() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white">
      <HeroSection />
      <ChooseRouteSection />
      <RouteGuideSafetySection />
      <CorporateLocationsSection />
      <PrivacySafetySection />
      <QuickAnswersSection />
    </div>
  );
}
