import Image from "next/image";
import Link from "next/link";

const PHOTO_STRIP = [
  {
    tag: "COMPUTE",
    caption: "Solid foundations",
    image: "/technology/tech-strip-1.webp",
  },
  {
    tag: "AI",
    caption: "Governed by design",
    image: "/technology/tech-strip-2.webp",
  },
  {
    tag: "BUILD",
    caption: "Integrated thoughtfully",
    image: "/technology/tech-strip-3.webp",
  },
  {
    tag: "SECURE",
    caption: "Protected throughout",
    image: "/technology/tech-strip-4.webp",
  },
] as const;

const DEEP_LINKS = [
  {
    title: "Integrations",
    description: "Supported integration catalog and patterns.",
    cta: "Go to Integrations →",
    href: "/integrations",
    icon: "/technology/tech-deep-1.svg",
  },
  {
    title: "API & SDK Docs",
    description: "Authoritative API and SDK references.",
    cta: "Go to API & SDK Docs →",
    href: "/api-sdk-docs",
    icon: "/technology/tech-deep-2.svg",
  },
  {
    title: "Platform Ecosystem",
    description: "Platform relationships and interoperability.",
    cta: "Not yet published",
    href: null,
    icon: "/technology/tech-deep-3.svg",
  },
  {
    title: "Security",
    description: "Security program and product security information.",
    cta: "Go to Security →",
    href: "/security",
    icon: "/technology/tech-deep-4.svg",
  },
  {
    title: "Responsible AI",
    description: "AI governance principles and oversight.",
    cta: "Go to Responsible AI →",
    href: "/responsible-ai",
    icon: "/technology/tech-deep-5.svg",
  },
  {
    title: "AI Safety & Governance",
    description: "Technology detail page for AI assurance.",
    cta: "Not yet published",
    href: null,
    icon: "/technology/tech-deep-6.svg",
  },
] as const;

export function PhotoStripAndDeepLinksSection() {
  return (
    <>
      {/* 7. Photo Strip Section (#1827:6411) */}
      <section className="w-full overflow-hidden">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "434.08fr 333.92fr 333.91fr 434.09fr",
            } as React.CSSProperties
          }
        >
          {PHOTO_STRIP.map((item) => (
            <figure
              key={item.tag}
              className="relative h-[240px] w-full overflow-hidden sm:h-[280px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
                }}
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-[20px] left-[20px] right-[20px]">
                <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                  {item.tag}
                </p>
                <p className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-white">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 8. Go Deeper Section (#1825:5735) */}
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
                Integration, ecosystem &amp; trust
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Go deeper
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Technical references and trust information, each in its
              authoritative place.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[44px] md:grid-cols-2 lg:grid-cols-3">
            {DEEP_LINKS.map((card) => {
              const isPublished = card.href !== null;
              const inner = (
                <>
                  <div
                    className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] ${
                      isPublished ? "bg-[#012226]" : "bg-[#EEF1F2]"
                    }`}
                  >
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]">
                    {card.title}
                  </h3>

                  <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                    {card.description}
                  </p>

                  <div className="mt-auto pt-1 font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#1E6E73]">
                    {card.cta}
                  </div>
                </>
              );

              if (!card.href) {
                return (
                  <div
                    key={card.title}
                    className="flex min-h-[196px] flex-col gap-[10px] rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-white p-[24px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
                  >
                    {inner}
                  </div>
                );
              }

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="flex min-h-[196px] flex-col gap-[10px] rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[24px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1E6E73]/50"
                >
                  {inner}
                </Link>
              );
            })}
          </div>

          {/* Amber Disclaimer (#1825:5823) */}
          <div className="pt-[22px]">
            <div className="flex items-start gap-[12px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
              <Image
                src="/technology/tech-notice-amber-18.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
                No compliance, certification or interoperability claims are made
                on this page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
