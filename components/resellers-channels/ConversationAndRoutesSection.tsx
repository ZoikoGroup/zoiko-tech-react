import Image from "next/image";
import Link from "next/link";

const specialistRoutes = [
  {
    eyebrow: "Partner with us · 01",
    title: "Resellers & Channels",
    description: "Commercial routes to market.",
    image: "/resellers-channels/route-resellers.webp",
    cta: "You are here",
    href: null,
  },
  {
    eyebrow: "Partner with us · 02",
    title: "Suppliers",
    description: "Supplier and procurement information.",
    image: "/resellers-channels/route-suppliers.webp",
    cta: "Go to Suppliers",
    href: "/supplier",
  },
  {
    eyebrow: "Partner with us · 03",
    title: "Partner With ZoikoTech",
    description: "Primary partner inquiry destination.",
    image: "/resellers-channels/route-partners.webp",
    cta: "Go to Partner With ZoikoTech",
    href: "/partners",
  },
  {
    eyebrow: "Existing partners",
    title: "Partner Portal",
    description: "Access for approved partners only.",
    image: "/resellers-channels/route-portal.webp",
    cta: "Go to Partner Portal",
    href: "/customer-login",
  },
] as const;

export function ConversationAndRoutesSection() {
  return (
    <section className="w-full bg-white py-[72px] lg:py-[96px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Start a conversation banner (#1649:4710) */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-[#012226] lg:min-h-[387.6px] lg:grid-cols-[minmax(0,705.6px)_minmax(0,470.4px)]">
          <div className="flex flex-col p-[28px] sm:p-[52px]">
            <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              Start a conversation
            </span>

            <h2 className="pt-[10px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[40px]">
              Interested in working with Zoiko Tech?
            </h2>

            <p className="pt-[12px] font-poppins text-[16px] font-normal leading-[26.4px] text-[#A9C4C2]">
              All partnership inquiries go through one place: Partner With
              ZoikoTech. That keeps your details in a single, governed route —
              there’s no separate form on this page.
            </p>

            <div className="flex flex-wrap items-center gap-[14px] pt-[26px] sm:flex-nowrap">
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
                href="#specialist-routes"
                className="inline-flex h-[50px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-white/80 px-[18px] font-poppins text-[14.5px] font-semibold text-white transition-colors hover:bg-white/10 xl:px-[24px] xl:text-[15px]"
              >
                I’m an existing partner
              </a>
            </div>
          </div>

          <div
            className="relative min-h-[240px] lg:h-[387.6px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/resellers-channels/cta-conversation.webp"
              alt="Business conversation"
              fill
              sizes="(max-width: 1024px) 100vw, 471px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 hidden lg:block"
              style={{
                background:
                  "linear-gradient(90deg, rgba(1, 34, 38, 1) 0%, rgba(1, 34, 38, 0) 50%)",
              }}
            />
          </div>
        </div>

        {/* Specialist routes (#1649:4731) */}
        <div id="specialist-routes" className="scroll-mt-24 pt-[72px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col">
              <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Specialist routes
              </span>
              <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
                Looking for something else?
              </h2>
            </div>

            <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Suppliers, existing partners and support each have their own
              route.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[18px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
            {specialistRoutes.map((route) => {
              const cardInner = (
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
                          "linear-gradient(180deg, rgba(1, 34, 38, 0.05) 0%, rgba(1, 34, 38, 0.55) 100%)",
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
                          src="/resellers-channels/icon-arrow-right-teal.svg"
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
                    {cardInner}
                  </div>
                );
              }

              return (
                <Link
                  key={route.title}
                  href={route.href}
                  className="group flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white transition-colors hover:border-[#2FE0C8]"
                >
                  {cardInner}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
