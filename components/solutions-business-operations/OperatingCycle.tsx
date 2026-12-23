"use client";

const CYCLE_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Understand goals, owners and constraints.",
    status: "Proposal stage",
    statusTone: "amber",
    angleDeg: -90,
  },
  {
    step: "02",
    title: "Map",
    description: "Document how work flows today.",
    status: "Proposal stage",
    statusTone: "amber",
    angleDeg: -30,
  },
  {
    step: "03",
    title: "Prioritize",
    description: "Choose where change matters most.",
    status: "Proposal stage",
    statusTone: "amber",
    angleDeg: 30,
  },
  {
    step: "04",
    title: "Design",
    description: "Shape the improved process.",
    status: "If engaged",
    statusTone: "gold",
    angleDeg: 90,
  },
  {
    step: "05",
    title: "Validate",
    description: "Test with real users and data.",
    status: "If engaged",
    statusTone: "gold",
    angleDeg: 150,
  },
  {
    step: "06",
    title: "Improve",
    description: "Measure and refine.",
    status: "If engaged",
    statusTone: "gold",
    angleDeg: 210,
  },
] as const;

export default function OperatingCycle() {
  return (
    <section
      id="approach"
      className="relative w-full overflow-hidden bg-[#041416] py-16 text-white sm:py-20 lg:py-24"
      aria-label="Operating approach"
    >
      {/* Topographic contour lines background */}
      <img
        src="/soln/bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_55%,rgba(13,148,136,0.14),transparent_55%),linear-gradient(180deg,rgba(4,20,22,0.78)_0%,rgba(4,20,22,0.58)_50%,rgba(4,20,22,0.85)_100%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#789B9B]">
              OPERATING APPROACH
            </p>
            <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[40px]">
              A structured, repeatable cycle
            </h2>
          </div>
          <p className="max-w-[420px] text-[13.5px] leading-[1.55] text-[#9BB4B4] lg:pb-1">
            Discovery and proposals are not committed services &mdash; scope is
            confirmed before any deliverable is promised.
          </p>
        </div>

        {/* Main Content: Radial Diagram + 2x3 Stage Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Continuous Improvement Radial Ring */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[340px] sm:w-[340px]">
              {/* Outer ring */}
              <div
                className="absolute inset-[34px] rounded-full border-[12px] border-[#114847]/80"
                aria-hidden="true"
              />
              {/* Active teal arc segments */}
              <svg
                viewBox="0 0 340 340"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="170"
                  cy="170"
                  r="136"
                  fill="none"
                  stroke="#14B8A6"
                  strokeWidth="12"
                  strokeDasharray="68 74"
                  strokeLinecap="round"
                  transform="rotate(-90 170 170)"
                  opacity="0.72"
                />
                <circle
                  cx="170"
                  cy="170"
                  r="136"
                  fill="none"
                  stroke="#2DD4BF"
                  strokeWidth="3"
                  strokeDasharray="14 128"
                  transform="rotate(-90 170 170)"
                  opacity="0.85"
                />
              </svg>

              {/* Center label */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="text-[16px] font-semibold tracking-[-0.01em] text-white">
                  Continuous
                </span>
                <span className="mt-0.5 text-[12px] font-medium text-[#8AA5A5]">
                  Improvement
                </span>
              </div>

              {/* 6 orbital nodes */}
              {CYCLE_STEPS.map((item) => {
                const rad = (item.angleDeg * Math.PI) / 180;
                const radius = 136;
                const x = 170 + radius * Math.cos(rad);
                const y = 170 + radius * Math.sin(rad);
                const leftPct = (x / 340) * 100;
                const topPct = (y / 340) * 100;

                return (
                  <a
                    key={item.step}
                    href={`#cycle-stage-${item.step}`}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className="group absolute flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#2DD4BF]/55 bg-[#062325]/95 text-center shadow-[0_0_0_4px_rgba(4,20,22,0.85)] transition-transform duration-200 hover:scale-105 hover:border-[#5EEAD4]"
                  >
                    <span className="text-[9.5px] font-semibold tracking-[0.08em] text-[#5EEAD4]">
                      {item.step}
                    </span>
                    <span className="mt-0.5 text-[11px] font-semibold text-white">
                      {item.title}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: 2x3 Step Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {CYCLE_STEPS.map((item) => (
              <article
                key={item.step}
                id={`cycle-stage-${item.step}`}
                className="rounded-[14px] border border-[#193B3D] bg-[#071D1F]/75 p-5 backdrop-blur-[2px] transition-colors duration-200 hover:border-[#2DD4BF]/45"
              >
                <div className="flex items-center gap-2 text-[14px] font-bold text-white">
                  <span className="text-[#2DD4BF]" aria-hidden="true">
                    &bull;
                  </span>
                  <h3>{item.title}</h3>
                </div>
                <p className="mt-2 text-[12.5px] leading-[1.55] text-[#A4BCBC]">
                  {item.description}
                </p>
                <p
                  className={
                    item.statusTone === "amber"
                      ? "mt-3 text-[11px] font-medium text-[#D99B4E]"
                      : "mt-3 text-[11px] font-medium text-[#B89B5E]"
                  }
                >
                  {item.status}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
