import Image from "next/image";
import Link from "next/link";
import { PARTNER_PATHS, type PartnerPathId } from "./pathsData";

interface PartnerPathsSectionProps {
  activePath: PartnerPathId;
  onExpressInterest: (id: PartnerPathId) => void;
}

export default function PartnerPathsSection({
  activePath,
  onExpressInterest,
}: PartnerPathsSectionProps) {
  const current =
    PARTNER_PATHS.find((item) => item.id === activePath) ?? PARTNER_PATHS[0];

  return (
    <section id="partner-paths" className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[40px] px-6 sm:px-[32px]">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-x-[116px] gap-y-[24px]">
          <div className="flex flex-col gap-[10px]">
            <span className="pb-[1px] font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
              Partner paths
            </span>
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[42px]">
              Find the path that fits your
              <br />
              organization
            </h2>
          </div>

          <p className="max-w-[420px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A]">
            Each path explains who it’s for, the kind of
            <br className="hidden sm:block" /> collaboration involved and what to
            prepare.
          </p>
        </div>

        {/* Featured Path Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#D5E8E6] bg-white shadow-[0px_30px_70px_0px_rgba(1,34,38,0.08)] lg:min-h-[442px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.10fr)]">
          {/* Left photo column */}
          <div
            className="relative min-h-[280px] w-full lg:h-full"
            style={{
              background:
                "linear-gradient(156deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.8) 100%)",
              }}
            />

            <div className="absolute bottom-[24px] left-[24px] right-[24px] z-10 flex flex-col items-start gap-[10px] pt-[1px]">
              <span className="inline-flex items-center rounded-full bg-[#2FE0C8] px-[10px] pt-[5px] pb-[6px] font-poppins text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-[#001415]">
                PARTNER PATH
              </span>
              <h3 className="font-plus-jakarta text-[26px] font-extrabold leading-tight text-white sm:text-[30px]">
                {current.title}
              </h3>
            </div>
          </div>

          {/* Right details column */}
          <div className="flex flex-col justify-between gap-[22px] p-[28px] sm:px-[38px] sm:pt-[36px] sm:pb-[45.29px]">
            <div className="flex flex-col gap-[22px]">
              <p className="font-poppins text-[16.5px] font-normal leading-[27.23px] text-[#51666A]">
                {current.summary}
              </p>

              <dl className="flex flex-col">
                <div className="flex flex-col gap-[6px] border-t border-[#D5E8E6] pt-[12.88px] pb-[14px] sm:flex-row sm:items-start sm:gap-[16px]">
                  <dt className="shrink-0 font-poppins text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0E7C71] sm:w-[150px]">
                    Who it’s for
                  </dt>
                  <dd className="whitespace-pre-line font-poppins text-[15px] font-normal leading-[1.65] text-[#0B1F22]">
                    {current.whoItsFor}
                  </dd>
                </div>

                <div className="flex flex-col gap-[6px] border-t border-[#D5E8E6] pt-[12.88px] pb-[14px] sm:flex-row sm:items-start sm:gap-[16px]">
                  <dt className="shrink-0 font-poppins text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0E7C71] sm:w-[150px]">
                    Collaboration
                  </dt>
                  <dd className="whitespace-pre-line font-poppins text-[15px] font-normal leading-[1.65] text-[#0B1F22]">
                    {current.collaboration}
                  </dd>
                </div>

                <div className="flex flex-col gap-[6px] border-t border-[#D5E8E6] pt-[12.88px] pb-[14px] sm:flex-row sm:items-start sm:gap-[16px]">
                  <dt className="shrink-0 font-poppins text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0E7C71] sm:w-[150px]">
                    What to prepare
                  </dt>
                  <dd className="whitespace-pre-line font-poppins text-[15px] font-normal leading-[1.65] text-[#0B1F22]">
                    {current.whatToPrepare}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap items-center gap-[14px] pt-[2px]">
              <a
                href="#partner-interest"
                onClick={() => onExpressInterest(current.id)}
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Express interest</span>
                <Image
                  src="/partners/icon-arrow-right-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </a>

              <Link
                href={current.secondaryLinkHref}
                className="inline-flex items-center gap-[8px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
              >
                <span>{current.secondaryLinkLabel}</span>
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
      </div>
    </section>
  );
}
