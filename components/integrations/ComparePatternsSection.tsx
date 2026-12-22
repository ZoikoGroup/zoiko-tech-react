import Image from "next/image";

const compareRows = [
  {
    pattern: "Request / response",
    direction: "Pull",
    timing: "On demand",
    manage: "Calls, retries, rate limits",
    watchFor: "Polling too often",
  },
  {
    pattern: "Webhooks",
    direction: "Push",
    timing: "Near real time",
    manage: "A secure receiving endpoint",
    watchFor: "Verifying signatures, duplicates",
  },
  {
    pattern: "Batch files",
    direction: "Both",
    timing: "Scheduled",
    manage: "File formats and transfers",
    watchFor: "Partial failures, stale data",
  },
  {
    pattern: "Event streaming",
    direction: "Push",
    timing: "Continuous",
    manage: "Consumers and ordering",
    watchFor: "Back-pressure, replay",
  },
  {
    pattern: "Middleware / iPaaS",
    direction: "Both",
    timing: "Varies",
    manage: "The integration platform",
    watchFor: "Extra hop, shared credentials",
  },
  {
    pattern: "Identity federation",
    direction: "Both",
    timing: "At sign-in",
    manage: "Identity provider setup",
    watchFor: "Role mapping, deprovisioning",
  },
] as const;

export function ComparePatternsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#001415] py-[50px]">
      {/* Textured Dark Pattern Background (#1724:10289) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/integrations/process-pattern-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:10292) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              COMPARE PATTERNS
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Which pattern fits?
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#A9C4C2] lg:self-end">
            General trade-offs to support early feasibility. Supported versions,
            regions and permissions come from each verified listing.
          </p>
        </div>

        {/* Comparison Table (#1724:10301) */}
        <div className="mt-[44px] overflow-x-auto rounded-[18px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.03]">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b-[0.8px] border-[#2FE0C8]/[0.14] bg-[#2FE0C8]/[0.06]">
                {[
                  "PATTERN",
                  "DATA DIRECTION",
                  "TIMING",
                  "YOU MANAGE",
                  "WATCH FOR",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-[14px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row, idx) => (
                <tr
                  key={row.pattern}
                  className={
                    idx < compareRows.length - 1
                      ? "border-b-[0.8px] border-[#2FE0C8]/[0.14]"
                      : ""
                  }
                >
                  <th
                    scope="row"
                    className="px-4 py-[14px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-white"
                  >
                    {row.pattern}
                  </th>
                  <td className="px-4 py-[14px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                    {row.direction}
                  </td>
                  <td className="px-4 py-[14px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                    {row.timing}
                  </td>
                  <td className="px-4 py-[14px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                    {row.manage}
                  </td>
                  <td className="px-4 py-[14px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                    {row.watchFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
