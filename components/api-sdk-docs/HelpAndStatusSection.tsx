import Image from "next/image";
import Link from "next/link";

const helpCards = [
  {
    eyebrow: "FOR DEVELOPERS · 01",
    title: "API & SDK Docs",
    description: "Authoritative API and SDK references.",
    cta: "You are here",
    href: null,
    image: "/api-sdk-docs/dest-api-docs.webp",
    current: true,
  },
  {
    eyebrow: "FOR DEVELOPERS · 02",
    title: "Integrations",
    description: "Supported integration catalog and patterns.",
    cta: "Go to Integrations",
    href: "/developer-integration",
    image: "/api-sdk-docs/dest-integrations.webp",
    current: false,
  },
  {
    eyebrow: "SUPPORT",
    title: "Help & Support",
    description: "Plain-language help routing.",
    cta: "Go to Help & Support",
    href: "/global-support",
    image: "/api-sdk-docs/dest-support.webp",
    current: false,
  },
  {
    eyebrow: "PARTNERS",
    title: "Partner With ZoikoTech",
    description: "Propose a partnership or integration.",
    cta: "Go to Partner With ZoikoTech",
    href: "/partners",
    image: "/api-sdk-docs/dest-partner.webp",
    current: false,
  },
] as const;

export function HelpAndStatusSection() {
  return (
    <section
      id="help"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:9236) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              HELP &amp; STATUS
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Get unstuck
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Developer help, integration guidance and live service health — each
            in its own place.
          </p>
        </div>

        {/* Four Destination Cards (#1724:9245) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {helpCards.map((card) => {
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
                    src={card.image}
                    alt={card.title}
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

                <div
                  className={`flex flex-1 flex-col gap-[6px] p-5 ${
                    card.current ? "bg-white" : ""
                  }`}
                >
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                    {card.eyebrow}
                  </span>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]">
                    {card.title}
                  </h3>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    {card.description}
                  </p>
                  <div className="mt-auto flex items-center gap-[6px] pt-2 font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-[#1E6E73]">
                    <span>{card.cta}</span>
                    {!card.current && (
                      <img
                        src="/api-sdk-docs/icon-arrow-teal-sm.svg"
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

            if (card.current || !card.href) {
              return (
                <div
                  key={card.title}
                  className="flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-[#EEFAF8]"
                >
                  {inner}
                </div>
              );
            }

            return (
              <Link
                key={card.title}
                href={card.href}
                className="group flex min-h-[316.12px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white transition-colors hover:border-[#1E6E73]/45"
              >
                {inner}
              </Link>
            );
          })}
        </div>

        {/* Amber Status Note (#1724:9305) */}
        <div className="mt-[22px] flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <img
            src="/api-sdk-docs/icon-banner-amber.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#6B5216]">
            Live service health lives on System Status — no uptime figures are
            shown on reference pages.
          </p>
        </div>
      </div>
    </section>
  );
}
