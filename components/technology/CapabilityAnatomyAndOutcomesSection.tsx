"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const CAPABILITY_TABS = [
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    icon: "/technology/tech-tab-1.svg",
    whatItIs: "The foundations that host and run software at scale.",
    whyItMatters:
      "Reliability and scalability depend on solid infrastructure.",
    supportedContexts: "Defined per product — not yet published.",
    dependencies: "Varies by product and deployment model.",
    limitations:
      "Availability, regions and service levels are not stated here.",
    relatedDocs: "Linked once published.",
  },
  {
    id: "ai-safety",
    label: "AI Safety & Governance",
    icon: "/technology/tech-tab-2.svg",
    whatItIs:
      "Controls, oversight and review practices for responsible AI systems.",
    whyItMatters:
      "Organizations need clear human oversight and transparent boundaries.",
    supportedContexts: "Defined per AI capability — not yet published.",
    dependencies: "Aligned with product-level AI governance policies.",
    limitations:
      "No regulatory certification or autonomous safety guarantees are claimed here.",
    relatedDocs: "Linked once published.",
  },
  {
    id: "integration",
    label: "Integration",
    icon: "/technology/tech-tab-3.svg",
    whatItIs:
      "Patterns and interfaces connecting Zoiko Tech products with external tools.",
    whyItMatters:
      "Systems work best when data and workflows flow cleanly across teams.",
    supportedContexts: "Defined per integration pattern — see Integrations.",
    dependencies: "Depends on supported endpoints and customer environments.",
    limitations:
      "Specific connector availability varies by product release.",
    relatedDocs: "See Integrations & API Docs.",
  },
  {
    id: "security",
    label: "Security",
    icon: "/technology/tech-tab-4.svg",
    whatItIs:
      "Security architecture principles and protective practices across layers.",
    whyItMatters:
      "Customer and partner trust requires disciplined risk reduction.",
    supportedContexts: "Applied across published product environments.",
    dependencies: "Shared responsibility alongside customer configuration.",
    limitations:
      "No external compliance attestations are claimed on this overview page.",
    relatedDocs: "See Security program page.",
  },
] as const;

const OUTCOME_CARDS = [
  {
    title: "Technology & SaaS",
    description: "Modernizing software and the systems around it",
    href: "/solutions#family-technology",
    image: "/technology/tech-out-1.webp",
  },
  {
    title: "Workforce & Productivity",
    description: "Helping teams spend less time on manual work",
    href: "/solutions#family-workforce",
    image: "/technology/tech-out-2.webp",
  },
  {
    title: "Business Operations",
    description: "Running core processes more smoothly",
    href: "/solutions#family-operations",
    image: "/technology/tech-out-3.webp",
  },
  {
    title: "Customer & Local Commerce",
    description: "Better customer experiences, online and local",
    href: "/solutions#family-commerce",
    image: "/technology/tech-out-4.webp",
  },
  {
    title: "Healthcare & AgeTech",
    description: "Supporting care organizations and older adults",
    href: "/solutions#family-healthcare",
    image: "/technology/tech-out-5.webp",
  },
] as const;

const ARCH_STEPS = [
  { step: "STEP 01", title: "Assess" },
  { step: "STEP 02", title: "Design" },
  { step: "STEP 03", title: "Integrate" },
  { step: "STEP 04", title: "Govern" },
  { step: "STEP 05", title: "Optimize" },
] as const;

