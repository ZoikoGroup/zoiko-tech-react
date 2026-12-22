import Image from "next/image";
import Link from "next/link";

const utilityRoutes = [
  {
    title: "Product support",
    subtitle: "Help & Support",
    href: "/global-support",
    icon: "/partners/icon-dest-support.svg",
  },
  {
    title: "Careers",
    subtitle: "Jobs at Zoiko Tech",
    href: "/careers",
    icon: "/partners/icon-dest-careers.svg",
  },
  {
    title: "Press",
    subtitle: "Media inquiries",
    href: "/press-releases",
    icon: "/partners/icon-dest-press.svg",
  },
  {
    title: "System Status",
    subtitle: "Service health",
    href: "/status",
    icon: "/partners/icon-dest-status.svg",
  },
] as const;

const partnerDestinations = [
  {
    eyebrow: "PARTNER WITH US · 01",
    title: "Resellers & Channels",
    description: "Commercial routes to market.",
    cta: "Go to Resellers & Channels",
    href: "/resellers-channels",
    image: "/partners/dest-resellers.webp",
    current: false,
  },
  {
    eyebrow: "PARTNER WITH US · 02",
    title: "Suppliers",
    description: "Supplier and procurement information.",
    cta: "Go to Suppliers",
    href: "/supplier",
    image: "/partners/dest-suppliers.webp",
    current: false,
  },
  {
    eyebrow: "PARTNER WITH US · 03",
    title: "Partner With ZoikoTech",
    description: "Primary partner inquiry destination.",
    cta: "You are here",
    href: null,
    image: "/partners/dest-partner-with-us.webp",
    current: true,
  },
  {
    eyebrow: "EXISTING PARTNERS",
    title: "Partner Portal",
    description: "Access for approved partners only.",
    cta: "Go to Partner Portal",
    href: "/customer-login",
    image: "/partners/dest-partner-portal.webp",
    current: false,
  },
] as const;

export function DestinationsSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1722:6714) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              LOOKING FOR SOMETHING ELSE?
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Find the right destination
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            If you’re not exploring a partnership, these routes will help
            faster.
          </p>
        </div>

        {/* Top 4 Quick Utility Links (#1722:6723) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {utilityRoutes.map((route) => (
            <Link
              key={route.title}
              href={route.href}
              className="flex min-h-[83.2px] items-center gap-[14px] rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-[18px] transition-colors hover:border-[#1E6E73]/45"
            >
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                <img
                  src={route.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[15.5px] font-bold text-[#0B1F22]">
                  {route.title}
                </span>
                <span className="font-[family-name:var(--font-poppins)] text-[13px] leading-[20px] text-[#51666A]">
                  {route.subtitle}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom 4 Partner Route Cards (#1722:6766) */}
        <div className="grid grid-cols-1 gap-[18px] pt-[56px] sm:grid-cols-2 lg:grid-cols-4">
          {partnerDestinations.map((item) => {
            const inner = (
              <>
                <div
                  className="relative h-[140px] w-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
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

                <div className="flex flex-1 flex-col gap-[6px] p-5">
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]">
                    {item.title}
                  </h3>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    {item.description}
                  </p>
                  <div className="mt-auto flex items-center gap-[6px] pt-2 font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-[#1E6E73]">
                    <span>{item.cta}</span>
                    {!item.current && (
                      <img
                        src="/partners/icon-arrow-teal-sm.svg"
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                      />
                    )}
                  </div>
                </div>
              </>
            );

            if (item.current || !item.href) {
              return (
                <div
                  key={item.title}
                  className="flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-[#EEFAF8]"
                >
                  {inner}
                </div>
              );
            }

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white transition-colors hover:border-[#1E6E73]/45"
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
