import Image from "next/image";
import Link from "next/link";

const heroStripItems = [
  {
    title: "Four models",
    description: "Explained in plain language",
    icon: "/resellers-channels/icon-strip-models.svg",
  },
  {
    title: "Who it’s for",
    description: "Self-check your fit",
    icon: "/resellers-channels/icon-strip-who.svg",
  },
  {
    title: "Five steps",
    description: "From explore to enablement",
    icon: "/resellers-channels/icon-strip-steps.svg",
  },
  {
    title: "One inquiry route",
    description: "Via Partner With ZoikoTech",
    icon: "/resellers-channels/icon-strip-route.svg",
  },
] as const;

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 78% 40%, rgba(6, 73, 75, 1) 0%, rgba(6, 73, 75, 0) 60%), linear-gradient(180deg, rgba(0, 20, 21, 1) 0%, rgba(1, 26, 29, 1) 100%)",
      }}
    >
      {/* Subtle wave contour backdrop (#1649:4089) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        aria-hidden="true"
      >
        <Image
          src="/resellers-channels/hero-waves.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-5 pt-[52px] sm:px-[32px] lg:pt-[72px]">
        <div className="grid grid-cols-1 items-center gap-[36px] pb-[64px] pt-[24px] lg:min-h-[618px] lg:grid-cols-[minmax(0,556.09fr)_minmax(0,583.9fr)] lg:pb-[72px] lg:pt-[36px]">
          {/* Left column */}
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center rounded-full border border-[#2FE0C8]/35 bg-[#2FE0C8]/14 px-[14.8px] py-[6.8px] font-poppins text-[11.5px] font-semibold uppercase leading-[17px] tracking-[0.16em] text-[#7FF0DD]">
              Partner with us
            </span>

            <h1 className="pt-[20px] font-plus-jakarta text-[44px] font-bold leading-[1.05] tracking-[-0.0328em] sm:text-[54px] lg:text-[64px]">
              <span className="block text-white">Resellers &amp;</span>
              <span className="block bg-gradient-to-r from-[#2FE0C8] to-[#7FF0DD] bg-clip-text text-transparent">
                Channels
              </span>
            </h1>

            <p className="max-w-[556.09px] pt-[18px] font-poppins text-[16.5px] font-normal leading-[29.7px] text-[#C4D9D7] sm:text-[18px]">
              Explore potential reseller and channel relationships with Zoiko
              Tech. Learn about commercial collaboration paths and how to start
              a conversation.
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[30px] sm:flex-nowrap xl:gap-[17px]">
              <Link
                href="/partners"
                className="inline-flex h-[50px] shrink-0 items-center justify-center gap-[10px] whitespace-nowrap rounded-[10px] bg-[#2FE0C8] px-[18px] font-poppins text-[14.5px] font-semibold text-[#001415] transition-colors hover:bg-[#52ebd6] xl:px-[24px] xl:text-[15px]"
              >
                <span>Explore partnership opportunities</span>
                <Image
                  src="/resellers-channels/icon-arrow-right-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </Link>

              <a
                href="#models"
                className="inline-flex h-[50px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-white/80 px-[18px] font-poppins text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10 xl:px-[24px] xl:text-[15px]"
              >
                See collaboration models
              </a>
            </div>

            <div className="flex max-w-[556px] items-start gap-[10px] pt-[22px]">
              <Image
                src="/resellers-channels/icon-info-mint.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] shrink-0"
              />
              <p className="font-poppins text-[13.5px] font-normal leading-[22.27px] text-[#A9C4C2]">
                Program details and eligibility are subject to review and
                agreement; no partnership is guaranteed.
              </p>
            </div>
          </div>

          {/* Right column: diagram + floating channel team & customer photo frames */}
          <div className="relative mx-auto w-full max-w-[583.9px] py-4 lg:py-0">
            <Image
              src="/resellers-channels/hero-diagram.svg"
              alt="Zoiko Tech exploratory channel models diagram"
              width={584}
              height={507}
              priority
              className="h-auto w-full"
            />

            {/* Floating top-left Figure: CHANNEL TEAMS (#1649:4199) */}
            <figure className="pointer-events-none absolute -left-[5%] -top-[7%] hidden h-[198px] w-[162.75px] -rotate-2 overflow-hidden rounded-[16px] border-[2.4px] border-white/90 bg-[#012226] shadow-[0px_24px_50px_0px_rgba(0,0,0,0.45)] sm:block">
              <Image
                src="/resellers-channels/hero-channel-teams.webp"
                alt="Channel teams"
                fill
                sizes="163px"
                className="object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 px-[10px] pb-[8px] pt-[22px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 0%, rgba(0, 20, 21, 0.9) 100%)",
                }}
              >
                <figcaption className="font-poppins text-[10.5px] font-semibold tracking-[0.14em] text-white">
                  CHANNEL TEAMS
                </figcaption>
              </div>
            </figure>

            {/* Floating bottom-right Figure: CUSTOMERS (#1649:4204) */}
            <figure className="pointer-events-none absolute -bottom-[5%] -right-[3%] hidden h-[184.34px] w-[151.87px] rotate-2 overflow-hidden rounded-[16px] border-[2.4px] border-white/90 bg-[#012226] shadow-[0px_24px_50px_0px_rgba(0,0,0,0.45)] sm:block">
              <Image
                src="/resellers-channels/hero-customers.webp"
                alt="Customers"
                fill
                sizes="152px"
                className="object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 px-[10px] pb-[8px] pt-[22px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 0%, rgba(0, 20, 21, 0.9) 100%)",
                }}
              >
                <figcaption className="font-poppins text-[10.5px] font-semibold tracking-[0.14em] text-white">
                  CUSTOMERS
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom pinned translucent strip (#1649:4945) */}
      <div className="relative z-10 w-full border-t border-[#7FF0DD]/15 bg-[#001415]/55">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 px-5 sm:grid-cols-2 sm:px-[32px] lg:grid-cols-4">
          {heroStripItems.map((item, idx) => (
            <div
              key={item.title}
              className={`flex items-center gap-[12px] px-[18px] py-[20px] ${
                idx < heroStripItems.length - 1
                  ? "border-b border-[#7FF0DD]/12 sm:border-b-0 lg:border-r lg:border-[#7FF0DD]/12"
                  : ""
              }`}
            >
              <Image
                src={item.icon}
                alt=""
                width={22}
                height={22}
                className="shrink-0"
              />
              <div className="min-w-0">
                <div className="font-poppins text-[14px] font-semibold leading-[23.1px] text-white">
                  {item.title}
                </div>
                <div className="font-poppins text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
