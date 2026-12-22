import Image from "next/image";
import Link from "next/link";

const EDITORIAL_PATHWAYS = [
  {
    title: "Case Studies",
    description: "Outcome evidence, shared with permission.",
    status: "Not yet published",
    href: null,
    image: "/resources/res-path-cases.webp",
  },
  {
    title: "Newsroom",
    description: "Official Zoiko Tech news.",
    status: "Go to Newsroom →",
    href: "/company-newsroom",
    image: "/resources/res-path-newsroom.webp",
  },
  {
    title: "Press & Media",
    description: "Media inquiries and approved assets.",
    status: "Not yet published",
    href: null,
    image: "/resources/res-path-press.webp",
  },
  {
    title: "Support",
    description: "Help for existing customers.",
    status: "Go to Support →",
    href: "/help-support",
    image: "/resources/res-path-support.webp",
  },
] as const;

const RELATED_LEARNING = [
  {
    title: "API & SDK Docs",
    subtitle: "Technical references",
    href: "/api-sdk-docs",
    icon: "/resources/res-rel-api.svg",
  },
  {
    title: "Integrations",
    subtitle: "Patterns and catalog",
    href: "/integrations",
    icon: "/resources/res-rel-integrations.svg",
  },
  {
    title: "Security",
    subtitle: "Security information",
    href: "/security",
    icon: "/resources/res-rel-security.svg",
  },
  {
    title: "Responsible AI",
    subtitle: "AI principles",
    href: "/responsible-ai",
    icon: "/resources/res-rel-ai.svg",
  },
] as const;

export function PathwaysAndLearningSection() {
  return (
    <>
      {/* 5. Editorial Pathways Section (#1828:8993) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Editorial pathways
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Looking for something specific?
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Case studies, news, media and support each live in their own
              place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
            {EDITORIAL_PATHWAYS.map((card) => {
              const isPublished = card.href !== null;
              const inner = (
                <>
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  />
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 282px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.9) 100%)",
                    }}
                  />

                  <div className="relative z-10 p-[20px]">
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-white">
                      {card.title}
                    </h3>
                    <p className="pt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7]">
                      {card.description}
                    </p>
                    <p
                      className={`pt-[10px] font-[family-name:var(--font-poppins)] text-[13.5px] font-semibold leading-[22.27px] ${
                        isPublished ? "text-[#2FE0C8]" : "text-[#F2C978]"
                      }`}
                    >
                      {card.status}
                    </p>
                  </div>
                </>
              );

              if (!card.href) {
                return (
                  <div
                    key={card.title}
                    className="group relative flex h-[260px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226] opacity-85"
                  >
                    {inner}
                  </div>
                );
              }

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group relative flex h-[260px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Related Learning & Next Step CTA (#1828:8994) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Related learning
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Published references you can use today
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              These destinations are live and maintained separately.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[12px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_LEARNING.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="flex min-h-[78.4px] items-center gap-[12px] rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-[16px] transition hover:border-[#1E6E73]/50"
              >
                <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-snug text-[#0B1F22]">
                    {item.title}
                  </p>
                  <p className="font-[family-name:var(--font-poppins)] text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Dark Next Step Banner (#1828:9046) */}
          <div className="pt-[48px]">
            <div
              className="flex flex-col items-start justify-between gap-6 rounded-[26px] px-7 py-8 sm:px-[40px] sm:py-[36px] lg:flex-row lg:items-center"
              style={{
                background:
                  "linear-gradient(120deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                  Next step
                </p>
                <h2 className="pt-[6px] font-[family-name:var(--font-plus-jakarta)] text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[30px] sm:leading-[33.6px]">
                  Explore what Zoiko Tech can do
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-[12px]">
                <Link
                  href="/solutions"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
                >
                  <span>Explore solutions</span>
                  <Image
                    src="/resources/res-arrow-right-17-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-white/10"
                >
                  Talk to our team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
