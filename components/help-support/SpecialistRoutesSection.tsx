import Image from "next/image";
import Link from "next/link";

const specialistRoutes = [
  {
    title: "Security vulnerability",
    description: "Use Responsible Disclosure — not a support ticket.",
    icon: "/help-support/hs-route-icon-1.svg",
    iconBg: "#DDF4F2",
    href: "/responsible-disclosure",
  },
  {
    title: "Privacy rights request",
    description: "A dedicated privacy-rights route will be linked once published.",
    icon: "/help-support/hs-route-icon-2.svg",
    iconBg: "#DDF4F2",
    href: "/privacy-policy",
  },
  {
    title: "Legal notices",
    description: "Legal matters go through the published legal destinations.",
    icon: "/help-support/hs-route-icon-3.svg",
    iconBg: "#DDF4F2",
    href: "/terms-of-use",
  },
  {
    title: "Emergencies",
    description:
      "Zoiko Tech support is not an emergency service. Contact local emergency services.",
    icon: "/help-support/hs-route-icon-4.svg",
    iconBg: "#FDECE8",
    href: null,
  },
] as const;

const bottomDestinations = [
  {
    eyebrow: "SUPPORT & PORTALS · 01",
    title: "Help & Support",
    description: "Human-readable support entry point.",
    cta: "You are here",
    href: null,
    image: "/help-support/hs-nav-help.webp",
    current: true,
  },
  {
    eyebrow: "SUPPORT & PORTALS · 02",
    title: "Partner Portal",
    description: "Approved partner access.",
    cta: "Go to Partner Portal",
    href: "/partners",
    image: "/help-support/hs-nav-partner.webp",
    current: false,
  },
  {
    eyebrow: "SUPPORT & PORTALS · 03",
    title: "System Status",
    description: "Service health and incidents.",
    cta: "Go to System Status",
    href: "/status",
    image: "/help-support/hs-nav-status.webp",
    current: false,
  },
  {
    eyebrow: "SUPPORT & PORTALS · 04",
    title: "Contact Support",
    description: "Support request route.",
    cta: "Go to Contact Support",
    href: "/contact-us",
    image: "/help-support/hs-nav-contact.webp",
    current: false,
  },
] as const;

export function SpecialistRoutesSection() {
  return (
    <section
      id="specialist-routes"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1809:4599) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Specialist routes
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Some issues need a different route
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Please don’t send these through routine support.
          </p>
        </div>

        {/* 4 Specialist Route Cards (#1809:4608) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {specialistRoutes.map((route) => {
            const inner = (
              <>
                <span
                  className="grid h-[46px] w-[46px] place-items-center rounded-[12px]"
                  style={{ backgroundColor: route.iconBg }}
                >
                  <Image
                    src={route.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold text-[#0B1F22]">
                  {route.title}
                </h3>
                <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                  {route.description}
                </p>
              </>
            );

            if (!route.href) {
              return (
                <div
                  key={route.title}
                  className="flex flex-col gap-2 rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px]"
                >
                  {inner}
                </div>
              );
            }

            return (
              <Link
                key={route.title}
                href={route.href}
                className="flex flex-col gap-2 rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px] transition hover:border-[#A8DDD6]"
              >
                {inner}
              </Link>
            );
          })}
        </div>

        {/* Bottom 4 Support & Portals Navigation Cards (#1809:4646) */}
        <div className="pt-[56px]">
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {bottomDestinations.map((dest) => {
              const cardContent = (
                <>
                  <div
                    className="relative h-[140px] w-full overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={dest.image}
                      alt={dest.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 281px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(1, 34, 38, 0.05) 0%, rgba(1, 34, 38, 0.55) 100%)",
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-[6px] bg-white p-5">
                    <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                      {dest.eyebrow}
                    </p>
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]">
                      {dest.title}
                    </h3>
                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                      {dest.description}
                    </p>
                    <div className="mt-auto flex items-center gap-[6px] pt-2">
                      <span className="font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-[#1E6E73]">
                        {dest.cta}
                      </span>
                      {!dest.current && (
                        <Image
                          src="/help-support/hs-arrow-right-16.svg"
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                </>
              );

              if (dest.current || !dest.href) {
                return (
                  <div
                    key={dest.title}
                    className="flex min-h-[316px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-[#EEFAF8] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
                  >
                    {cardContent}
                  </div>
                );
              }

              return (
                <Link
                  key={dest.title}
                  href={dest.href}
                  className="group flex min-h-[316px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition hover:border-[#A8DDD6]"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
