const errorRows = [
  {
    status: "400",
    means: "The request was malformed.",
    tryAction: "Check required parameters and formats.",
  },
  {
    status: "401",
    means: "Credentials are missing or invalid.",
    tryAction: "Confirm your credential is present and current.",
  },
  {
    status: "403",
    means: "Not permitted for this credential.",
    tryAction: "Check the permissions granted to your access.",
  },
  {
    status: "404",
    means: "The resource wasn’t found.",
    tryAction: "Check the path, ID and version.",
  },
  {
    status: "429",
    means: "Too many requests.",
    tryAction: "Back off and retry later; respect any retry guidance.",
  },
  {
    status: "5xx",
    means: "A server-side problem.",
    tryAction: "Retry safely and check System Status.",
  },
] as const;

export function ErrorsSection() {
  return (
    <section
      id="errors"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:9106) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              ERRORS
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Reading an error response
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            General HTTP meanings to help you debug. Zoiko Tech–specific error
            codes and remediation appear only from an approved, versioned
            registry.
          </p>
        </div>

        {/* Status Table (#1724:9115) */}
        <div className="mt-[30px] overflow-x-auto rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-[#012226]">
                <th className="w-[135.44px] border-b-[0.8px] border-[#D5E8E6] px-[18px] py-[14px] font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white">
                  STATUS
                </th>
                <th className="w-[424.02px] border-b-[0.8px] border-[#D5E8E6] px-[18px] py-[14px] font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white">
                  GENERALLY MEANS
                </th>
                <th className="border-b-[0.8px] border-[#D5E8E6] px-[18px] py-[14px] font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white">
                  WHAT TO TRY
                </th>
              </tr>
            </thead>
            <tbody>
              {errorRows.map((row, idx) => (
                <tr
                  key={row.status}
                  className={
                    idx < errorRows.length - 1
                      ? "border-b-[0.8px] border-[#D5E8E6]"
                      : ""
                  }
                >
                  <td className="px-[18px] py-[14px] font-mono text-[14px] font-bold text-[#17585C]">
                    {row.status}
                  </td>
                  <td className="px-[18px] py-[14px] font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {row.means}
                  </td>
                  <td className="px-[18px] py-[14px] font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {row.tryAction}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Amber Reporting Note (#1724:9169) */}
        <div className="mt-[22px] flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <img
            src="/api-sdk-docs/icon-banner-amber.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#6B5216]">
            When reporting an issue, share a request or correlation ID if one is
            returned — never your keys or personal data.
          </p>
        </div>
      </div>
    </section>
  );
}
