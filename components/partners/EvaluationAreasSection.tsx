import Image from "next/image";
import Link from "next/link";

const HEXAGONS = [
  {
    title: "Capability",
    icon: "/partners/icon-eval-capability.svg",
    bg: "#1E6E73",
    textColor: "#FFFFFF",
    left: "13.6px",
    top: "44.63px",
  },
  {
    title: "Customer &\nmarket fit",
    icon: "/partners/icon-eval-market.svg",
    bg: "#012226",
    textColor: "#FFFFFF",
    left: "346.39px",
    top: "44.63px",
  },
  {
    title: "Strategic\nalignment",
    icon: "/partners/icon-eval-strategic.svg",
    bg: "#2FE0C8",
    textColor: "#001415",
    left: "180px",
    top: "144px",
  },
  {
    title: "Technical\nreadiness",
    icon: "/partners/icon-eval-technical.svg",
    bg: "#1E6E73",
    textColor: "#FFFFFF",
    left: "13.6px",
    top: "243.36px",
  },
  {
    title: "Compliance &\nsecurity",
    icon: "/partners/icon-eval-compliance.svg",
    bg: "#012226",
    textColor: "#FFFFFF",
    left: "346.39px",
    top: "243.36px",
  },
  {
    title: "Operational\nreadiness",
    icon: "/partners/icon-eval-operational.svg",
    bg: "#1E6E73",
    textColor: "#FFFFFF",
    left: "180px",
    top: "342.72px",
  },
];

const EVALUATION_ITEMS = [
  {
    title: "Capability",
    description: "What your organization does well.",
  },
  {
    title: "Customer & market fit",
    description: "Who you serve and where.",
  },
  {
    title: "Technical readiness",
    description: "How ready you are to integrate or build.",
  },
  {
    title: "Compliance & security",
    description: "How you handle obligations and protect data.",
  },
  {
    title: "Operational readiness",
    description: "Your ability to support the collaboration.",
  },
  {
    title: "Strategic alignment",
    description: "How our goals fit together.",
  },
];

const HEX_CLIP = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";

export default function EvaluationAreasSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[50px] px-6 sm:px-[32px]">
        {/* Top 2-column hex cluster + list */}
        <div className="grid grid-cols-1 items-center gap-[48px] lg:min-h-[673.42px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.10fr)]">
          {/* Left: Hexagon cluster (520x528 on desktop) */}
          <div className="hidden sm:flex justify-center">
            <div className="relative h-[528px] w-[520px] shrink-0">
              {HEXAGONS.map((hex) => (
                <div
                  key={hex.title}
                  style={{
                    left: hex.left,
                    top: hex.top,
                    backgroundColor: hex.bg,
                    clipPath: HEX_CLIP,
                    color: hex.textColor,
                  }}
                  className="absolute flex h-[184px] w-[160px] flex-col items-center justify-center gap-[5.25px] p-[16px] text-center"
                >
                  <Image
                    src={hex.icon}
                    alt=""
                    width={28}
                    height={28}
                    className="shrink-0"
                  />
                  <span className="whitespace-pre-line font-plus-jakarta text-[14px] font-bold leading-[1.25]">
                    {hex.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile compact hexagon grid */}
          <div className="grid grid-cols-2 gap-3 sm:hidden">
            {HEXAGONS.map((hex) => (
              <div
                key={hex.title}
                style={{ backgroundColor: hex.bg, color: hex.textColor }}
                className="flex flex-col items-center justify-center gap-2 rounded-[16px] p-4 text-center"
              >
                <Image
                  src={hex.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="shrink-0"
                />
                <span className="whitespace-pre-line font-plus-jakarta text-[13.5px] font-bold leading-[1.25]">
                  {hex.title}
                </span>
              </div>
            ))}
          </div>

          {/* Right: Six areas list */}
          <div className="flex flex-col gap-[9px]">
            <span className="pb-[1px] font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
              What Zoiko evaluates
            </span>
            <h2 className="pb-[0.8px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
              Six areas we look at together
            </h2>

            <ol className="flex flex-col gap-[12px] pt-[13px]">
              {EVALUATION_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-stretch gap-[14px] border-b border-dashed border-[#D5E8E6] py-[16px]"
                >
                  <span aria-hidden="true" className="w-[40px] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-plus-jakarta text-[18px] font-bold text-[#51666A]">
                      {item.title}
                    </h3>
                    <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="pt-[6px] font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
              These are areas we discuss — not a checklist that guarantees
              approval.
            </p>
          </div>
        </div>

        {/* Bottom dashed technology banner */}
        <div className="flex flex-col items-start gap-[24px] rounded-[24px] border-2 border-dashed border-[#9FC4BF] bg-white px-[24px] py-[28px] sm:px-[34px] sm:py-[30px] lg:flex-row lg:items-center">
          <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[18px] bg-[#DDF4F2]">
            <Image
              src="/partners/icon-explore-tech.svg"
              alt=""
              width={30}
              height={30}
              className="shrink-0"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="font-plus-jakarta text-[21px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              Explore the technology behind our partnerships
            </h3>
            <p className="mt-[4px] font-poppins text-[15px] font-normal leading-[1.65] text-[#51666A]">
              We only name partners and integrations once they’re approved for
              public listing. Until then, see the capabilities you’d be working
              with.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-[10px] lg:w-[192px]">
            <Link
              href="/technology-strategy"
              className="inline-flex items-center justify-between gap-[8px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
            >
              <span>Technology Strategy</span>
              <Image
                src="/partners/icon-arrow-right-teal.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </Link>

            <Link
              href="/developer-portal"
              className="inline-flex items-center justify-between gap-[8px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
            >
              <span>Developer Platform</span>
              <Image
                src="/partners/icon-arrow-right-teal.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
