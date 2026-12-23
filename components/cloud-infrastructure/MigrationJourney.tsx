"use client";

import {
  ArrowLeftRight,
  ClipboardList,
  FlaskConical,
  ShieldCheck,
  SlidersHorizontal,
  Workflow,
} from "lucide-react";

const MIGRATION_STAGES = [
  {
    id: "assess",
    title: "Assess",
    description: "Inventory workloads.",
    gate: "Gate: go / no-go",
    icon: ClipboardList,
  },
  {
    id: "design",
    title: "Design",
    description: "Target architecture.",
    gate: "Gate: design approval",
    icon: Workflow,
  },
  {
    id: "pilot",
    title: "Pilot",
    description: "Move a small workload.",
    gate: "Gate: pilot review",
    icon: FlaskConical,
  },
  {
    id: "validate",
    title: "Validate",
    description: "Test performance and security.",
    gate: "Gate: acceptance",
    icon: ShieldCheck,
  },
  {
    id: "transition",
    title: "Transition",
    description: "Move in waves.",
    gate: "Gate: cut-over",
    icon: ArrowLeftRight,
  },
  {
    id: "optimize",
    title: "Optimize",
    description: "Tune cost and performance.",
    gate: "Gate: ongoing review",
    icon: SlidersHorizontal,
  },
] as const;

export default function MigrationJourney() {
  return (
    <section
      id="migration"
      className="relative w-full overflow-hidden bg-[#031415] py-16 text-white sm:py-20 lg:py-24"
      aria-label="Migration journey"
    >
      {/* Topographic contour lines background */}
      <img
        src="/soln/bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_62%,rgba(20,184,166,0.16),transparent_62%),linear-gradient(180deg,rgba(3,20,21,0.82)_0%,rgba(3,20,21,0.62)_50%,rgba(3,20,21,0.86)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Heading */}
        <div className="mb-10 max-w-[680px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D9E9D]">
            MIGRATION JOURNEY
          </p>
          <h2 className="mt-2.5 text-[34px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px]">
            <span className="block">Six stages, each with a decision</span>
            <span className="block">gate</span>
          </h2>
        </div>

        {/* 6-Stage Teal Container */}
        <div className="overflow-hidden rounded-[20px] border border-[#1E6B67]/60 bg-[#0A3A3A]/85 shadow-[0_18px_42px_rgba(0,0,0,0.4)] backdrop-blur-[2px]">
          <div className="grid grid-cols-1 divide-y divide-[#1A5856]/70 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-6">
            {MIGRATION_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <a
                  key={stage.id}
                  href={`#migration-stage-${stage.id}`}
                  className={`group flex flex-col items-center justify-between px-5 py-9 text-center transition-colors duration-200 hover:bg-[#0E4A4A]/70 ${
                    idx >= 2 ? "sm:border-t sm:border-[#1A5856]/70 lg:border-t-0" : ""
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="flex h-[62px] w-[62px] items-center justify-center rounded-[14px] border border-[#2DD4BF]/55 bg-[#062426] text-[#2DD4BF] shadow-[0_0_24px_rgba(45,212,191,0.18)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#5EEAD4]">
                      <Icon
                        className="h-6 w-6"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-5 text-[15px] font-bold text-white">
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 max-w-[165px] text-[12px] leading-[1.45] text-[#A4C2C1]">
                      {stage.description}
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center rounded-[7px] border border-[#9E8245]/65 bg-[#123736]/80 px-3 py-1 text-[10.5px] font-medium text-[#D8BE7A]">
                    {stage.gate}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}