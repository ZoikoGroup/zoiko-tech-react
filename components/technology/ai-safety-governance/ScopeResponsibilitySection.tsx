const EXPLAINS_ITEMS = [
  "A governance lifecycle for AI use cases",
  "Risk dimensions and evaluation evidence",
  "Human oversight and escalation concepts",
  "Monitoring and incident response steps",
];

const DOES_NOT_ITEMS = [
  "Certify any model or system as safe",
  "Claim regulatory compliance",
  "Provide an automatic risk score",
  "Replace your own legal assessment",
];

const ACTOR_ROWS = [
  {
    actor: "People (accountable owners)",
    can: "Approve, override, escalate and retire",
    cannot: "Delegate accountability to AI",
  },
  {
    actor: "AI models & agents",
    can: "Assist, suggest and act within granted permissions",
    cannot: "Approve their own deployment or changes",
  },
  {
    actor: "Authoritative systems",
    can: "Hold the official record",
    cannot: "Be changed by AI without controls",
  },
];

export default function ScopeResponsibilitySection() {
  return (
    <section
      id="scope"
      className="scroll-mt-40 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Scope &amp; responsibility
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              What this page explains &mdash; and doesn&rsquo;t
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Clear boundaries between people, AI agents and authoritative systems.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#D5E8E6] bg-white p-[26px]">
            <div className="flex items-center gap-2.5">
              <img
                src="/technology/ai-safety-governance/icon-scope-explains.svg"
                alt=""
                width={20}
                height={20}
              />
              <h3 className="font-plus-jakarta text-[19px] font-bold text-[#0B1F22]">
                This page explains
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {EXPLAINS_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <img
                    src="/technology/ai-safety-governance/icon-scope-check.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                  <span className="font-poppins text-[15px] leading-[24px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#D5E8E6] bg-white p-[26px]">
            <div className="flex items-center gap-2.5">
              <img
                src="/technology/ai-safety-governance/icon-scope-not.svg"
                alt=""
                width={20}
                height={20}
              />
              <h3 className="font-plus-jakarta text-[19px] font-bold text-[#0B1F22]">
                This page does not
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5">
              {DOES_NOT_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <img
                    src="/technology/ai-safety-governance/icon-scope-cross.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                  <span className="font-poppins text-[15px] leading-[24px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actor Responsibility Matrix Table */}
        <div className="mt-5 overflow-x-auto rounded-[20px] border border-[#D5E8E6] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-[#012226] text-white">
                <th className="w-[26%] px-[18px] py-3.5 font-poppins text-[13px] font-semibold uppercase tracking-[0.06em]">
                  Actor
                </th>
                <th className="w-[40%] px-[18px] py-3.5 font-poppins text-[13px] font-semibold uppercase tracking-[0.06em]">
                  Can
                </th>
                <th className="w-[34%] px-[18px] py-3.5 font-poppins text-[13px] font-semibold uppercase tracking-[0.06em]">
                  Cannot
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D5E8E6]">
              {ACTOR_ROWS.map((row) => (
                <tr key={row.actor}>
                  <th className="px-[18px] py-3.5 font-poppins text-[14.5px] font-semibold text-[#0B1F22]">
                    {row.actor}
                  </th>
                  <td className="px-[18px] py-3.5 font-poppins text-[14.5px] text-[#0B1F22]">
                    {row.can}
                  </td>
                  <td className="px-[18px] py-3.5 font-poppins text-[14.5px] text-[#0B1F22]">
                    {row.cannot}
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
