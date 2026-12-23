import Image from "next/image";
import Link from "next/link";

const existingSupplierBullets = [
  "Use the procurement contact named on your purchase order or agreement",
  "Quote your purchase order reference in any correspondence",
  "Never send bank-detail changes by email alone — confirm through your known contact",
] as const;

const specialistRoutes = [
  {
    eyebrow: "Partner with us · 01",
    title: "Resellers & Channels",
    description: "Commercial routes to market.",
    image: "/supplier/route-resellers.webp",
    cta: "Go to Resellers & Channels",
    href: "/resellers-channels",
  },
  {
    eyebrow: "Partner with us · 02",
    title: "Suppliers",
    description: "Supplier and procurement information.",
    image: "/supplier/route-suppliers.webp",
    cta: "You are here",
    href: null,
  },
  {
    eyebrow: "Partner with us · 03",
    title: "Partner With ZoikoTech",
    description: "Primary partner inquiry destination.",
    image: "/supplier/route-partners.webp",
    cta: "Go to Partner With ZoikoTech",
    href: "/partners",
  },
  {
    eyebrow: "Existing partners",
    title: "Partner Portal",
    description: "Access for approved partners only.",
    image: "/supplier/route-portal.webp",
    cta: "Go to Partner Portal",
    href: "/customer-login",
  },
] as const;

export function SupplierRoutesSection() {
  return (
    <section
      id="supplier-routes"
      className="w-full scroll-mt-24 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Get in touch
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Supplier routes
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            One route for prospective suppliers, and guidance for suppliers
            already working with us.
          </p>
        </div>

        {/* 2 primary route cards */}
        <div className="grid grid-cols-1 gap-[20px] pt-[44px] lg:grid-cols-2">
          {/* Left: Prospective suppliers dark card (#1649:5982) */}
          <div className="relative flex min-h-[360px] flex-col items-start overflow-hidden rounded-[24px] bg-[#012226] p-[28px] sm:min-h-[424.39px] sm:p-[36px]">
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.18]"
              aria-hidden="true"
            >
              <Image
                src="/supplier/routes-prospective-bg.webp"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0, 21, 22, 0.93) 0%, rgba(0, 21, 22, 0.81) 50%, rgba(0, 21, 22, 0.54) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 flex flex-col items-start">
              <span className="font-poppins text-[15px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                Prospective suppliers
              </span>

              <h3 className="pt-[10px] font-plus-jakarta text-[24px] font-bold leading-[29.12px] tracking-[-0.025em] text-white sm:text-[26px]">
                Express supplier interest
              </h3>

              <p className="pt-[10px] font-poppins text-[15px] font-normal leading-[24.75px] text-[#C4D9D7]">
                A procurement-specific inquiry route will appear here once an
                approved, staffed intake exists.
              </p>

              <div className="pt-[24px]">
                <Link
                  href="/contact-us"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#52ebd6]"
                >
                  <span>Express supplier interest</span>
                  <Image
                    src="/supplier/icon-arrow-right-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Existing suppliers white card (#1649:5999) */}
          <div className="flex min-h-[424.39px] flex-col rounded-[24px] border border-[#D5E8E6] bg-white p-[28px] sm:p-[36px]">
            <span className="font-poppins text-[15px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Existing suppliers
            </span>

            <h3 className="pt-[10px] font-plus-jakarta text-[24px] font-bold leading-[29.12px] tracking-[-0.025em] text-[#0B1F22] sm:text-[26px]">
              Purchase orders &amp; invoices
            </h3>

            <p className="pt-[10px] font-poppins text-[15px] font-normal leading-[24.75px] text-[#51666A]">
              For questions about an existing engagement:
            </p>

            <ul className="flex flex-col gap-[10px] pt-[16px]">
              {existingSupplierBullets.map((line) => (
                <li key={line} className="flex items-start gap-[10px]">
                  <Image
                    src="/supplier/icon-bullet-info.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="mt-[2px] shrink-0"
                  />
                  <span className="font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                    {line}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-[22px]">
              <div className="flex items-start gap-[12px] rounded-[12px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
                <Image
                  src="/supplier/icon-info-amber.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="mt-[2px] shrink-0"
                />
                <p className="font-poppins text-[15px] font-normal leading-[23.25px] text-[#51666A]">
                  There is no public supplier portal or payment service level on
                  this page.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Specialist Routes (#1649:6038) */}
        <div className="grid grid-cols-1 gap-[18px] pt-[64px] sm:grid-cols-2 lg:grid-cols-4">
          {specialistRoutes.map((route) => {
            const inner = (
              <>
                <div
                  className="relative h-[140px] w-full shrink-0 overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={route.image}
                    alt={route.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 281px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(1, 34, 38, 0.18) 0%, rgba(1, 34, 38, 0.57) 42%, rgba(1, 34, 38, 0.88) 100%)",
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col gap-[6px] p-[20px]">
                  <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                    {route.eyebrow}
                  </span>
                  <h3 className="font-plus-jakarta text-[18px] font-bold text-[#0B1F22]">
                    {route.title}
                  </h3>
                  <p className="font-poppins text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                    {route.description}
                  </p>

                  <div className="mt-auto flex items-center gap-[6px] pt-[8px]">
                    <span className="font-poppins text-[14.5px] font-semibold leading-[23.92px] text-[#1E6E73]">
                      {route.cta}
                    </span>
                    {route.href && (
                      <Image
                        src="/supplier/icon-arrow-right-teal.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    )}
                  </div>
                </div>
              </>
            );

            if (!route.href) {
              return (
                <div
                  key={route.title}
                  className="flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border border-dashed border-[#D5E8E6] bg-[#EEFAF8]"
                >
                  {inner}
                </div>
              );
            }

            return (
              <Link
                key={route.title}
                href={route.href}
                className="group flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white transition-colors hover:border-[#2FE0C8]"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
