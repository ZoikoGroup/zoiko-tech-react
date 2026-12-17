import Link from "next/link";

export default function WhereAndHowSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="border-t border-[#D5E8E6] py-[64px] lg:py-[88px] flex flex-col gap-10 lg:flex-row lg:gap-[56px]">
          {/* Left numbered column */}
          <div className="w-full lg:w-[300px] lg:shrink-0 flex flex-col gap-[9.3px]">
            <img
              src="/careers/num-02.svg"
              alt="02"
              width={142}
              height={97}
              className="shrink-0"
            />
            <h2 className="pt-[12.09px] font-plus-jakarta text-[34px] font-bold leading-[38px] tracking-[-0.025em] text-[#0B1F22]">
              Where &amp; how
            </h2>
            <p className="font-poppins text-[15.5px] font-normal leading-[25.58px] text-[#51666A]">
              Every listing states its own location,
              <br className="hidden lg:block" /> arrangement and employment
              type.
            </p>
          </div>

          {/* Right column */}
          <div className="min-w-0 flex-1 flex flex-col gap-[18px]">
            <div className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-[#012226] md:grid-cols-3">
              {/* On-site */}
              <div className="flex flex-col gap-[5px] bg-[#012226] px-[24px] py-[28px]">
                <img
                  src="/careers/icon-work-onsite.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="shrink-0"
                />
                <h3 className="pt-[15.39px] font-plus-jakarta text-[22px] font-bold text-white">
                  On-site
                </h3>
                <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-white/85">
                  Based at a named Zoiko Tech
                  <br className="hidden xl:block" /> location.
                </p>
              </div>

              {/* Hybrid */}
              <div
                className="flex flex-col gap-[5px] border-t border-[#012226] px-[24px] py-[28px] md:border-l md:border-t-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(145deg, #F1FAF8 0px, #F1FAF8 12px, #E2F4F1 12px, #E2F4F1 24px)",
                }}
              >
                <img
                  src="/careers/icon-work-hybrid.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="shrink-0"
                />
                <h3 className="pt-[15.39px] font-plus-jakarta text-[22px] font-bold text-[#0B1F22]">
                  Hybrid
                </h3>
                <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#0B1F22]/85">
                  A mix of office and remote, as
                  <br className="hidden xl:block" /> stated in the role.
                </p>
              </div>

              {/* Remote */}
              <div className="flex flex-col gap-[5px] border-t border-[#012226] bg-[#DDF4F2] px-[24px] py-[28px] md:border-l md:border-t-0">
                <img
                  src="/careers/icon-work-remote.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="shrink-0"
                />
                <h3 className="pt-[15.39px] font-plus-jakarta text-[22px] font-bold text-[#0B1F22]">
                  Remote
                </h3>
                <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#0B1F22]/85">
                  Within the eligible geography
                  <br className="hidden xl:block" /> the role lists.
                </p>
              </div>
            </div>

            {/* Info banner */}
            <div className="flex items-start gap-[10px] rounded-[14px] bg-[#EEFAF8] px-[18px] py-[16px]">
              <img
                src="/careers/icon-info-teal.svg"
                alt=""
                width={20}
                height={20}
                className="mt-[2px] shrink-0"
              />
              <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#0B1F22]">
                Having an office somewhere doesn’t mean we’re hiring there. See{" "}
                <Link
                  href="/global-vision"
                  className="font-semibold text-[#1E6E73] hover:underline"
                >
                  Global Presence
                </Link>{" "}
                for verified
                <br className="hidden lg:block" /> locations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
