import Image from "next/image";
import Link from "next/link";
import type React from "react";

const bottomDestinations = [
  {
    eyebrow: "TRUST & SECURITY · 01",
    title: "Security",
    description: "Security program and product security information.",
    cta: "Go to Security",
    href: "/security",
    image: "/responsible-ai/rai-nav-security.webp",
    current: false,
  },
  {
    eyebrow: "TRUST & SECURITY · 02",
    title: "Responsible AI",
    description: "AI governance, oversight and transparency.",
    cta: "You are here",
    href: null,
    image: "/responsible-ai/rai-nav-rai.webp",
    current: true,
  },
  {
    eyebrow: "TRUST & SECURITY · 03",
    title: "Responsible Disclosure",
    description: "Report suspected security vulnerabilities.",
    cta: "Go to Responsible Disclosure",
    href: "/security-identity-assurance",
    image: "/responsible-ai/rai-nav-disclosure.webp",
    current: false,
  },
  {
    eyebrow: "OPERATIONS",
    title: "System Status",
    description: "Live service health and incidents.",
    cta: "Go to System Status",
    href: "/status",
    image: "/responsible-ai/rai-nav-status.webp",
    current: false,
  },
] as const;

export function ConcernsCtaSection() {
  return (
    <section
      id="concerns"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Dark Concerns CTA Card (#1746:13827) */}
        <div
          className="grid grid-cols-1 overflow-hidden rounded-[26px] bg-[#012226] lg:min-h-[353.24px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "646.8px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          <div className="flex flex-col justify-center p-7 sm:p-[44px]">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              Concerns &amp; feedback
            </p>
            <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px] sm:leading-[38.08px]">
              Questions about responsible AI?
            </h2>
            <p className="pt-3 font-[family-name:var(--font-poppins)] text-[16px] leading-[26.4px] text-[#C4D9D7]">
              If an AI feature behaved in a way that seems harmful, unfair or
              wrong, we want to hear about it. A dedicated route will open once
              it’s staffed.
            </p>

            <div className="flex flex-wrap items-stretch gap-3 pt-[22px]">
              <Link
                href="/contact-us"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
              >
                <span>Share an AI concern</span>
                <Image
                  src="/responsible-ai/rai-arrow-right-17.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="brightness-0"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/security-identity-assurance"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-white/10"
              >
                Report a security vulnerability
              </Link>
            </div>

            <div className="flex items-start gap-2 pt-4">
              <Image
                src="/responsible-ai/rai-info-light-18.svg"
                alt=""
                width={18}
                height={18}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#C4D9D7]">
                Never include passwords, secrets or confidential personal data
                in feedback.
              </p>
            </div>
          </div>

          <div
            className="relative min-h-[240px] w-full overflow-hidden lg:min-h-[353.24px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/responsible-ai/rai-cta.webp"
              alt="Team discussing feedback"
              fill
              sizes="(max-width: 1024px) 100vw, 530px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom 4 Trust & Security Navigation Cards (#1746:13858) */}
        <div className="pt-6">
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
                          src="/responsible-ai/rai-arrow-right-16.svg"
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
