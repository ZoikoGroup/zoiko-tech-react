"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface FamilyRef {
  id: string;
  anchor: string;
  title: string;
  subtitle: string;
  icon: string;
}

const FAMILY_CATALOG: Record<string, FamilyRef> = {
  technology: {
    id: "technology",
    anchor: "#family-technology",
    title: "Technology & SaaS",
    subtitle: "Modernizing software and the systems around it",
    icon: "/solutions/sol-icon-tech-teal.svg",
  },
  workforce: {
    id: "workforce",
    anchor: "#family-workforce",
    title: "Workforce & Productivity",
    subtitle: "Helping teams spend less time on manual work",
    icon: "/solutions/sol-icon-workforce-teal.svg",
  },
  operations: {
    id: "operations",
    anchor: "#family-operations",
    title: "Business Operations",
    subtitle: "Running core processes more smoothly",
    icon: "/solutions/sol-icon-ops-teal.svg",
  },
  commerce: {
    id: "commerce",
    anchor: "#family-commerce",
    title: "Customer & Local Commerce",
    subtitle: "Better customer experiences, online and local",
    icon: "/solutions/sol-icon-commerce-teal.svg",
  },
  healthcare: {
    id: "healthcare",
    anchor: "#family-healthcare",
    title: "Healthcare & AgeTech",
    subtitle: "Supporting care organizations and older adults",
    icon: "/solutions/sol-icon-health-teal.svg",
  },
};

const CHALLENGES = [
  {
    id: "manual-work",
    label: "Too much manual, repetitive work",
    families: ["workforce", "operations"],
  },
  {
    id: "disconnected-systems",
    label: "Disconnected systems and data",
    families: ["technology", "operations"],
  },
  {
    id: "fragmented-customer",
    label: "Slow or fragmented customer experience",
    families: ["technology", "commerce"],
  },
  {
    id: "scaling-software",
    label: "Scaling software reliably",
    families: ["technology"],
  },
  {
    id: "care-coordination",
    label: "Coordinating care and support teams",
    families: ["workforce", "healthcare"],
  },
  {
    id: "billing-payments",
    label: "Billing, payments and reconciliation",
    families: ["operations", "commerce"],
  },
] as const;

const MATRIX_COLUMNS = [
  { key: "technology", label: "Technology" },
  { key: "workforce", label: "Workforce" },
  { key: "operations", label: "Business Operations" },
  { key: "commerce", label: "Customer" },
  { key: "healthcare", label: "Healthcare" },
] as const;

export function ChallengeExplorerSection() {
  const [activeId, setActiveId] = useState<string>("manual-work");
  const activeChallenge =
    CHALLENGES.find((c) => c.id === activeId) ?? CHALLENGES[0];

  return (
    <section
      id="choose-by-challenge"
      className="relative w-full overflow-hidden bg-[#001415] py-[50px] scroll-mt-20"
    >
      {/* Constellation Background Overlay (#1825:4425) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/solutions/sol-challenge-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Header Row (#1825:4428) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#A9C4C2]">
              Choose by challenge
            </p>
            <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Start from the problem you’re solving
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            Pick a challenge to see which solution areas may be relevant. This
            is a simple editorial mapping — not an algorithm or a recommendation.
          </p>
        </div>

        {/* Selector + White Result Panel (#1825:4437) */}
        <div
          className="grid grid-cols-1 items-start gap-[28px] pt-[44px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "516.60fr 631.40fr",
            } as React.CSSProperties
          }
        >
          {/* Left 6 Buttons (#1825:4438) */}
          <div className="flex flex-col gap-[10px]">
            {CHALLENGES.map((challenge) => {
              const isActive = challenge.id === activeId;
              return (
                <button
                  key={challenge.id}
                  type="button"
                  onClick={() => setActiveId(challenge.id)}
                  className={`flex min-h-[56.8px] w-full items-center justify-between gap-3 rounded-[14px] border-[0.8px] px-[18px] py-[16px] text-left transition ${
                    isActive
                      ? "border-[#2FE0C8] bg-[#2FE0C8] text-[#001415]"
                      : "border-[#2FE0C8]/25 bg-white/[0.04] text-[#E6F2F1] hover:bg-white/[0.08]"
                  }`}
                >
                  <span className="font-[family-name:var(--font-poppins)] text-[15px] font-medium">
                    {challenge.label}
                  </span>
                  <Image
                    src={
                      isActive
                        ? "/solutions/sol-arrow-right-18-dark.svg"
                        : "/solutions/sol-arrow-right-18-muted.svg"
                    }
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right White Status Panel (#1825:4464) */}
          <div className="min-h-[390.8px] rounded-[22px] bg-white p-[28px]">
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
              {activeChallenge.label}
            </h3>
            <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
              Solution areas that may be relevant:
            </p>

            <div className="flex flex-col gap-[10px] pt-[16px]">
              {activeChallenge.families.map((familyKey) => {
                const fam = FAMILY_CATALOG[familyKey];
                return (
                  <Link
                    key={fam.id}
                    href={fam.anchor}
                    className="group flex min-h-[82.4px] items-center gap-[14px] rounded-[14px] border-[0.8px] border-[#D5E8E6] p-[14px] transition hover:border-[#1E6E73]/50 hover:bg-[#F7FCFB]"
                  >
                    <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                      <Image
                        src={fam.icon}
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-[family-name:var(--font-poppins)] text-[16px] font-bold leading-[26.4px] text-[#0B1F22] group-hover:text-[#1E6E73]">
                        {fam.title}
                      </p>
                      <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[22px] text-[#51666A]">
                        {fam.subtitle}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mapping Matrix Table (#1825:4498) */}
        <div className="overflow-x-auto pt-[28px]">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr>
                <th
                  className="w-[34.45%] border-b-[0.8px] border-[#2FE0C8]/15 px-[12px] py-[10px] text-left font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2FE0C8]"
                >
                  Challenge
                </th>
                {MATRIX_COLUMNS.map((col, idx) => {
                  const widthClass =
                    idx === 0
                      ? "w-[12.36%]"
                      : idx === 1
                        ? "w-[11.75%]"
                        : idx === 2
                          ? "w-[19.01%]"
                          : idx === 3
                            ? "w-[10.55%]"
                            : "w-[11.88%]";
                  return (
                    <th
                      key={col.key}
                      className={`${widthClass} border-b-[0.8px] border-[#2FE0C8]/15 px-[12px] py-[10px] text-center font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2FE0C8]`}
                    >
                      {col.label}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {CHALLENGES.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => setActiveId(row.id)}
                  className="cursor-pointer transition hover:bg-white/[0.03]"
                >
                  <td className="h-[47px] border-b-[0.8px] border-[#2FE0C8]/15 px-[12px] py-[12px] font-[family-name:var(--font-poppins)] text-[13.5px] font-medium leading-[22.27px] text-white">
                    {row.label}
                  </td>
                  {MATRIX_COLUMNS.map((col) => {
                    const hasDot = (row.families as readonly string[]).includes(
                      col.key,
                    );
                    return (
                      <td
                        key={col.key}
                        className="h-[47px] border-b-[0.8px] border-[#2FE0C8]/15 px-[12px] py-[12px] text-center"
                      >
                        {hasDot && (
                          <span
                            className="inline-block h-[12px] w-[12px] rounded-full bg-[#2FE0C8]"
                            aria-label={`${col.label} relevant`}
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
