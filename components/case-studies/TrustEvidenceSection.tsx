import Image from "next/image";

const APPROVAL_CHECKS = [
  {
    num: "01",
    title: "Customer permission",
    description: "Written approval to name the customer and share the story.",
  },
  {
    num: "02",
    title: "Evidence check",
    description: "Metrics verified with method, baseline and time period.",
  },
  {
    num: "03",
    title: "Editorial review",
    description: "Claims kept to what the evidence supports.",
  },
  {
    num: "04",
    title: "Review date",
    description: "Stories are re-checked and retired when stale.",
  },
] as const;

const OUTCOME_MEANINGS = [
  "It applies to that customer, scope and period only",
  "It shows how it was measured",
  "It includes caveats and limitations",
  "It never promises the same result for you",
] as const;

export function TrustEvidenceSection() {
  return (
    <section
      id="how-approved"
      className="bg-[#001415] py-[56px] lg:py-[64px] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-11">
          <div>
            <p
              className="font-poppins text-[14px] sm:text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2] mb-2"
              style={{ color: "#A9C4C2" }}
            >
              Trust &amp; evidence
            </p>
            <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
              How a case study gets published
            </h2>
          </div>
          <p
            className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#A9C4C2]"
            style={{ color: "#A9C4C2" }}
          >
            Four checks before any story appears.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="rounded-[24px] border border-[#2FE0C8]/25 overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {APPROVAL_CHECKS.map((step, idx) => (
            <div
              key={step.num}
              className={`bg-white/[0.03] px-[22px] py-[26px] ${
                idx < APPROVAL_CHECKS.length - 1
                  ? "border-b sm:border-b-0 lg:border-r border-[#2FE0C8]/15"
                  : ""
              }`}
            >
              <span
                className="block font-plus-jakarta text-[40px] font-extrabold leading-none text-[#2FE0C8]/30"
                style={{ color: "rgba(47, 224, 200, 0.3)" }}
              >
                {step.num}
              </span>
              <h3 className="mt-3 font-poppins text-[17px] font-bold leading-[1.45] text-white">
                {step.title}
              </h3>
              <p
                className="mt-1.5 font-poppins text-[14px] leading-[1.65] text-[#A9C4C2]"
                style={{ color: "#A9C4C2" }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* White Outcome Claim Card */}
        <div className="mt-6 rounded-[26px] border border-[#D5E8E6] bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="relative h-[300px] lg:h-[458px] bg-[#012226]">
            <Image
              src="/case-studies/strip-outcome.webp"
              alt="Analytics on a screen"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 687px"
            />
          </div>

          <div className="p-7 sm:p-9 lg:p-[34px] flex flex-col justify-center">
            <h3 className="font-plus-jakarta text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226]">
              What an outcome claim means
            </h3>
            <ul className="mt-4 space-y-2.5">
              {OUTCOME_MEANINGS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Image
                    src="/case-studies/icon-outcome-check.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-1 shrink-0"
                  />
                  <span className="font-poppins text-[14.5px] leading-[1.65] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