export function CapabilityAnatomyAndOutcomesSection() {
  const [activeTabId, setActiveTabId] = useState<string>("cloud");
  const activeTab =
    CAPABILITY_TABS.find((t) => t.id === activeTabId) ?? CAPABILITY_TABS[0];

  const specRows = [
    { label: "What it is", value: activeTab.whatItIs },
    { label: "Why it matters", value: activeTab.whyItMatters },
    { label: "Supported contexts", value: activeTab.supportedContexts },
    { label: "Dependencies", value: activeTab.dependencies },
    { label: "Limitations", value: activeTab.limitations },
    { label: "Related docs", value: activeTab.relatedDocs },
  ];

  return (
    <>
      {/* 4. Capability Anatomy Section (#1825:5533) */}
      <section className="relative w-full overflow-hidden bg-[#063235] py-[50px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/technology/tech-constellation-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          {/* Header Row (#1825:5536) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#A9C4C2]">
                Capability anatomy
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
                What every capability should tell you
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
              A consistent spec sheet for each theme. Contents are conceptual
              until verified by product owners.
            </p>
          </div>

          {/* 2-Column Interactive Spec Sheet (#1825:5545) */}
          <div className="pt-[44px]">
            <div
              className="grid grid-cols-1 overflow-hidden rounded-[24px] border-[0.8px] border-[#2FE0C8]/30 lg:min-h-[387.98px] lg:[grid-template-columns:var(--lg-cols)]"
              style={
                {
                  "--lg-cols": "260px minmax(0, 1fr)",
                } as React.CSSProperties
              }
            >
              {/* Tab List (#1825:5546) */}
              <div
                role="tablist"
                aria-label="Capabilities"
                className="flex flex-col gap-[6px] border-b-[0.8px] border-[#2FE0C8]/20 bg-white/[0.03] p-[14px] lg:border-b-0 lg:border-r-[0.8px]"
              >
                {CAPABILITY_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`flex min-h-[49.6px] w-full items-center gap-[10px] rounded-[10px] px-[14px] text-left font-[family-name:var(--font-poppins)] text-[14.5px] font-medium transition ${
                        isActive
                          ? "bg-[#2FE0C8] text-[#001415]"
                          : "text-[#A9C4C2] hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      <Image
                        src={tab.icon}
                        alt=""
                        width={18}
                        height={18}
                        className={`shrink-0 ${isActive ? "brightness-0" : ""}`}
                        aria-hidden="true"
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Panel (#1825:5567) */}
              <div role="tabpanel" className="p-6 sm:p-[30px]">
                <div className="flex flex-wrap items-center gap-[12px]">
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[26.88px] tracking-[-0.025em] text-white">
                    {activeTab.label}
                  </h3>
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#F2C978]/[0.14] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-full bg-[#F2C978]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F2C978]">
                      Conceptual
                    </span>
                  </span>
                </div>

                {/* Spec Grid (#1825:5574) */}
                <dl className="mt-[16px] grid grid-cols-1 overflow-hidden rounded-[14px] border-[0.8px] border-[#2FE0C8]/[0.18] bg-[#2FE0C8]/[0.18] sm:grid-cols-2">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col justify-start p-[18px]"
                    >
                      <dt className="font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.12em] text-[#2FE0C8]">
                        {row.label}
                      </dt>
                      <dd className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Outcomes & Use Cases Section (#1825:5734) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Outcomes &amp; use cases
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Where technology meets business needs
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Each outcome links to its solution area. No metrics are shown.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[14px] pt-[44px] sm:grid-cols-2 lg:grid-cols-5">
            {OUTCOME_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="relative h-[120px] w-full shrink-0 overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-[10px] p-[16px]">
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[15.5px] font-bold leading-snug text-[#0B1F22]">
                      {card.title}
                    </h3>
                    <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-[6px] pt-1 font-[family-name:var(--font-poppins)] text-[13.5px] font-semibold leading-[22.27px] text-[#1E6E73]">
                    <span>View solution area</span>
                    <Image
                      src="/technology/tech-arrow-right-15-teal.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Architecture Approach Section (#1825:5615) */}
      <section className="relative w-full overflow-hidden bg-[#063235] py-[50px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/technology/tech-constellation-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#A9C4C2]">
                Architecture approach
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
                From assessment to optimization
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
              A conceptual sequence for how technology work is approached.
            </p>
          </div>

          {/* 5-Step Sequence Pipeline (#1825:5626) */}
          <div className="pt-[44px]">
            <div className="relative flex flex-col items-center justify-between gap-4 py-8 lg:flex-row lg:px-[42px]">
              {/* Connecting Horizontal Dashed Line */}
              <div
                className="pointer-events-none absolute left-[85px] right-[85px] top-1/2 hidden -translate-y-1/2 border-t-[2.14px] border-dashed border-[#2FE0C8]/35 lg:block"
                aria-hidden="true"
              />

              {ARCH_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative z-10 flex h-[86px] w-[150px] flex-col items-center justify-center rounded-[11px] border-[1.07px] border-[#2FE0C8]/70 bg-[#03292C] text-center"
                >
                  <span className="font-[family-name:var(--font-inter)] text-[11.76px] font-normal text-[#7FA6A2]">
                    {item.step}
                  </span>
                  <span className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-[18.17px] font-bold text-white">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>

            <p className="pt-2 text-center font-[family-name:var(--font-inter)] text-[11.23px] font-normal tracking-wide text-[#7FA6A2]">
              CONCEPTUAL SEQUENCE · LABELLED UNTIL OPERATIONALLY VERIFIED
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
