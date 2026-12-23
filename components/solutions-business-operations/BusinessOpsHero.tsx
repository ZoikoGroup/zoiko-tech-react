"use client";

import {
  Activity,
  ArrowRight,
  Info,
  KeyRound,
  Lock,
  Workflow,
} from "lucide-react";

const FEATURE_CARDS = [
  {
    id: "coordinate",
    title: "Coordinate",
    description: "Work across teams",
    icon: Workflow,
  },
  {
    id: "control",
    title: "Control",
    description: "Approvals with a trail",
    icon: Lock,
  },
  {
    id: "see",
    title: "See",
    description: "Timely visibility",
    icon: Activity,
  },
] as const;

export default function BusinessOpsHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#F1F9F8] text-[#072022]"
      aria-label="Business Operations"
    >
      {/* Right-side background image with seamless left fade */}
      <div className="pointer-events-none absolute inset-0 lg:left-[35%]">
        <img
          src="/soln/1.png"
          alt="Team collaborating around a whiteboard with sticky notes and laptops"
          className="h-full w-full object-cover object-center"
        />
        {/* Smooth gradient blend into the light mint left panel */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F1F9F8] via-[#F1F9F8]/70 to-transparent lg:via-[#F1F9F8]/20"
          aria-hidden="true"
        />
        {/* Mobile readability overlay */}
        <div
          className="absolute inset-0 bg-[#F1F9F8]/75 lg:bg-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 py-16 sm:px-10 md:py-20 lg:px-14 lg:py-24">
        <div className="max-w-[540px]">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F766E]">
            <KeyRound
              className="h-3.5 w-3.5 shrink-0 text-[#0F766E]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>SOLUTIONS</span>
          </div>

          {/* Heading */}
          <h1 className="text-[44px] font-bold leading-[1.03] tracking-[-0.03em] sm:text-[54px] lg:text-[62px]">
            <span className="block text-[#062022]">Business</span>
            <span className="block bg-gradient-to-r from-[#0E6D68] via-[#139B8D] to-[#2DD4BF] bg-clip-text text-transparent">
              Operations
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[495px] text-[15px] leading-[1.6] text-[#354E50] sm:text-[16px]">
            Bring clarity to complex workflows, handoffs and operational
            decisions. Explore a structured approach to assessing and improving
            business processes.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#176865] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(23,104,101,0.2)] transition-colors duration-200 hover:bg-[#11524F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F9F8]"
            >
              <span>Discuss your operations needs</span>
              <ArrowRight
                className="h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>

            <a
              href="#"
              className="inline-flex items-center justify-center rounded-[8px] border border-[#96C7C2] bg-white/80 px-5 py-3 text-[13px] font-semibold text-[#176865] backdrop-blur-[2px] transition-colors duration-200 hover:border-[#176865] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F1F9F8]"
            >
              Explore operational use cases
            </a>
          </div>

          {/* Disclaimer */}
          <div className="mt-5 flex items-center gap-2 text-[12px] text-[#5B7274]">
            <Info
              className="h-3.5 w-3.5 shrink-0 text-[#5B7274]"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <p>
              Capabilities and examples are subject to discovery and validation.
            </p>
          </div>

          {/* Bottom Feature Cards */}
          <div className="mt-7 grid max-w-[500px] grid-cols-1 gap-3 sm:grid-cols-3">
            {FEATURE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  className="rounded-[12px] border border-[#E2ECEB] bg-white px-4 py-3.5 shadow-[0_6px_18px_rgba(6,32,34,0.04)]"
                >
                  <div className="flex items-center gap-1.5 text-[13px] font-bold text-[#062022]">
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-[#0F766E]"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{card.title}</span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-[1.4] text-[#5B7274]">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
