import Image from "next/image";
import Link from "next/link";

const featuredCards = [
  {
    badge: "TECHNICAL GUIDE",
    title: "API & SDK Docs",
    description: "Authoritative references, authentication and versions.",
    cta: "View technical guide",
    href: "/api-sdk-docs",
    image: "/integrations/next-api-docs.webp",
  },
  {
    badge: "PARTNERS",
    title: "Propose an integration",
    description:
      "Building a connector? Start a partnership conversation — no implicit approval.",
    cta: "Partner With ZoikoTech",
    href: "/partners",
    image: "/integrations/next-propose.webp",
  },
] as const;

const bottomDestinations = [
  {
    eyebrow: "FOR DEVELOPERS · 01",
    title: "API & SDK Docs",
    description: "Authoritative API and SDK references.",
    cta: "Go to API & SDK Docs",
    href: "/api-sdk-docs",
    image: "/integrations/pattern-request.webp",
    current: false,
  },
  {
    eyebrow: "FOR DEVELOPERS · 02",
    title: "Integrations",
    description: "Supported integration catalog and patterns.",
    cta: "You are here",
    href: null,
    image: "/integrations/pattern-middleware.webp",
    current: true,
  },
  {
    eyebrow: "SUPPORT",
    title: "Help & Support",
    description: "Plain-language help routing.",
    cta: "Go to Help & Support",
    href: "/global-support",
    image: "/integrations/dest-support.webp",
    current: false,
  },
  {
    eyebrow: "PARTNERS",
    title: "Partner With ZoikoTech",
    description: "Propose a partnership or integration.",
    cta: "Go to Partner With ZoikoTech",
    href: "/partners",
    image: "/integrations/dest-partner.webp",
    current: false,
  },
] as const;

export function NextStepsSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:10506) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              NEXT STEPS
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              From idea to implementation
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Technical detail, help and partnership each have their own route.
          </p>
        </div>

        {/* Top Two Featured Photo Overlay Cards (#1724:10515) */}
        <div className="mt-[44px] grid grid-cols-1 gap-5 lg:grid-cols-2">
          {featuredCards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[24px] p-[30px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.2) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-start">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#17585C]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    {card.badge}
                  </span>
                </span>
                <h3 className="pt-2 font-[family-name:var(--font-plus-jakarta)] text-[26px] font-bold leading-[29.12px] tracking-[-0.025em] text-white">
                  {card.title}
                </h3>
                <p className="pt-2 font-[family-name:var(--font-poppins)] text-[15px] leading-[24.75px] text-[#C4D9D7]">
                  {card.description}
                </p>
                <div className="flex items-center gap-2 pt-[14px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[26.4px] text-[#2FE0C8]">
                  <span>{card.cta}</span>
                  <img
                    src="/integrations/icon-arrow-mint-20.svg"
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

        {/* Bottom 4 Small Route Cards (#1724:10560) */}
        <div className="grid grid-cols-1 gap-[18px] pt-[21px] sm:grid-cols-2 lg:grid-cols-4">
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
                        src="/integrations/icon-arrow-teal-sm.svg"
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
                  className="flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-[#EEFAF8]"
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
