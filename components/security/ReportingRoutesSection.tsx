import Image from "next/image";
import Link from "next/link";

const featuredRoutes = [
  {
    title: "Report a security vulnerability",
    description:
      "Found a potential vulnerability? Use our responsible disclosure guidance — not support tickets.",
    cta: "Go to Responsible Disclosure",
    href: "/security-identity-assurance",
    image: "/security/sec-route-vuln.webp",
    icon: "/security/sec-route-icon-vuln.svg",
    iconBg: "#F2C978",
  },
  {
    title: "Check service health",
    description: "Outages and incidents live on System Status.",
    cta: "Go to System Status",
    href: "/status",
    image: "/security/sec-route-status.webp",
    icon: "/security/sec-route-icon-status.svg",
    iconBg: "#2FE0C8",
  },
  {
    title: "Ask a security question",
    description: "Non-sensitive questions go through Help & Support.",
    cta: "Go to Help & Support",
    href: "/global-support",
    image: "/security/sec-route-support.webp",
    icon: "/security/sec-route-icon-support.svg",
    iconBg: "#2FE0C8",
  },
] as const;

const bottomDestinations = [
  {
    eyebrow: "TRUST & SECURITY · 01",
    title: "Security",
    description: "Security program and product security information.",
    cta: "You are here",
    href: null,
    image: "/security/sec-dest-sec.webp",
    current: true,
  },
  {
    eyebrow: "TRUST & SECURITY · 02",
    title: "Responsible AI",
    description: "AI governance, oversight and transparency.",
    cta: "Go to Responsible AI",
    href: "/ai-safety-and-governance",
    image: "/security/sec-dest-ai.webp",
    current: false,
  },
  {
    eyebrow: "TRUST & SECURITY · 03",
    title: "Responsible Disclosure",
    description: "Report suspected security vulnerabilities.",
    cta: "Go to Responsible Disclosure",
    href: "/security-identity-assurance",
    image: "/security/sec-dest-disc.webp",
    current: false,
  },
  {
    eyebrow: "OPERATIONS",
    title: "System Status",
    description: "Live service health and incidents.",
    cta: "Go to System Status",
    href: "/status",
    image: "/security/sec-dest-status.webp",
    current: false,
  },
] as const;

export function ReportingRoutesSection() {
  return (
    <section
      id="reporting"
      className="w-full scroll-mt-24 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1731:12551) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              REPORTING ROUTES
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Reach the right team
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Vulnerabilities, service health and everyday questions each have
            their own route.
          </p>
        </div>

        {/* Top 3 Featured Photo Overlay Cards (#1731:12560) */}
        <div
          className="mt-[44px] grid grid-cols-1 gap-4 lg:[grid-template-columns:var(--lg-cols)]"
          style={{ '--lg-cols': '450.66fr 346.66fr 346.67fr' } as React.CSSProperties}
        >
          {featuredRoutes.map((route) => (
            <Link
              key={route.title}
              href={route.href}
              className="group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226] p-6"
            >
              <Image
                src={route.image}
                alt={route.title}
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.15) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-start">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-[12px]"
                  style={{ backgroundColor: route.iconBg }}
                >
                  <img
                    src={route.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </div>

                <h3 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[21px] font-bold leading-[23.52px] tracking-[-0.025em] text-white">
                  {route.title}
                </h3>
                <p className="pt-1 font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                  {route.description}
                </p>
                <div className="flex items-center gap-[6px] pt-[10px] font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-[#2FE0C8]">
                  <span>{route.cta}</span>
                  <img
                    src="/security/sec-icon-arrow-mint-20.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom 4 Small Route Cards (#1731:12622) */}
        <div className="grid grid-cols-1 gap-[18px] pt-[56px] sm:grid-cols-2 lg:grid-cols-4">
          {bottomDestinations.map((item) => {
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
                        src="/security/sec-icon-arrow-teal-sm.svg"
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
                  className="flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
                >
                  {inner}
                </div>
              );
            }

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-colors hover:border-[#1E6E73]/45"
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
