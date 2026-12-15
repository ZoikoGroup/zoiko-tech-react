import Link from "next/link";

const STEPS = [
  {
    num: "01",
    title: "Build",
    description: (
      <>
        Create reusable foundations and products
        <br className="hidden xl:block" /> on shared layers.
      </>
    ),
    owner: "Technology leadership",
    evidenceLabel: "Engineering",
    href: "/engineering-blog",
    hasConnector: true,
  },
  {
    num: "02",
    title: "Integrate",
    description: (
      <>
        Connect capabilities across platforms and
        <br className="hidden xl:block" /> with customer systems.
      </>
    ),
    owner: "Platform leadership",
    evidenceLabel: "Developer Platform",
    href: "/developer-portal",
    hasConnector: true,
  },
  {
    num: "03",
    title: "Govern",
    description: (
      <>
        Apply security, privacy, responsible-AI and
        <br className="hidden xl:block" /> lifecycle controls throughout.
      </>
    ),
    owner: "Governance owners",
    evidenceLabel: "Leadership & Governance",
    href: "/leadership-and-governance",
    hasConnector: false,
  },
];

export default function OperatingModelSection() {
  return (
    <section
      id="operating-model"
      className="relative w-full overflow-hidden bg-[#063235] py-[50px] scroll-mt-[150px]"
    >
      <img
        src="/technology-strategy/operating-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="max-w-[760px] flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#A9C4C2]">
            Operating model
          </p>
          <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47px]">
            Build. Integrate. Govern.
          </h2>
          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[28px] text-[#A9C4C2]">
            Three parts, each with an accountable owner and a place to find
            evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#7FF0DD]/25 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <article
              key={step.num}
              className={`relative flex flex-col gap-[6.9px] bg-white/[0.03] px-[26px] py-[30px] sm:px-[30px] sm:py-[34px] ${
                index > 0
                  ? "border-t border-[#7FF0DD]/20 lg:border-l lg:border-t-0"
                  : ""
              }`}
            >
              <span
                className="font-plus-jakarta text-[64px] font-extrabold leading-none tracking-[-0.04em] text-transparent"
                style={{ WebkitTextStroke: "1.5px #2FE0C8" }}
              >
                {step.num}
              </span>

              <h3 className="pt-[11.5px] font-plus-jakarta text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                {step.title}
              </h3>

              <p className="pb-[14px] font-poppins text-[15px] font-normal leading-[1.65] text-[#A9C4C2]">
                {step.description}
              </p>

              <div className="flex flex-col gap-[6px] border-t border-dashed border-[#7FF0DD]/25 pt-[22px]">
                <span className="font-poppins text-[11px] font-normal uppercase leading-[1.65] tracking-[0.14em] text-[#8FB0AD]">
                  Accountable owner
                </span>
                <span className="pb-[6px] font-poppins text-[13.5px] font-normal leading-[22.28px] text-white">
                  {step.owner}
                </span>

                <span className="font-poppins text-[11px] font-normal uppercase leading-[1.65] tracking-[0.14em] text-[#8FB0AD]">
                  Evidence
                </span>
                <Link
                  href={step.href}
                  className="inline-flex w-fit items-center gap-[8px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#2FE0C8] hover:opacity-80 transition-opacity"
                >
                  <span>{step.evidenceLabel}</span>
                  <img
                    src="/technology-strategy/icon-arrow-right-mint-sm.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </Link>
              </div>

              {step.hasConnector && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:flex absolute -right-[14px] top-[194px] z-20 h-[28px] w-[28px] items-center justify-center rounded-full bg-[#2FE0C8]"
                >
                  <img
                    src="/technology-strategy/icon-step-chevron.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
