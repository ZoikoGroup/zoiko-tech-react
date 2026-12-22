"use client";

import { useState } from "react";

const AUDIENCES = [
  "All audiences",
  "Engineering teams",
  "Operations leaders",
  "Procurement evaluators",
  "Technology leaders",
] as const;

type AudienceFilter = (typeof AUDIENCES)[number];

interface UseCaseRow {
  job: string;
  cluster: string;
  outcome: string;
  preconditions: string;
  audiences: AudienceFilter[];
}

const USE_CASES: UseCaseRow[] = [
  {
    job: "Modernize a legacy application",
    cluster: "Integration & modernization",
    outcome: "Faster change with lower risk",
    preconditions: "Documented interfaces; access to the system",
    audiences: ["Technology leaders", "Engineering teams", "Procurement evaluators"],
  },
  {
    job: "Standardize developer tooling",
    cluster: "Developer enablement",
    outcome: "Consistent, reusable building blocks",
    preconditions: "Published API & SDK references",
    audiences: ["Engineering teams", "Technology leaders"],
  },
  {
    job: "Consolidate overlapping SaaS tools",
    cluster: "SaaS platforms",
    outcome: "Fewer tools to manage",
    preconditions: "Clear requirements and data migration plan",
    audiences: ["Technology leaders", "Procurement evaluators"],
  },
  {
    job: "Automate routine approvals",
    cluster: "Intelligent automation",
    outcome: "Less manual work, with oversight",
    preconditions: "Defined rules and review owners",
    audiences: ["Operations leaders", "Procurement evaluators"],
  },
  {
    job: "Scale workloads reliably",
    cluster: "Cloud-aligned operations",
    outcome: "Predictable scaling",
    preconditions: "Agreed operating model and responsibilities",
    audiences: ["Operations leaders", "Technology leaders", "Engineering teams"],
  },
];

export default function TechSaasUseCasesSection() {
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceFilter>("All audiences");

  const visibleRows =
    selectedAudience === "All audiences"
      ? USE_CASES
      : USE_CASES.filter((row) => row.audiences.includes(selectedAudience));

  return (
    <section
      id="use-cases"
      className="w-full py-[50px]"
      style={{
        backgroundColor: "#001415",
        backgroundImage: "url('/technology-saas-solutions/use-cases-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Outcomes &amp; use cases
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white xl:text-[42px] xl:leading-[47.04px]">
              Jobs to be done
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            Illustrative mappings of jobs to expected outcomes and preconditions. No
            measured results are claimed.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter by audience"
          className="mt-[44px] flex flex-wrap items-center gap-[8px]"
        >
          {AUDIENCES.map((audience) => {
            const isSelected = selectedAudience === audience;
            return (
              <button
                key={audience}
                type="button"
                onClick={() => setSelectedAudience(audience)}
                className={`inline-flex h-[40px] cursor-pointer items-center justify-center rounded-full border-[0.8px] px-[14px] font-[family-name:var(--font-poppins)] text-[13.5px] font-medium transition-colors ${
                  isSelected
                    ? "border-[#2FE0C8] bg-[#2FE0C8] text-[#001415]"
                    : "border-[#2FE0C8]/30 bg-transparent text-[#C4D9D7] hover:border-[#2FE0C8]/60 hover:text-white"
                }`}
              >
                {audience}
              </button>
            );
          })}
        </div>

        <p className="mt-[18px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#8FB0AD]">
          Showing {visibleRows.length} illustrative{" "}
          {visibleRows.length === 1 ? "use case" : "use cases"}
        </p>

        <div className="mt-[10px] overflow-x-auto">
          <div className="min-w-[1000px] xl:w-[1376px]">
            <div className="grid grid-cols-[1.25fr_1fr_1.24fr_1.55fr_125.18px] border-b-[0.8px] border-[#2FE0C8]/15">
              <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                Job to be done
              </div>
              <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                Cluster
              </div>
              <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                Expected outcome
              </div>
              <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                Preconditions
              </div>
              <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                Evidence
              </div>
            </div>

            {visibleRows.map((row) => (
              <div
                key={row.job}
                className="grid grid-cols-[1.25fr_1fr_1.24fr_1.55fr_125.18px] items-center border-b-[0.8px] border-[#2FE0C8]/15"
              >
                <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-white">
                  {row.job}
                </div>
                <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#C4D9D7]">
                  {row.cluster}
                </div>
                <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#C4D9D7]">
                  {row.outcome}
                </div>
                <div className="p-[16px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#C4D9D7]">
                  {row.preconditions}
                </div>
                <div className="p-[16px]">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#F2C978]/[0.14] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#F2C978]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] text-[#F2C978]">
                      Pending
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
