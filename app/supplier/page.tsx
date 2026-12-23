import type { Metadata } from "next";
import {
  HeroSection,
  SupplierFitSection,
  ProcurementPathSection,
  EligibilitySection,
  PrinciplesSection,
  SourcingNoticesAndStripSection,
  SupplierRoutesSection,
  FaqSection,
} from "@/components/supplier";

export const metadata: Metadata = {
  title: "Suppliers | Partner With Us | Zoiko Tech",
  description:
    "Explore how prospective suppliers can understand Zoiko Tech procurement requirements and find the appropriate sourcing inquiry route.",
};

export default function SupplierPage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <SupplierFitSection />
      <ProcurementPathSection />
      <EligibilitySection />
      <PrinciplesSection />
      <SourcingNoticesAndStripSection />
      <SupplierRoutesSection />
      <FaqSection />
    </div>
  );
}
