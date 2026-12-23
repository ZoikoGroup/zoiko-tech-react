"use client";

import React, { useState } from "react";
import {
  DESTINATION_STATES,
  type DestinationStateId,
} from "./stateConfig";
import HeroSection from "./HeroSection";
import DestinationStateBar from "./DestinationStateBar";
import CompanyMenuPlacementSection from "./CompanyMenuPlacementSection";
import MobileFooterPlacementSection from "./MobileFooterPlacementSection";
import AboutRelationshipSection from "./AboutRelationshipSection";
import LifecycleSection from "./LifecycleSection";
import AnatomySection from "./AnatomySection";
import ReleaseControlSection from "./ReleaseControlSection";
import QuickAnswersSection from "./QuickAnswersSection";

export default function GroupExternalClient() {
  const [activeState, setActiveState] = useState<DestinationStateId>("G0");

  const currentState =
    DESTINATION_STATES.find((s) => s.id === activeState) ||
    DESTINATION_STATES[0];

  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white">
      <HeroSection />
      <DestinationStateBar
        activeState={activeState}
        onSelectState={setActiveState}
      />
      <CompanyMenuPlacementSection currentState={currentState} />
      <MobileFooterPlacementSection currentState={currentState} />
      <AboutRelationshipSection />
      <LifecycleSection
        activeState={activeState}
        onSelectState={setActiveState}
      />
      <AnatomySection />
      <ReleaseControlSection currentState={currentState} />
      <QuickAnswersSection />
    </div>
  );
}
