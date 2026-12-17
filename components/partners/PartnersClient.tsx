"use client";

import { useState } from "react";
import HeroSection from "./HeroSection";
import PartnerPathsSection from "./PartnerPathsSection";
import CollaborationProcessSection from "./CollaborationProcessSection";
import EvaluationAreasSection from "./EvaluationAreasSection";
import PartnerInterestSection from "./PartnerInterestSection";
import BeforeYouApplySection from "./BeforeYouApplySection";
import TrustAndCtaSection from "./TrustAndCtaSection";
import type { PartnerPathId } from "./pathsData";

export default function PartnersClient() {
  const [activePath, setActivePath] = useState<PartnerPathId>("technology");
  const [formPath, setFormPath] = useState<PartnerPathId | "">("");

  return (
    <div className="w-full overflow-x-clip bg-white">
      <HeroSection activePath={activePath} onSelectPath={setActivePath} />
      <PartnerPathsSection
        activePath={activePath}
        onExpressInterest={(id) => {
          setActivePath(id);
          setFormPath(id);
        }}
      />
      <CollaborationProcessSection />
      <EvaluationAreasSection />
      <PartnerInterestSection
        selectedPath={formPath}
        onSelectPath={(id) => {
          setFormPath(id);
          setActivePath(id);
        }}
      />
      <BeforeYouApplySection />
      <TrustAndCtaSection />
    </div>
  );
}
