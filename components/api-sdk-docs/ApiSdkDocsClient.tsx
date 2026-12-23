"use client";

import { useState } from "react";
import { HeroSection } from "./HeroSection";
import { ReferenceCatalogSection } from "./ReferenceCatalogSection";
import { QuickstartSection } from "./QuickstartSection";
import { ApiReferenceSpecimenSection } from "./ApiReferenceSpecimenSection";
import { PhotoStripSection } from "./PhotoStripSection";
import { LanguageSdksSection } from "./LanguageSdksSection";
import { VersionsAndChangesSection } from "./VersionsAndChangesSection";
import { ErrorsSection } from "./ErrorsSection";
import { SecuritySection } from "./SecuritySection";
import { HelpAndStatusSection } from "./HelpAndStatusSection";
import { FaqSection } from "./FaqSection";

export function ApiSdkDocsClient() {
  const [selectedProduct, setSelectedProduct] = useState("All products");
  const [searchQuery, setSearchQuery] = useState("");

  function handleSearchSubmit() {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="w-full bg-white">
      <HeroSection
        selectedProduct={selectedProduct}
        searchQuery={searchQuery}
        onProductChange={setSelectedProduct}
        onQueryChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
      />
      <ReferenceCatalogSection
        selectedProduct={selectedProduct}
        searchQuery={searchQuery}
        onResetFilters={() => {
          setSelectedProduct("All products");
          setSearchQuery("");
        }}
      />
      <QuickstartSection />
      <ApiReferenceSpecimenSection />
      <PhotoStripSection />
      <LanguageSdksSection />
      <VersionsAndChangesSection />
      <ErrorsSection />
      <SecuritySection />
      <HelpAndStatusSection />
      <FaqSection />
    </div>
  );
}
