import Image from "next/image";
import Link from "next/link";

const routeCards = [
  {
    number: "01",
    eyebrow: "SELL OR DISTRIBUTE",
    title: "Resellers & Channels",
    description:
      "Explore resale, distribution, referral and services-led channel models.",
    cta: "Explore channels",
    href: "/resellers-channels",
    image: "/partners/route-resellers.webp",
  },
  {
    number: "02",
    eyebrow: "SUPPLY GOODS OR SERVICES",
    title: "Suppliers",
    description:
      "Understand procurement requirements and supplier routes.",
    cta: "Explore supplier info",
    href: "/supplier",
    image: "/partners/route-suppliers.webp",
  },
  {
    number: "03",
    eyebrow: "SOMETHING ELSE",
    title: "General partnership inquiry",
    description:
      "Co-selling, solution collaboration or another idea — start here.",
    cta: "Go to the inquiry",
    href: "#inquiry-form",
    image: "/partners/route-general.webp",
  },
] as const;

export function HeroAndRoutesSection() {
  return (
    <>
      {/* Hero Section (#1722:6224) */}
      <section className="relative w-full overflow-hidden bg-[#001415] lg:h-[672.28px]">
        {/* Background Photo + Gradient Scrim */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/partners/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0, 20, 21, 0.96) 0%, rgba(0, 20, 21, 0.85) 45%, rgba(0, 20, 21, 0.45) 100%)",
            }}
          />
        </div>

        {/* Hero Inner Container (#1722:6228) */}
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8 pt-[26px]">
          <div className="grid grid-cols-1 items-center gap-10 pt-1 pb-[110px] lg:pb-[70px] lg:grid-cols-[624.8px_minmax(0,1fr)] lg:gap-[40px]">
            {/* Left Copy Column (#1722:6243) */}
            <div className="flex flex-col items-start">
              <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                PARTNER WITH US
              </span>

              <h1 className="mt-5 font-[family-name:var(--font-plus-jakarta)] text-[42px] font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:text-[54px] lg:text-[62px] lg:leading-[64.48px]">
                Partner With{" "}
                <span className="text-[#2FE0C8]">ZoikoTech</span>
              </h1>

              <p className="mt-[18px] max-w-[595px] font-[family-name:var(--font-poppins)] text-[16px] leading-[1.65] text-[#C4D9D7] sm:text-[18px] sm:leading-[29.7px]">
                Explore ways your organization may work with Zoiko Tech. Choose
                the most relevant partnership path or submit a general inquiry
                when available.
              </p>

              {/* Hero CTAs (#1722:6253) */}
              <div className="flex flex-wrap items-center gap-[14px] pt-[28px]">
                <a
                  href="#routes"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#49ebd5]"
                >
                  <span>Explore partnership options</span>
                  <img
                    src="/partners/icon-arrow-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="h-[17px] w-[17px] shrink-0"
                  />
                </a>
                <a
                  href="#inquiry-form"
                  className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Preview the inquiry form
                </a>
              </div>

              {/* Hero Disclaimer (#1722:6261) */}
              <div className="flex items-start gap-[10px] pt-[22px] max-w-[540px]">
                <img
                  src="/partners/icon-info-mint.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="mt-[2px] h-[18px] w-[18px] shrink-0"
                />
                <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#A9C4C2]">
                  Submitting an inquiry does not establish a partnership or
                  guarantee acceptance.
                </p>
              </div>
            </div>

            {/* Right Visual Column (#1722:6272) */}
            <div className="relative mx-auto w-full max-w-[440px] lg:justify-self-end">
              <div className="relative h-auto w-full aspect-square max-w-[440px]">
                <img
                  src="/partners/hero-diagram.svg"
                  alt="Partner With ZoikoTech routes diagram: Resellers & Channels, Suppliers, and General inquiry"
                  width={440}
                  height={440}
                  className="h-full w-full"
                />
              </div>

              {/* Floating Glass Pill (#1722:6285) */}
              <div
                className="mt-4 flex items-start gap-[10px] rounded-[16px] border-[0.8px] border-[#7FF0DD]/25 bg-[#012226]/75 px-4 py-[14px] backdrop-blur-[10px] lg:mt-0 lg:absolute lg:-left-[30px] lg:top-[319.65px]"
              >
                <img
                  src="/partners/icon-pill-route.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mt-[1px] h-5 w-5 shrink-0"
                />
                <p className="w-[166.4px] font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#C4D9D7]">
                  Three routes, one starting point — pick the one that fits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Route Cards & Approved Partner Banner (#1722:6932 & #1722:6196) */}
      <section
        id="routes"
        className="relative z-20 -mt-[68px] w-full pb-[72px] lg:-mt-[90px] lg:pb-[96px]"
      >
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[68px] bg-white lg:top-[90px]"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-3">
            {routeCards.map((card) => {
              const cardContent = (
                <>
                  <div
                    className="relative h-[170px] w-full overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 377px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(0, 20, 21, 0.35) 0%, rgba(0, 20, 21, 0) 55%)",
                      }}
                    />
                    <span className="absolute left-[18px] top-4 font-[family-name:var(--font-plus-jakarta)] text-[44px] font-extrabold leading-[44px] text-white">
                      {card.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                      {card.eyebrow}
                    </span>
                    <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                      {card.title}
                    </h2>
                    <p className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
                      {card.description}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-3 font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[26.4px] text-[#1E6E73]">
                      <span>{card.cta}</span>
                      <img
                        src="/partners/icon-arrow-teal.svg"
                        alt=""
                        width={17}
                        height={17}
                        className="h-[17px] w-[17px] shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    </div>
                  </div>
                </>
              );

              const cardClasses =
                "group flex min-h-[370.49px] flex-col overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.16)] transition-transform hover:-translate-y-0.5";

              return card.href.startsWith("#") ? (
                <a key={card.number} href={card.href} className={cardClasses}>
                  {cardContent}
                </a>
              ) : (
                <Link key={card.number} href={card.href} className={cardClasses}>
                  {cardContent}
                </Link>
              );
            })}
          </div>

          {/* Approved Partner Banner (#1722:6199) */}
          <div className="mt-[22px] flex flex-wrap items-center justify-center gap-3 rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
            <img
              src="/partners/icon-notice-amber.svg"
              alt=""
              width={18}
              height={18}
              className="mt-[1px] h-[18px] w-[18px] shrink-0"
            />
            <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#6B5216]">
              Already an approved partner? Use the{" "}
              <Link
                href="/customer-login"
                className="font-semibold text-[#1E6E73] hover:underline"
              >
                Partner Portal
              </Link>{" "}
              — there’s no sign-in on this page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
