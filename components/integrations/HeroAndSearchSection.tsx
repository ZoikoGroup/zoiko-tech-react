"use client";

import Image from "next/image";

const heroTags = [
  { label: "Native", icon: "/integrations/icon-tag-native.svg" },
  {
    label: "Partner-maintained",
    icon: "/integrations/icon-tag-partner.svg",
  },
  {
    label: "Standards-based",
    icon: "/integrations/icon-tag-standards.svg",
  },
  {
    label: "Reference architecture",
    icon: "/integrations/icon-tag-reference.svg",
  },
] as const;

export type PatternTypeFilter =
  | "Standards-based pattern"
  | "Reference architecture";
export type DirectionFilter = "Pull" | "Push" | "Both";

type HeroAndSearchSectionProps = {
  searchQuery: string;
  selectedType: PatternTypeFilter | null;
  selectedDirection: DirectionFilter | null;
  matchedCount: number;
  totalCount: number;
  onQueryChange: (val: string) => void;
  onToggleType: (t: PatternTypeFilter) => void;
  onToggleDirection: (d: DirectionFilter) => void;
  onClearFilters: () => void;
};

export function HeroAndSearchSection({
  searchQuery,
  selectedType,
  selectedDirection,
  matchedCount,
  totalCount,
  onQueryChange,
  onToggleType,
  onToggleDirection,
  onClearFilters,
}: HeroAndSearchSectionProps) {
  return (
    <>
      {/* Hero Section (#1724:9793) */}
      <section
        className="relative w-full overflow-hidden lg:h-[747px]"
        style={{
          background:
            "linear-gradient(120deg, rgba(0, 20, 21, 1) 0%, rgba(1, 42, 45, 1) 27%, rgba(6, 67, 71, 1) 100%)",
        }}
      >
        {/* Right Decorative Background Image (#1724:9794, opacity 0.22) */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-[744px] w-full lg:w-[845px]"
          style={{ opacity: 0.22 }}
          aria-hidden="true"
        >
          <Image
            src="/integrations/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 845px"
            className="object-cover"
          />
        </div>

        {/* Hero Inner Container (#1724:9797) */}
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8 pt-[36px] lg:pt-[47px]">
          <div className="grid grid-cols-1 items-center gap-10 pb-[140px] lg:grid-cols-[558.04px_minmax(0,1fr)] lg:gap-[32px] lg:pb-[60px] lg:pt-[36px]">
            {/* Left Copy Column (#1724:9812) */}
            <div className="flex flex-col items-start">
              <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                FOR DEVELOPERS
              </span>

              <h1 className="mt-[18px] bg-gradient-to-r from-white to-[#00E4C5] bg-clip-text font-[family-name:var(--font-plus-jakarta)] text-[48px] font-bold leading-[1.12] tracking-[-0.045em] text-transparent sm:text-[64px] lg:text-[76px] lg:leading-[85.12px]">
                Integrations
              </h1>

              <p className="mt-4 max-w-[520px] font-[family-name:var(--font-poppins)] text-[16px] leading-[1.65] text-[#C4D9D7] sm:text-[18.5px] sm:leading-[30.52px]">
                Explore supported Zoiko Tech integration options, compatibility
                details, and implementation guidance.
              </p>

              {/* CTA Row (#1724:9824) */}
              <div className="flex flex-wrap items-center gap-3 pt-[28px]">
                <a
                  href="#search"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#49ebd5]"
                >
                  <span>Search integrations</span>
                  <img
                    src="/integrations/icon-arrow-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="h-[17px] w-[17px] shrink-0"
                  />
                </a>
                <a
                  href="#patterns"
                  className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Explore integration patterns
                </a>
              </div>

              {/* Availability Disclaimer (#1724:9832) */}
              <div className="flex items-start gap-2 pt-[18px]">
                <img
                  src="/integrations/icon-info-mint.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="mt-[2px] h-[18px] w-[18px] shrink-0"
                />
                <p className="max-w-[494px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#A9C4C2]">
                  Availability and compatibility depend on the verified listing
                  and applicable prerequisites.
                </p>
              </div>

              {/* Tag Pills (#1724:9838) */}
              <ul className="flex flex-wrap items-center gap-[10px] pt-6">
                {heroTags.map((tag) => (
                  <li
                    key={tag.label}
                    className="inline-flex items-center gap-2 rounded-[10px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.05] px-3 py-2"
                  >
                    <img
                      src={tag.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 shrink-0"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#E6F2F1]">
                      {tag.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual Diagram + Overlapping Photo Cards (#1724:9873) */}
            <div className="relative mx-auto w-full max-w-[585.95px] lg:h-[507.81px]">
              <img
                src="/integrations/hero-diagram.svg"
                alt="Integration connection topology diagram"
                width={586}
                height={508}
                className="h-auto w-full"
              />

              {/* Front-Left Floating Card: CONNECT (#1724:9937) */}
              <figure
                className="hidden sm:block absolute left-[46px] top-[24px] z-20 h-[325px] w-[255.55px] -rotate-[3deg] overflow-hidden rounded-[18px] border-[2.4px] border-white/90 shadow-[0_24px_50px_0_rgba(0,0,0,0.45)]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/integrations/hero-connect.webp"
                  alt="Engineer connecting systems"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.9) 100%)",
                  }}
                />
                <figcaption className="absolute bottom-2 left-[10px] z-10 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white">
                  CONNECT
                </figcaption>
              </figure>

              {/* Back-Right Floating Card: RUN (#1724:9942) */}
              <figure
                className="hidden sm:block absolute right-[42px] top-[142px] z-10 h-[286.3px] w-[240.49px] rotate-[6deg] overflow-hidden rounded-[18px] border-[2.4px] border-white/90 shadow-[0_24px_50px_0_rgba(0,0,0,0.45)]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/integrations/hero-run.webp"
                  alt="Server room"
                  fill
                  sizes="241px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.9) 100%)",
                  }}
                />
                <figcaption className="absolute bottom-2 left-[10px] z-10 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white">
                  RUN
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Search & Filter Card (#1724:10692) */}
      <section
        id="search"
        className="relative z-20 -mt-[90px] w-full scroll-mt-24 pb-[38px] lg:-mt-[112px]"
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[90px] bg-white lg:top-[112px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white p-[26px] shadow-[0_30px_60px_0_rgba(1,34,38,0.12)]">
            <label
              htmlFor="integrations-search-input"
              className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
            >
              Search integrations
            </label>

            {/* Input Row (#1724:10697) */}
            <div className="mt-2 flex h-[54px] items-center gap-[10px] rounded-[14px] border-[0.8px] border-[#C9DEDB] bg-white px-[14px]">
              <img
                src="/integrations/icon-search.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <input
                id="integrations-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Platform, technology or use case"
                className="min-w-0 flex-1 bg-white font-[family-name:var(--font-poppins)] text-[15.5px] text-[#0B1F22] placeholder:text-[#757575] outline-none"
              />
            </div>

            <p className="pt-2 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
              Search by platform, technology, or use case. Do not enter API keys
              or other secrets.
            </p>

            {/* Filters Row (#1724:10705) */}
            <div className="flex flex-wrap items-end gap-[18px] pt-[18px]">
              {/* Type Field Set */}
              <div className="flex flex-col">
                <span className="pb-[6px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                  TYPE
                </span>
                <div className="flex flex-wrap items-center gap-[6px]">
                  {(
                    [
                      "Standards-based pattern",
                      "Reference architecture",
                    ] as const
                  ).map((t) => {
                    const active = selectedType === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => onToggleType(t)}
                        className={`h-[38px] cursor-pointer rounded-full border-[0.8px] px-[14px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] transition-colors ${
                          active
                            ? "border-[#1E6E73] bg-[#EEFAF8] font-semibold text-[#1E6E73]"
                            : "border-[#D5E8E6] bg-white text-[#0B1F22] hover:border-[#1E6E73]/50"
                        }`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Data Direction Field Set */}
              <div className="flex flex-col">
                <span className="pb-[6px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                  DATA DIRECTION
                </span>
                <div className="flex flex-wrap items-center gap-[6px]">
                  {(["Pull", "Push", "Both"] as const).map((dir) => {
                    const active = selectedDirection === dir;
                    return (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => onToggleDirection(dir)}
                        className={`h-[38px] cursor-pointer rounded-full border-[0.8px] px-[14px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] transition-colors ${
                          active
                            ? "border-[#1E6E73] bg-[#EEFAF8] font-semibold text-[#1E6E73]"
                            : "border-[#D5E8E6] bg-white text-[#0B1F22] hover:border-[#1E6E73]/50"
                        }`}
                      >
                        {dir}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clear Filters (#1724:10735) */}
              <div className="ml-auto flex items-center">
                <button
                  type="button"
                  onClick={onClearFilters}
                  className="cursor-pointer font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#1E6E73] underline hover:text-[#155054]"
                >
                  Clear filters
                </button>
              </div>
            </div>

            {/* Live Count Footer (#1724:10736) */}
            <p className="pt-[18px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
              Showing{" "}
              <strong className="font-bold text-[#0B1F22]">
                {matchedCount}
              </strong>{" "}
              of {totalCount} illustrative patterns ·{" "}
              <strong className="font-bold text-[#0B1F22]">0</strong> verified
              integrations listed
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
