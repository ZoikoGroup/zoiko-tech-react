import Image from "next/image";
import Link from "next/link";

const safetyBadges = [
  "No passwords",
  "No tokens or keys",
  "No personal data",
] as const;

export function HeroSection() {
  return (
    <div className="relative w-full">
      {/* Main Hero Section (#1774:15093) */}
      <section
        className="relative w-full overflow-hidden border-b-[0.8px] border-[#D5E8E6] pt-3 lg:min-h-[599px]"
        style={{
          background:
            "linear-gradient(to bottom right, rgba(255, 255, 255, 1) 0%, rgba(242, 250, 248, 1) 25%, rgba(172, 255, 238, 1) 79%)",
        }}
      >
        {/* Subtle Gradient Tint Layer (#1774:15094) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(91deg, rgba(15, 66, 72, 0) 60%, rgba(15, 66, 72, 0.2) 72%)",
          }}
          aria-hidden="true"
        />

        {/* Topographic Pattern Layer (#1774:15093, NORMAL blend on top of gradient) */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <Image
            src="/responsible-disclosure/rd-hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Hero Container (#1774:15095) */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-9 pb-[84px] pt-8 lg:min-h-[557px] lg:grid-cols-[570px_570px] lg:pb-[60px] lg:pt-8">
            {/* Left Content (#1774:15110) */}
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <Image
                  src="/responsible-disclosure/rd-hero-eyebrow-icon.svg"
                  alt=""
                  width={16}
                  height={16}
                  aria-hidden="true"
                />
                <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.2em] text-[#B3412F]">
                  Trust &amp; Security
                </span>
              </div>

              <h1 className="pt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[44px] font-extrabold leading-[1.04] tracking-[-0.045em] text-[#012226] sm:text-[58px] lg:text-[68px] lg:leading-[69.36px]">
                Responsible Disclosure
              </h1>

              <p className="mt-4 max-w-[520px] font-[family-name:var(--font-poppins)] text-[17px] leading-[1.65] text-[#2B3D40] sm:text-[19px] sm:leading-[31.35px]">
                Help us address potential security vulnerabilities by following
                our responsible disclosure guidance.
              </p>

              {/* Hero CTAs (#1774:15123) */}
              <div className="flex flex-wrap items-stretch gap-3 pt-[26px]">
                <Link
                  href="#submission-route"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#17585C]"
                >
                  <span>Report a vulnerability</span>
                  <Image
                    src="/responsible-disclosure/rd-arrow-right-17.svg"
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="#reporting-guidelines"
                  className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-[#1E6E73] bg-white px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#1E6E73] transition hover:bg-[#F4FCFB]"
                >
                  Review reporting guidelines
                </Link>
              </div>

              {/* Policy Scope Note (#1774:15131) */}
              <div className="flex max-w-[520px] items-start gap-2 pt-[18px]">
                <Image
                  src="/responsible-disclosure/rd-info-18.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#51666A]">
                  Testing authorization, scope, response commitments, and any
                  legal protections are defined only by the approved published
                  policy.
                </p>
              </div>
            </div>

            {/* Right Isometric Graphic (#1775:16148) */}
            <div className="relative flex items-center justify-center lg:h-[508px]">
              <Image
                src="/responsible-disclosure/rd-hero-graphic.webp"
                alt="Responsible vulnerability disclosure workflow diagram"
                width={700}
                height={550}
                priority
                className="h-auto w-full max-w-[640px] object-contain lg:max-w-[700px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Safety Notice Card (#1774:15185) */}
      <div className="relative z-20 mx-auto -mt-[46px] w-full max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-4 rounded-[22px] border-[1.6px] border-[#E7A493] bg-[#FFF3EF] px-6 py-5 shadow-[0_20px_44px_0_rgba(179,65,47,0.12)] sm:px-7 sm:py-6 lg:grid-cols-[56px_minmax(0,1fr)_auto] lg:gap-[22px]">
          <div className="grid h-[56px] w-[56px] place-items-center rounded-[16px] bg-[#B3412F]">
            <Image
              src="/responsible-disclosure/rd-notice-shield.svg"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col">
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-[#7E2A1D]">
              Before you report
            </h2>
            <p className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#7E2A1D]">
              Do not include passwords, access tokens, or personal data in an
              initial report.
            </p>
          </div>

          <ul className="flex flex-wrap items-center gap-2">
            {safetyBadges.map((badge) => (
              <li
                key={badge}
                className="rounded-[8px] border-[0.8px] border-[#E7A493] bg-white px-[10px] py-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold leading-[20.63px] text-[#7E2A1D]"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
