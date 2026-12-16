import Image from "next/image";
import Link from "next/link";

export default function TrustAndCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#062628] py-[64px] text-white">
      {/* Topographic contour overlay */}
      <Image
        src="/partners/dark-pattern-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover opacity-55 mix-blend-screen"
      />

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-[46px] px-6 sm:px-[32px]">
        {/* Top 3-column Trust & Privacy bar */}
        <div className="grid grid-cols-1 divide-y divide-[#7FF0DD]/20 rounded-[22px] border border-[#7FF0DD]/25 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {/* Partner fraud awareness */}
          <div className="flex items-start gap-[14px] p-[26px]">
            <Image
              src="/partners/icon-trust-fraud.svg"
              alt=""
              width={26}
              height={26}
              className="mt-[2px] shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-plus-jakarta text-[17px] font-bold text-white">
                Partner fraud awareness
              </h3>
              <p className="mt-[2px] font-poppins text-[14px] font-normal leading-[1.65] text-[#A9C4C2]">
                Be cautious of anyone offering paid
                <br className="hidden xl:block" /> “partner status” or asking for
                fees. Report it
                <br className="hidden xl:block" /> through{" "}
                <Link
                  href="/contact-us"
                  className="text-[#2FE0C8] underline underline-offset-2 hover:opacity-80"
                >
                  Contact Us
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Privacy */}
          <div className="flex items-start gap-[14px] p-[26px]">
            <Image
              src="/partners/icon-trust-privacy.svg"
              alt=""
              width={26}
              height={26}
              className="mt-[2px] shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-plus-jakarta text-[17px] font-bold text-white">
                Privacy
              </h3>
              <p className="mt-[2px] font-poppins text-[14px] font-normal leading-[1.65] text-[#A9C4C2]">
                Read the{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#2FE0C8] underline underline-offset-2 hover:opacity-80"
                >
                  partner privacy notice
                </Link>{" "}
                before
                <br className="hidden xl:block" /> submitting.
              </p>
            </div>
          </div>

          {/* Security issues */}
          <div className="flex items-start gap-[14px] p-[26px]">
            <Image
              src="/partners/icon-trust-security.svg"
              alt=""
              width={26}
              height={26}
              className="mt-[2px] shrink-0"
            />
            <div className="min-w-0">
              <h3 className="font-plus-jakarta text-[17px] font-bold text-white">
                Security issues
              </h3>
              <p className="mt-[2px] font-poppins text-[14px] font-normal leading-[1.65] text-[#A9C4C2]">
                Use{" "}
                <Link
                  href="/responsible-disclosure"
                  className="text-[#2FE0C8] underline underline-offset-2 hover:opacity-80"
                >
                  Responsible Disclosure
                </Link>{" "}
                — not this
                <br className="hidden xl:block" /> form.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div
          className="relative grid grid-cols-1 items-center gap-[40px] overflow-hidden rounded-[30px] p-[32px] sm:p-[56px] lg:min-h-[264.38px] lg:grid-cols-[minmax(0,1.20fr)_minmax(0,1fr)]"
          style={{
            background:
              "linear-gradient(167deg, rgba(30, 110, 115, 1) 0%, rgba(11, 79, 83, 1) 100%)",
          }}
        >
          {/* Decorative ring matching Figma (#1588:6733) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[80px] right-[-80px] h-[380px] w-[380px] rounded-full border-[40px] border-[#7FF0DD]/[0.12] lg:left-[876px] lg:right-auto"
          />

          <div className="relative z-10 flex flex-col gap-[9.2px]">
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[40px]">
              Let’s explore what we could
              <br />
              build together.
            </h2>
            <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#CFE7E4]">
              Choose a path, or reach us through Contact Us for non-partner
              <br className="hidden sm:block" /> enquiries.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-[12px] lg:justify-end">
            <a
              href="#partner-interest"
              className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5ce8d4]"
            >
              <span>Express interest</span>
              <Image
                src="/partners/icon-arrow-right-dark.svg"
                alt=""
                width={17}
                height={17}
                className="shrink-0"
              />
            </a>

            <Link
              href="/contact-us"
              className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-white/80 bg-transparent px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:border-[#2FE0C8] hover:bg-white/[0.08]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
