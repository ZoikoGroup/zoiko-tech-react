import type { Metadata } from "next";
import {
  Hero,
  AtAGlance,
  OnThisPageNav,
  TechnologyEstate,
  HowWeOperate,
  TrustGovernance,
  GlobalContext,
  ZoikoEcosystem,
  FindYourPath,
  ExploreCompany,
  NextStepCta,
} from "@/components/about-zoiko-tech";

export const metadata: Metadata = {
  title: "About Zoiko Tech | Zoiko Tech",
  description:
    "Zoiko Tech Inc. is a California-based global technology company building artificial intelligence, digital infrastructure, enterprise software, communications technology, financial systems, and industry platforms.",
};

export default function AboutZoikoTechPage() {
  return (
    <div className="w-full overflow-x-clip bg-white">
      <Hero />
      <AtAGlance />
      <OnThisPageNav />
      <TechnologyEstate />
      <HowWeOperate />
      <TrustGovernance />
      <GlobalContext />
      <ZoikoEcosystem />
      <FindYourPath />
      <ExploreCompany />
      <NextStepCta />
    </div>
  );
}
