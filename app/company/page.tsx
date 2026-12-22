import type { Metadata } from "next";
import {
  CompanyHeroSection,
  MissionAndCapabilitiesSection,
  HowWeWorkAndTrustSection,
  PeoplePresenceAndNewsSection,
  JoinAndFaqSection,
} from "@/components/company";

export const metadata: Metadata = {
  title: "Company | Zoiko Tech",
  description:
    "Zoiko Tech is a California-headquartered technology company delivering enterprise SaaS, AI-powered platforms and intelligent infrastructure for businesses and governments.",
};

export default function CompanyPage() {
  return (
    <div className="w-full bg-white">
      <CompanyHeroSection />
      <MissionAndCapabilitiesSection />
      <HowWeWorkAndTrustSection />
      <PeoplePresenceAndNewsSection />
      <JoinAndFaqSection />
    </div>
  );
}
