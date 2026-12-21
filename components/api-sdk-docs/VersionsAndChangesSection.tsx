"use client";

import { useState } from "react";

type VersionStateKey = "current" | "beta" | "deprecated" | "retired";

const versionPreviews: Record<
  VersionStateKey,
  { optionLabel: string; heading: string; body: string }
> = {
  current: {
    optionLabel: "Current (placeholder)",
    heading: "Current version (placeholder)",
    body: "No version is published yet. When one is, its support state and release date will appear here.",
  },
  beta: {
    optionLabel: "Beta (placeholder)",
    heading: "Beta version (placeholder)",
    body: "Available for testing once announced; interfaces may change before general availability.",
  },
  deprecated: {
    optionLabel: "Deprecated (placeholder)",
    heading: "Deprecated version (placeholder)",
    body: "Sunset date and step-by-step migration guidance will be listed here when applicable.",
  },
  retired: {
    optionLabel: "Retired (placeholder)",
    heading: "Retired version (placeholder)",
    body: "No longer active or supported. Requests must target a supported version.",
  },
};

const versionStates = [
  {
    key: "current" as const,
    label: "CURRENT",
    badgeBg: "#E6F6F3",
    badgeText: "#17585C",
    description: "Supported and recommended for new work.",
  },
  {
    key: "beta" as const,
    label: "BETA",
    badgeBg: "#EAF0FF",
    badgeText: "#304C9A",
    description: "Available for testing; may change without notice.",
  },
  {
    key: "deprecated" as const,
    label: "DEPRECATED",
    badgeBg: "#FFF3DA",
    badgeText: "#8A5E00",
    description: "Still works for now; plan your migration.",
  },
  {
    key: "retired" as const,
    label: "RETIRED",
    badgeBg: "#EEF1F2",
    badgeText: "#51666A",
    description: "No longer available or supported.",
  },
] as const;

export function VersionsAndChangesSection() {
  const [selectedState, setSelectedState] =
    useState<VersionStateKey>("current");
  const preview = versionPreviews[selectedState];

  return (
    <section
      id="versions"
      className="w-full scroll-mt-24 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:9046) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              VERSIONS &amp; CHANGES
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Know what’s current — and what’s changing
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Each version shows its support state, with deprecation dates and
            migration guides once approved.
          </p>
        </div>

        {/* Two-Column Body (#1724:9055) */}
        <div className="mt-[44px] grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[574px_minmax(0,1fr)]">
          {/* Left Dropdown Preview Card (#1724:9056) */}
          <div className="flex flex-col rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[26px]">
            <label
              htmlFor="version-state-select"
              className="pb-2 font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
            >
              Preview a version state
            </label>

            <div className="relative">
              <select
                id="version-state-select"
                value={selectedState}
                onChange={(e) =>
                  setSelectedState(e.target.value as VersionStateKey)
                }
                className="h-[48px] w-full cursor-pointer appearance-none rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white pl-[16.8px] pr-10 font-[family-name:var(--font-poppins)] text-[15px] text-black outline-none transition-colors focus:border-[#1E6E73]"
              >
                {Object.entries(versionPreviews).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.optionLabel}
                  </option>
                ))}
              </select>
              <img
                src="/api-sdk-docs/icon-select-chevron.svg"
                alt=""
                width={10}
                height={6}
                className="pointer-events-none absolute right-[14px] top-1/2 h-[6px] w-[10px] -translate-y-1/2"
              />
            </div>

            <div className="mt-4 rounded-[14px] border-[0.8px] border-[#D5E8E6] bg-[#EEFAF8] p-4">
              <p className="pb-1 font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-[#0B1F22]">
                {preview.heading}
              </p>
              <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                {preview.body}
              </p>
            </div>
          </div>

          {/* Right Four State Items (#1724:9077) */}
          <div className="flex flex-col gap-[10px]">
            {versionStates.map((item) => (
              <div
                key={item.key}
                className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-[14px] rounded-[14px] border-[0.8px] border-[#D5E8E6] bg-white px-4 py-[14px]"
              >
                <span
                  className="inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px]"
                  style={{ backgroundColor: item.badgeBg }}
                >
                  <span
                    className="h-[6px] w-[6px] rounded-[3px] shrink-0"
                    style={{ backgroundColor: item.badgeText }}
                  />
                  <span
                    className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                    style={{ color: item.badgeText }}
                  >
                    {item.label}
                  </span>
                </span>

                <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
