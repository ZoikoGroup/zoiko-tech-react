import Link from "next/link";

export default function SupportAndSafetySection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="border-t border-[#D5E8E6] py-[64px] lg:py-[88px] flex flex-col gap-10 lg:flex-row lg:gap-[56px]">
          {/* Left numbered column */}
          <div className="w-full lg:w-[300px] lg:shrink-0 flex flex-col gap-[9.3px]">
            <img
              src="/careers/num-04.svg"
              alt="04"
              width={152}
              height={97}
              className="shrink-0"
            />
            <h2 className="pt-[12.09px] font-plus-jakarta text-[34px] font-bold leading-[38px] tracking-[-0.025em] text-[#0B1F22]">
              Support &amp; safety
            </h2>
            <p className="font-poppins text-[15.5px] font-normal leading-[25.58px] text-[#51666A]">
              Help when you need it, and how to
              <br className="hidden lg:block" /> stay safe.
            </p>
          </div>

          {/* Right split card */}
          <div className="min-w-0 flex-1 grid grid-cols-1 overflow-hidden rounded-[26px] md:grid-cols-2">
            {/* Recruitment accommodations */}
            <div className="flex flex-col justify-between gap-[9.1px] bg-[#012226] p-[28px] sm:p-[36px]">
              <div className="flex flex-col gap-[9.1px]">
                <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[16px] bg-[#2FE0C8]/[0.16]">
                  <img
                    src="/careers/icon-support-accomm.svg"
                    alt=""
                    width={28}
                    height={28}
                    className="shrink-0"
                  />
                </div>

                <h3 className="pt-[8.34px] font-plus-jakarta text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                  Recruitment
                  <br />
                  accommodations
                </h3>

                <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#A9C4C2]">
                  Need adjustments to apply or interview?
                  <br className="hidden xl:block" /> Request them through our
                  dedicated
                  <br className="hidden xl:block" /> route. Requests are handled
                  separately
                  <br className="hidden xl:block" /> from decisions about your
                  application.
                </p>

                <Link
                  href="/contact-us"
                  className="inline-flex w-fit items-center gap-[8px] pt-[5.91px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#2FE0C8] transition-opacity hover:opacity-80"
                >
                  <span>Request recruitment support</span>
                  <img
                    src="/careers/icon-arrow-right-mint.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </Link>
              </div>

              <p className="pt-[14px] font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#E6F2F1]/85">
                See the{" "}
                <Link
                  href="/privacy-policy"
                  className="font-semibold text-[#2FE0C8] hover:underline"
                >
                  candidate privacy notice
                </Link>{" "}
                for how your
                <br className="hidden xl:block" /> information is used.
              </p>
            </div>

            {/* Recruitment fraud awareness */}
            <div className="flex flex-col gap-[9.3px] bg-[#FFF3DC] p-[28px] sm:p-[36px]">
              <div className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-[16px] bg-[#8A5A07]">
                <img
                  src="/careers/icon-support-fraud.svg"
                  alt=""
                  width={28}
                  height={28}
                  className="shrink-0"
                />
              </div>

              <h3 className="pt-[8.7px] font-plus-jakarta text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                Recruitment fraud awareness
              </h3>

              <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#5E4A1E]">
                Only apply through links on this page. Be
                <br className="hidden xl:block" /> cautious of anyone who asks
                for
                <br className="hidden xl:block" /> payment, bank details or ID
                documents to
                <br className="hidden xl:block" /> start an application, or who
                contacts you
                <br className="hidden xl:block" /> from an unofficial address.
              </p>

              <Link
                href="/contact-us"
                className="inline-flex w-fit items-center gap-[8px] pt-[5.7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#7A5408] transition-opacity hover:opacity-80"
              >
                <span>Report a suspicious message</span>
                <img
                  src="/careers/icon-arrow-right-amber.svg"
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
