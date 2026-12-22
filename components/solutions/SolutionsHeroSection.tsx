import Image from "next/image";
import Link from "next/link";

export function SolutionsHeroSection() {
  return (
    <section className="relative w-full overflow-hidden border-b-[0.8px] border-[#D5E8E6] bg-white lg:min-h-[615px]">
      {/* Subtle Topographic Line Background (#1825:4113) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/solutions/sol-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Main Content Container (#1825:4114) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col justify-end px-6 sm:px-8 lg:min-h-[615px]">
        <div
          className="grid grid-cols-1 items-center gap-[44px] py-10 lg:[grid-template-columns:var(--lg-cols)] lg:pb-[60px] lg:pt-[32px]"
          style={
            {
              "--lg-cols": "537.70fr 594.29fr",
            } as React.CSSProperties
          }
        >
          {/* Left Copy Column (#1825:4125) */}
          <div className="flex flex-col items-start">
            <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase leading-[16px] tracking-[0.24em] text-[#1E6E73]">
              Explore solutions
            </p>

            <h1 className="pt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[60px] font-extrabold leading-[1.0] tracking-[-0.055em] sm:text-[78px] lg:text-[96px] lg:leading-[91.2px]">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(1, 34, 38, 1) 0%, rgba(4, 125, 140, 1) 100%)",
                }}
              >
                Solutions
              </span>
            </h1>

            <p className="mt-[20px] max-w-[500px] font-[family-name:var(--font-poppins)] text-[18px] font-normal leading-[1.6] text-[#2B3D40] sm:text-[20px] sm:leading-[33px]">
              Explore solution areas designed around the needs of businesses,
              teams, and customers.
            </p>

            {/* Buttons Row (#1825:4135) */}
            <div className="flex flex-wrap items-center gap-[12px] pt-[28px]">
              <Link
                href="#explore-families"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#16595d]"
              >
                <span>Explore solution areas</span>
                <Image
                  src="/solutions/sol-arrow-right-17-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="#choose-by-challenge"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-[#1E6E73] bg-white px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#1E6E73] transition hover:bg-[#EEFAF8]"
              >
                Start with a challenge
              </Link>
            </div>

            {/* Amber Notice Banner (#1825:4143) */}
            <div className="mt-[22px] flex w-full items-start gap-[12px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
              <Image
                src="/solutions/sol-notice-info.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
                Availability and scope vary by solution area. Family pages appear
                here once published.
              </p>
            </div>
          </div>

          {/* Right Bento Solution Areas Mosaic (#1825:4155) */}
          <div className="relative flex w-full items-center justify-center pt-10 lg:pt-0">
            <div
              className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-6"
              style={{
                gridAutoRows: "minmax(150px, auto)",
              }}
            >
              {/* 1. Technology & SaaS (col-span-3, row-span-2 -> 312px) */}
              <Link
                href="#family-technology"
                className="group relative h-[220px] overflow-hidden rounded-[22px] sm:col-span-3 sm:row-span-2 sm:h-[312px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/solutions/sol-bento-tech.webp"
                  alt="Technology & SaaS"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 292px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 30%, rgba(0, 20, 21, 0.85) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 flex items-center gap-[8px] px-4 py-[14px]">
                  <Image
                    src="/solutions/sol-icon-tech-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-tight text-white">
                    Technology &amp; SaaS
                  </span>
                </div>
              </Link>

              {/* 2. Workforce & Productivity (col-span-3, 150px) */}
              <Link
                href="#family-workforce"
                className="group relative h-[150px] overflow-hidden rounded-[22px] sm:col-span-3"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/solutions/sol-bento-workforce.webp"
                  alt="Workforce & Productivity"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 292px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 30%, rgba(0, 20, 21, 0.85) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 flex items-center gap-[8px] px-4 py-[14px]">
                  <Image
                    src="/solutions/sol-icon-workforce-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-tight text-white">
                    Workforce &amp; Productivity
                  </span>
                </div>
              </Link>

              {/* 3. Business Operations (col-span-2, 150px) */}
              <Link
                href="#family-operations"
                className="group relative h-[150px] overflow-hidden rounded-[22px] sm:col-span-2"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/solutions/sol-bento-ops.webp"
                  alt="Business Operations"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 190px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 30%, rgba(0, 20, 21, 0.85) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 flex items-center gap-[8px] px-4 py-[14px]">
                  <Image
                    src="/solutions/sol-icon-ops-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-[1.2] text-white">
                    Business Operations
                  </span>
                </div>
              </Link>

              {/* 4. Customer & Local Commerce (col-span-1, row-span-2 -> 89px x 312px on desktop, vertical text) */}
              <Link
                href="#family-commerce"
                className="group relative h-[150px] overflow-hidden rounded-[22px] sm:col-span-1 sm:row-span-2 sm:h-[312px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/solutions/sol-bento-commerce.webp"
                  alt="Customer & Local Commerce"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 90px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 30%, rgba(0, 20, 21, 0.85) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 flex items-center gap-[8px] px-4 py-[14px] sm:[writing-mode:vertical-rl] sm:rotate-180 sm:px-[12px] sm:py-[16px]">
                  <Image
                    src="/solutions/sol-icon-commerce-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-none text-white whitespace-nowrap">
                    Customer &amp; Local Commerce
                  </span>
                </div>
              </Link>

              {/* 5. Healthcare & AgeTech (col-span-5, 150px) */}
              <Link
                href="#family-healthcare"
                className="group relative h-[150px] overflow-hidden rounded-[22px] sm:col-span-5"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/solutions/sol-bento-health.webp"
                  alt="Healthcare & AgeTech"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 494px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 30%, rgba(0, 20, 21, 0.85) 100%)",
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 flex items-center gap-[8px] px-4 py-[14px]">
                  <Image
                    src="/solutions/sol-icon-health-white.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-tight text-white">
                    Healthcare &amp; AgeTech
                  </span>
                </div>
              </Link>
            </div>

            {/* Center Connected Platform Medallion (#1825:4200) */}
            <div
              className="pointer-events-none absolute left-1/2 top-[-51px] z-20 hidden -translate-x-1/2 sm:block lg:-top-[91px]"
              aria-hidden="true"
            >
              <Image
                src="/solutions/sol-one-platform.svg"
                alt=""
                width={260}
                height={260}
                priority
                className="h-[260px] w-[260px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
