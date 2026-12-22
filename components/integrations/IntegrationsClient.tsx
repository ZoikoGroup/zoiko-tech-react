"use client";

import { useMemo, useState } from "react";
import {
  HeroAndSearchSection,
  type DirectionFilter,
  type PatternTypeFilter,
} from "./HeroAndSearchSection";
import { VerifiedCatalogSection } from "./VerifiedCatalogSection";
import { PATTERN_ITEMS, PatternLibrarySection } from "./PatternLibrarySection";
import { ComparePatternsSection } from "./ComparePatternsSection";
import { PhotoStripSection } from "./PhotoStripSection";
import { PrerequisitesSection } from "./PrerequisitesSection";
import { LifecycleLabelsSection } from "./LifecycleLabelsSection";
import { NextStepsSection } from "./NextStepsSection";
import { FaqSection } from "./FaqSection";

export function IntegrationsClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<PatternTypeFilter | null>(
    null
  );
  const [selectedDirection, setSelectedDirection] =
    useState<DirectionFilter | null>(null);

  const filteredPatterns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PATTERN_ITEMS.filter((item) => {
      if (selectedType && item.filterType !== selectedType) return false;
      if (selectedDirection && item.direction !== selectedDirection) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.protocol.toLowerCase().includes(q) ||
        item.typicalUse.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedType, selectedDirection]);

  return (
    <div className="w-full bg-white">
      <HeroAndSearchSection
        searchQuery={searchQuery}
        selectedType={selectedType}
        selectedDirection={selectedDirection}
        matchedCount={filteredPatterns.length}
        totalCount={PATTERN_ITEMS.length}
        onQueryChange={setSearchQuery}
        onToggleType={(t) => setSelectedType((prev) => (prev === t ? null : t))}
        onToggleDirection={(d) =>
          setSelectedDirection((prev) => (prev === d ? null : d))
        }
        onClearFilters={() => {
          setSearchQuery("");
          setSelectedType(null);
          setSelectedDirection(null);
        }}
      />
      <PhotoStripSection />
      <VerifiedCatalogSection />
      <PatternLibrarySection items={filteredPatterns} />
      <ComparePatternsSection />
      <PrerequisitesSection />
      <LifecycleLabelsSection />
      <NextStepsSection />
      <FaqSection />
    </div>
  );
}
