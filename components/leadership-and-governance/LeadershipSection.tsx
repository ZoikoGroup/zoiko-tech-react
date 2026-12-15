import Image from "next/image";
import Link from "next/link";

export default function LeadershipSection() {
  return (
    <section id="leadership" className="w-full bg-[#EEFAF8] py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[48px]">
          {/* Left column */}
          <div className="flex flex-col gap-[12px]">
            <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Leadership
            </span>

            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
              Who leads Zoiko Tech
            </h2>

            <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A]">
              Leaders are grouped by governance role. Each
              <br className="hidden lg:block" /> profile shows a verified title,
              remit and effective date.
            </p>
          </div>

          {/* Right dark card */}
          <div className="flex flex-col gap-[22px] rounded-[24px] bg-[#012226] p-[28px] sm:flex-row sm:items-start sm:p-[34px] lg:min-h-[213.63px]">
            <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[18px] bg-[#2FE0C8]/[0.14]">
              <Image
                src="/leadership-and-governance/icon-leadership-lock.svg"
                alt=""
                width={30}
                height={30}
                className="shrink-0"
              />
            </div>

            <div className="flex flex-col gap-[4.8px]">
              <h3 className="font-plus-jakarta text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                Leadership profiles are being approved
              </h3>

              <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#A9C4C2]">
                <span className="lg:whitespace-nowrap">
                  We publish a profile only after the name, title and remit have
                  been
                </span>
                <br className="hidden lg:block" />{" "}
                <span className="lg:whitespace-nowrap">
                  verified. Until then, governance principles and contact routes
                  below
                </span>
                <br className="hidden lg:block" /> remain available.
              </p>

              <div className="flex flex-wrap items-center gap-[18px] pt-[11.2px]">
                <a
                  href="#governance-model"
                  className="inline-flex items-center gap-[7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#2FE0C8] transition-opacity hover:opacity-80"
                >
                  <span>See the governance model</span>
                  <Image
                    src="/leadership-and-governance/icon-arrow-right-mint.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </a>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-[7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#2FE0C8] transition-opacity hover:opacity-80"
                >
                  <span>Contact Us</span>
                  <Image
                    src="/leadership-and-governance/icon-arrow-right-mint.svg"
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
      </div>
    </section>
  );
}
