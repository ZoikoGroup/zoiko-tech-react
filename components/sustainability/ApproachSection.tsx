import Image from "next/image";
import Link from "next/link";

const governanceRows = [
  {
    title: "Topic selection",
    description: (
      <>
        Priorities are identified through a defined process,
        <br className="hidden sm:inline" /> not by default.
      </>
    ),
  },
  {
    title: "Ownership",
    description: "Each topic has an accountable owner role.",
  },
  {
    title: "Evidence",
    description: (
      <>
        Every published figure carries scope, period and
        <br className="hidden sm:inline" /> source.
      </>
    ),
  },
  {
    title: "Commitments vs results",
    description: "Targets are labelled separately from performance.",
  },
  {
    title: "Review",
    description: (
      <>
        Statements are reviewed and versioned before
        <br className="hidden sm:inline" /> release.
      </>
    ),
  },
] as const;

const cardTypes = [
  { label: "Metric", icon: "/sustainability/icon-card-metric.svg" },
  { label: "Target", icon: "/sustainability/icon-card-target.svg" },
  { label: "Policy", icon: "/sustainability/icon-card-policy.svg" },
  { label: "Methodology", icon: "/sustainability/icon-card-methodology.svg" },
] as const;

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="w-full scroll-mt-24 bg-white px-5 sm:px-8 lg:px-[100px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[9.1px] py-[50px] lg:px-[32px]">
        <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
          Our approach
        </span>

        <h2 className="max-w-[760px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[38px] lg:text-[44px]">
          Govern first. Measure carefully.
          <br />
          Publish what’s proven.
        </h2>

        <div className="grid grid-cols-1 items-start gap-10 pt-[28.9px] lg:grid-cols-[560px_560px] lg:justify-between">
          {/* Left column */}
          <div className="flex max-w-[560px] flex-col gap-[16px] pt-[2px]">
            <p className="font-poppins text-[17px] font-normal leading-[1.75] text-[#2A3D40] sm:text-[18px]">
              Zoiko Tech treats sustainability and impact as
              <br className="hidden lg:inline" /> governance questions first:
              which topics matter, who
              <br className="hidden lg:inline" /> owns them, and how evidence is
              checked before
              <br className="hidden lg:inline" /> anything is published.
            </p>

            <p className="font-poppins text-[17px] font-normal leading-[1.75] text-[#2A3D40] sm:text-[18px]">
              Commitments and current performance are kept apart.
              <br className="hidden lg:inline" /> Where we haven’t published data,
              this page says so rather
              <br className="hidden lg:inline" /> than filling the gap.
            </p>

            <div className="pt-[4px]">
              <Link
                href="/leadership-and-governance"
                className="inline-flex items-center gap-[8px] font-poppins text-[15px] font-semibold leading-[1.75] text-[#1E6E73] hover:underline"
              >
                <span>Leadership &amp; Governance</span>
                <Image
                  src="/sustainability/icon-arrow-right-teal.svg"
                  alt=""
                  width={16}
                  height={16}
                />
              </Link>
            </div>
          </div>

          {/* Right table */}
          <div className="w-full max-w-[560px] border-t-[2px] border-[#012226]">
            <div className="pb-[11px] pt-[2px]">
              <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                How priorities are governed
              </span>
            </div>

            <div className="flex flex-col">
              {governanceRows.map((row) => (
                <div
                  key={row.title}
                  className="grid grid-cols-1 border-b border-[#D5E8E6] sm:grid-cols-[190.39px_minmax(0,1fr)]"
                >
                  <div className="pb-[4px] pt-[16.5px] pr-[12px] font-plus-jakarta text-[15px] font-bold text-[#0B1F22] sm:py-[16.5px]">
                    {row.title}
                  </div>
                  <div className="pb-[16px] pt-0 font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A] sm:py-[16px]">
                    {row.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Evidence card types pill strip (#1588:8038) */}
        <div className="mt-[20px] flex flex-wrap items-center gap-[18px] rounded-[12px] bg-[#EEFAF8] px-[18px] py-[14px]">
          {cardTypes.map((card) => (
            <div key={card.label} className="flex items-center gap-[8px]">
              <Image src={card.icon} alt="" width={18} height={18} />
              <span className="font-poppins text-[13.5px] font-semibold leading-[22.28px] text-[#0B1F22]">
                {card.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
