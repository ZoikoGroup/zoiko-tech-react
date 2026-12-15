import Image from "next/image";
import Link from "next/link";

const boundaryPoints = [
  <>
    Zoiko Tech provides technology across parts of the group — not every
    <br className="hidden lg:block" /> Zoiko company or service.
  </>,
  <>
    A product carrying the Zoiko name isn’t necessarily operated by Zoiko
    <br className="hidden lg:block" /> Tech; each company operates its own
    services.
  </>,
  <>
    For questions about a specific Zoiko service, contact the company that
    <br className="hidden lg:block" /> provides it.
  </>,
];

export default function ZoikoEcosystem() {
  return (
    <section
      id="zoiko-ecosystem"
      className="relative w-full overflow-hidden bg-[#03292C] py-[50px]"
    >
      {/* Mask vertical stripe overlay */}
      <img
        src="/about-zoiko-tech/ecosystem-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[501px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px]">
          {/* Left column */}
          <div className="flex flex-col gap-[10.9px]">
            <span className="pb-[1px] font-poppins text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              Zoiko ecosystem
            </span>

            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[40px]">
              <span className="lg:whitespace-nowrap">
                Part of Zoiko Group — with clear
              </span>
              <br className="hidden sm:block" /> boundaries
            </h2>

            <div className="mt-[5.1px] border-l-[3px] border-[#2FE0C8] pl-[18px]">
              <p className="font-plus-jakarta text-[19px] font-semibold leading-[1.5] text-white sm:text-[21px]">
                Zoiko Tech is a Zoiko Group company and acts as a
                <br className="hidden lg:block" /> technology engine across
                parts of the wider group
                <br className="hidden lg:block" /> ecosystem.
              </p>
            </div>

            <ul className="flex flex-col gap-[12px] pt-[11.1px]">
              {boundaryPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-[12px]">
                  <Image
                    src="/about-zoiko-tech/icon-check-circle.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[3px] shrink-0"
                  />
                  <span className="font-poppins text-[15px] font-normal leading-[1.65] text-[#C4D9D7]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-[16px] pt-[17.1px]">
              <a
                href="https://zoikogroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5CF0DC]"
              >
                <span>Visit Zoiko Group</span>
                <Image
                  src="/about-zoiko-tech/icon-external-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </a>

              <Link
                href="/partners"
                className="inline-flex items-center gap-[7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#2FE0C8] transition-opacity hover:opacity-80"
              >
                <span>Partners</span>
                <Image
                  src="/about-zoiko-tech/icon-arrow-right-mint.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>

          {/* Right column: Ecosystem hierarchy SVG */}
          <div className="flex items-center justify-center">
            <Image
              src="/about-zoiko-tech/ecosystem-diagram.svg"
              alt="Zoiko Group ecosystem hierarchy diagram showing Zoiko Tech as a technology engine"
              width={513}
              height={440}
              className="h-auto w-full max-w-[513px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
