import Image from "next/image";
import Link from "next/link";

const accountabilitySteps = [
  { num: "1", label: "Corporate leadership", indent: "pl-0", tall: false },
  { num: "2", label: "Functional ownership", indent: "pl-[14px]", tall: false },
  { num: "3", label: "Delivery teams", indent: "pl-[28px]", tall: false },
  {
    num: "4",
    label: (
      <>
        Review &amp;
        <br />
        assurance
      </>
    ),
    indent: "pl-[42px]",
    tall: true,
  },
];

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden pb-16 lg:h-[706px] lg:pb-[88px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(238, 250, 248, 1) 0%, rgba(221, 244, 242, 1) 100%)",
      }}
    >
      {/* Top-right soft radial mint glow (full-bleed so edges never clip) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(504px 494px at 75% 40%, rgba(47, 224, 200, 0.25) 0%, rgba(47, 224, 200, 0) 100%)",
        }}
      />

      {/* Topographic contour overlay above base gradient */}
      <Image
        src="/leadership-and-governance/hero-pattern-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 pt-[26px] sm:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-10 pt-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px] lg:pt-[48px]">
          {/* Left column */}
          <div className="flex flex-col gap-[13.4px] pt-2 lg:pt-[20px]">
            <div className="flex flex-col gap-[20px] pt-[11px]">
              <div className="inline-flex self-start rounded-full border border-[#A8DDD6] bg-white px-[14px] pb-[7px] pt-[6px]">
                <span className="font-poppins text-[11.5px] font-semibold uppercase leading-none tracking-[0.16em] text-[#17585C]">
                  Leadership &amp; Governance
                </span>
              </div>

              <h1 className="font-plus-jakarta text-[38px] font-extrabold leading-[1.04] tracking-[-0.0143em] text-[#012226] sm:text-[48px] lg:text-[56px]">
                <span className="lg:whitespace-nowrap">Accountable</span>
                <br />
                <span className="lg:whitespace-nowrap">
                  leadership. <span className="text-[#1E6E73]">Governed</span>
                </span>
                <br />
                <span className="text-[#1E6E73]">decisions.</span>
              </h1>
            </div>

            <p className="max-w-[560px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A] sm:text-[18px]">
              <span className="lg:whitespace-nowrap">
                A public view of verified leadership, governance
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                responsibilities and the principles used to govern technology
              </span>
              <br className="hidden lg:block" /> and corporate decisions.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-stretch gap-[14px] pt-[16.6px]">
              <Link
                href="/strategy"
                className="inline-flex items-center justify-center gap-[10px] rounded-[10px] border border-transparent bg-[#1E6E73] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Explore Technology Strategy</span>
                <Image
                  src="/leadership-and-governance/icon-arrow-right-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </Link>

              <Link
                href="/trust-center"
                className="inline-flex items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
              >
                Visit Trust Center
              </Link>
            </div>

            {/* Metadata pills */}
            <div className="flex flex-wrap items-stretch gap-[10px] pt-[12.6px]">
              <div className="inline-flex items-center gap-[8px] rounded-full border border-[#D5E8E6] bg-white px-[14px] py-[8px]">
                <Image
                  src="/leadership-and-governance/icon-version.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                  Content version
                </span>
                <span className="font-poppins text-[13px] font-semibold leading-[1.65] text-[#0B1F22]">
                  V2.0 · draft for approval
                </span>
              </div>

              <div className="inline-flex items-center gap-[8px] rounded-full border border-[#D5E8E6] bg-white px-[14px] py-[8px]">
                <Image
                  src="/leadership-and-governance/icon-approved.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                  Approved records only
                </span>
              </div>
            </div>
          </div>

          {/* Right visual composition */}
          <div className="relative mx-auto h-[480px] w-full max-w-[532px] sm:h-[540px] lg:h-[560px]">
            {/* Arched building photo */}
            <div
              className="absolute right-0 top-0 h-full w-[76%] overflow-hidden rounded-b-[28px] rounded-t-[999px] shadow-[0px_40px_80px_0px_rgba(1,34,38,0.25)] sm:w-[404.31px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6, 50, 53, 1) 0%, rgba(1, 34, 38, 1) 100%)",
              }}
            >
              <Image
                src="/leadership-and-governance/hero-building.webp"
                alt="Corporate architecture representing accountable governance"
                fill
                priority
                sizes="(min-width: 1024px) 405px, 76vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.7) 100%)",
                }}
              />
            </div>

            {/* Accountability stepped card */}
            <div className="absolute left-0 top-[56px] z-20 flex w-[250px] flex-col gap-[10px] rounded-[20px] bg-white p-[18px] shadow-[0px_26px_54px_0px_rgba(1,34,38,0.2)] sm:top-[90px] sm:w-[260px]">
              <div className="flex items-center justify-between gap-[8px]">
                <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                  Accountability
                </span>
                <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A9A9C]">
                  Illustrative
                </span>
              </div>

              <ol className="flex flex-col gap-[6px]">
                {accountabilitySteps.map((step) => (
                  <li key={step.num} className={step.indent}>
                    <div
                      className={`flex items-center gap-[10px] rounded-[12px] bg-[#EEFAF8] px-[10px] ${
                        step.tall ? "min-h-[62.53px] py-[8px]" : "h-[44px]"
                      }`}
                    >
                      <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[8px] bg-[#012226] font-poppins text-[11px] font-bold text-[#2FE0C8]">
                        {step.num}
                      </span>
                      <span className="font-poppins text-[13.5px] font-semibold leading-[22.28px] text-[#012226]">
                        {step.label}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Circular seal badge */}
            <div className="absolute bottom-[68px] left-[42px] z-20 h-[108px] w-[108px] sm:left-[95.75px] sm:top-[400px] sm:bottom-auto sm:h-[120px] sm:w-[120px]">
              <Image
                src="/leadership-and-governance/hero-seal-badge.svg"
                alt="Accountable, Governed, Reviewed"
                width={120}
                height={120}
                className="h-full w-full"
              />
            </div>

            {/* Frosted bottom-right record chip */}
            <div className="absolute bottom-[18px] right-[12px] z-20 flex items-center gap-[12px] rounded-[16px] border border-[#7FF0DD]/30 bg-[#001415]/[0.72] px-[16px] py-[14px] backdrop-blur-[10px] sm:bottom-auto sm:left-[220.38px] sm:right-auto sm:top-[458.61px]">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#2FE0C8]">
                <Image
                  src="/leadership-and-governance/icon-calendar-dark.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                />
              </div>
              <div className="flex flex-col gap-[3px]">
                <span className="font-poppins text-[14px] font-semibold leading-none text-white">
                  Every record dated
                </span>
                <span className="font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#A9C4C2]">
                  Effective and review dates shown
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
