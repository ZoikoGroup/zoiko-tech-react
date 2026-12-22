import Image from "next/image";
import Link from "next/link";

const HERO_TILES = [
  {
    label: "HOW WE WORK",
    image: "/company/co-hero-work.webp",
    alt: "Modern office",
    href: "#how-we-work",
  },
  {
    label: "PEOPLE",
    image: "/company/co-hero-people.webp",
    alt: "Team collaborating",
    href: "#people-culture",
  },
] as const;

const FACT_ITEMS = [
  {
    label: "Focus",
    value: "Enterprise SaaS, AI platforms and intelligent infrastructure",
    note: "Per the approved company description",
    icon: "/company/co-fact-1.svg",
  },
  {
    label: "Who we serve",
    value: "Businesses and governments",
    note: "Specific markets confirmed per solution",
    icon: "/company/co-fact-2.svg",
  },
  {
    label: "Headquarters",
    value: "Sacramento, California · London, UK",
    note: "Global HQ and European HQ",
    icon: "/company/co-fact-3.svg",
  },
  {
    label: "Group",
    value: "A Zoiko Group company",
    note: "Entity description pending Legal review",
    icon: "/company/co-fact-4.svg",
  },
] as const;

export function CompanyHeroSection() {
  return (
    <>
      {/* 1. Hero Banner (#1828:7797) */}
      <section className="relative w-full overflow-hidden bg-white">
        {/* Subtle Contour Pattern Overlay */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/company/co-hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1398px] px-6 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-10 pb-[60px] pt-[30px] lg:flex-row lg:items-start lg:gap-[46px]">
            {/* Left Copy & Tiles Column (#1828:7807) */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              <div className="flex items-center gap-[10px]">
                <span className="inline-block h-[2px] w-[34px] bg-[#2FE0C8]" />
                <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
                  Company
                </span>
              </div>

              <h1 className="pt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[38px] font-bold leading-[1.03] tracking-[-0.05em] text-[#012226] sm:text-[52px] lg:text-[58px] xl:text-[68px] xl:leading-[74px]">
                <span className="block lg:whitespace-nowrap">
                  Engineering <span className="text-[#1E6E73]">intelligence</span>
                  ,
                </span>
                <span className="block lg:whitespace-nowrap">
                  powering possibilities
                </span>
              </h1>

              <p className="mt-[18px] max-w-[765px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[1.65] text-[#2B3D40] sm:text-[18px] xl:text-[20px] xl:leading-[33px]">
                Zoiko Tech is a California-headquartered technology company
                delivering
                <br className="hidden lg:inline" /> enterprise SaaS, AI-powered
                platforms and intelligent infrastructure for
                <br className="hidden lg:inline" /> businesses and governments.
              </p>

              {/* CTA Row (#1828:7818) */}
              <div className="flex flex-wrap items-center gap-[12px] pt-[28px]">
                <Link
                  href="/solutions"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#16595d]"
                >
                  <span>Explore solutions</span>
                  <Image
                    src="/company/co-arrow-right-17-white.svg"
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-[#1E6E73] bg-white px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#1E6E73] transition hover:bg-[#EEFAF8]"
                >
                  Get in touch
                </Link>
              </div>

              {/* 2 Bottom Quick Links (#1828:7825) */}
              <div
                className="grid w-full max-w-[600px] grid-cols-1 gap-[12px] pt-[34px] sm:[grid-template-columns:var(--sm-cols)]"
                style={
                  {
                    "--sm-cols": "352.80fr 235.20fr",
                  } as React.CSSProperties
                }
              >
                {HERO_TILES.map((tile) => (
                  <Link
                    key={tile.label}
                    href={tile.href}
                    className="group relative h-[170px] overflow-hidden rounded-[20px]"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={tile.image}
                      alt={tile.alt}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, 354px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(1, 34, 38, 0) 40%, rgba(1, 34, 38, 0.8) 100%)",
                      }}
                    />
                    <span className="absolute bottom-[12px] left-[14px] font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                      {tile.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Dark Globe Card (#1828:7842) */}
            <div
              className="relative w-full max-w-[523px] shrink-0 rounded-[32px] p-[20px] shadow-[0_40px_80px_0_rgba(1,34,38,0.25)] lg:h-[511px]"
              style={{
                background:
                  "linear-gradient(160deg, rgba(1, 34, 38, 1) 0%, rgba(6, 50, 53, 1) 100%)",
              }}
            >
              <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                WHERE WE’RE HEADQUARTERED
              </p>

              <div className="relative flex w-full items-center justify-center pt-1">
                <img
                  src="/company/co-hero-globe.svg"
                  alt="Illustrative globe highlighting Sacramento Global HQ and London European HQ"
                  width={483}
                  height={472}
                  className="h-auto w-full max-w-[483px]"
                />
              </div>

              {/* Overlapping Office Photo Thumbnail (#1828:7961) */}
              <div
                className="absolute -bottom-[22px] right-[12px] hidden h-[130px] w-[130px] overflow-hidden rounded-[22px] border-[4.8px] border-white shadow-[0_20px_40px_0_rgba(1,34,38,0.25)] sm:block lg:-right-[10px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/company/co-hero-hq-office.webp"
                  alt="Office building"
                  fill
                  sizes="130px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Fact Strip Section (#1828:7214) */}
      <section
        className="w-full py-[56px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <dl className="grid grid-cols-1 overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white md:grid-cols-2 lg:grid-cols-4">
            {FACT_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className={`flex flex-col px-[24px] py-[26px] ${
                  idx < FACT_ITEMS.length - 1
                    ? "border-b-[0.8px] border-[#D5E8E6] lg:border-b-0 lg:border-r-[0.8px]"
                    : ""
                } ${
                  idx % 2 === 0 ? "md:border-r-[0.8px]" : "md:border-r-0 lg:border-r-[0.8px]"
                }`}
              >
                <dt className="flex items-center gap-[8px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                    {item.label}
                  </span>
                </dt>

                <dd className="pt-[10px]">
                  <p className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold leading-[23.8px] text-[#012226]">
                    {item.value}
                  </p>
                  <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] font-normal text-[#51666A]">
                    {item.note}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
