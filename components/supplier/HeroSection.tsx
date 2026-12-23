import Image from "next/image";
import Link from "next/link";

const quickNavCards = [
  {
    title: "Supplier categories",
    subtitle: "What Zoiko Tech may source",
    href: "#supplier-categories",
    icon: "/supplier/icon-nav-categories.svg",
  },
  {
    title: "Requirements",
    subtitle: "Information that may be requested",
    href: "#requirements",
    icon: "/supplier/icon-nav-requirements.svg",
  },
  {
    title: "Existing suppliers",
    subtitle: "Purchase orders and invoices",
    href: "#supplier-routes",
    icon: "/supplier/icon-nav-existing.svg",
  },
] as const;

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden border-b border-[#D5E8E6]"
      style={{
        background:
          "linear-gradient(180deg, rgba(238, 250, 248, 1) 0%, rgba(247, 252, 251, 1) 70%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      {/* Subtle blueprint grid backdrop (#1649:5395) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/supplier/hero-grid-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-5 pt-[26px] sm:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-[40px] pb-[64px] pt-[36px] lg:min-h-[592.26px] lg:grid-cols-2">
          {/* Left column */}
          <div className="flex flex-col items-start lg:min-h-[420.2px]">
            <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.24em] text-[#1E6E73]">
              Partner with us
            </span>

            <h1 className="pt-[14px] font-plus-jakarta text-[46px] font-extrabold leading-[76.16px] tracking-[-0.04em] text-[#012226] sm:text-[58px] lg:text-[68px]">
              Suppliers
            </h1>

            <p className="max-w-[540px] pt-[18px] font-poppins text-[17px] font-normal leading-[29.7px] text-[#2B3D40] sm:text-[18px]">
              Explore how prospective suppliers can understand Zoiko Tech
              procurement requirements and find the appropriate sourcing inquiry
              route.
            </p>

            {/* Stacked action buttons matching Figma (#1649:5421) */}
            <div className="flex flex-col items-start gap-[12px] pt-[28px]">
              <a
                href="#requirements"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Explore supplier requirements</span>
                <Image
                  src="/supplier/icon-arrow-right-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </a>

              <Link
                href="/partners"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
              >
                Explore other partnership opportunities
              </Link>
            </div>

            <div className="flex max-w-[520px] items-start gap-[8px] pt-[20px]">
              <Image
                src="/supplier/icon-info-muted.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] shrink-0"
              />
              <p className="font-poppins text-[13.5px] font-normal leading-[22.27px] text-[#51666A]">
                Submitting an inquiry does not guarantee supplier approval, a
                tender invitation, or a contract.
              </p>
            </div>
          </div>

          {/* Right column: isometric procurement diagram + floating photos */}
          <div className="relative mx-auto w-full max-w-[568px] py-4 lg:h-[492.26px] lg:py-0">
            <Image
              src="/supplier/hero-diagram.svg"
              alt="Suppliers to Zoiko Tech procurement checkpoint illustration"
              width={568}
              height={493}
              priority
              className="h-auto w-full"
            />

            {/* Floating top-right photo (#1649:5515) */}
            <div className="pointer-events-none absolute -top-[24px] right-[0px] hidden h-[145.16px] w-[145.16px] rotate-[4deg] overflow-hidden rounded-[18px] border-[4.8px] border-white bg-[#012226] shadow-[0px_24px_50px_0px_rgba(1,34,38,0.2)] sm:block">
              <Image
                src="/supplier/hero-warehouse.webp"
                alt="Warehouse shelving with packages"
                fill
                sizes="145px"
                className="object-cover"
              />
            </div>

            {/* Floating bottom-left photo (#1649:5517) */}
            <div className="pointer-events-none absolute -left-[22px] bottom-[25px] hidden h-[164.34px] w-[135.58px] -rotate-[4deg] overflow-hidden rounded-[18px] border-[4.8px] border-white bg-[#012226] shadow-[0px_24px_50px_0px_rgba(1,34,38,0.2)] sm:block">
              <Image
                src="/supplier/hero-specialist.webp"
                alt="Procurement specialist at work"
                fill
                sizes="136px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom 3 navigation cards (#1649:5519) */}
        <nav
          aria-label="On this page"
          className="grid grid-cols-1 gap-[16px] pb-[56px] md:grid-cols-3"
        >
          {quickNavCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="flex min-h-[84px] items-center gap-[14px] rounded-[16px] border border-[#D5E8E6] bg-white px-[20px] py-[18px] shadow-[0px_10px_30px_0px_rgba(1,34,38,0.05)] transition-colors hover:border-[#2FE0C8]"
            >
              <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[12px] bg-[#012226]">
                <Image src={card.icon} alt="" width={20} height={20} />
              </div>
              <div className="min-w-0">
                <span className="block font-plus-jakarta text-[16px] font-bold text-[#0B1F22]">
                  {card.title}
                </span>
                <span className="block font-poppins text-[13px] font-normal leading-[20px] text-[#51666A]">
                  {card.subtitle}
                </span>
              </div>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
