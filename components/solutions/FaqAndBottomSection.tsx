"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "Which solution is right for me?",
    answer:
      "Start with the challenge you’re solving, then review each area’s scope. Our team can help you assess fit.",
  },
  {
    question: "Can solutions be customized?",
    answer:
      "Fit and configuration depend on the solution area and are discussed during evaluation. No specific customization is promised here.",
  },
  {
    question: "How does implementation work?",
    answer:
      "Implementation approach varies by solution and is agreed during evaluation.",
  },
  {
    question: "Are healthcare solutions clinically approved?",
    answer:
      "No clinical or medical-device claims are made on this page. Regulated use requires separate review.",
  },
  {
    question: "What happens after I get in touch?",
    answer:
      "Our team reviews your needs. No response time is promised on this page.",
  },
] as const;

const PHOTO_STRIP = [
  {
    tag: "TECHNOLOGY",
    caption: "Modern software",
    image: "/solutions/sol-strip-1.webp",
  },
  {
    tag: "WORKFORCE",
    caption: "Teams that flow",
    image: "/solutions/sol-strip-2.webp",
  },
  {
    tag: "COMMERCE",
    caption: "Customers first",
    image: "/solutions/sol-strip-3.webp",
  },
  {
    tag: "CARE",
    caption: "Thoughtful by design",
    image: "/solutions/sol-strip-4.webp",
  },
] as const;

const JUMP_TO_LINKS = [
  {
    label: "Technology & SaaS",
    href: "#family-technology",
    icon: "/solutions/sol-jump-1.svg",
  },
  {
    label: "Workforce & Productivity",
    href: "#family-workforce",
    icon: "/solutions/sol-jump-2.svg",
  },
  {
    label: "Business Operations",
    href: "#family-operations",
    icon: "/solutions/sol-jump-3.svg",
  },
  {
    label: "Customer & Local Commerce",
    href: "#family-commerce",
    icon: "/solutions/sol-jump-4.svg",
  },
  {
    label: "Healthcare & AgeTech",
    href: "#family-healthcare",
    icon: "/solutions/sol-jump-5.svg",
  },
] as const;

export function FaqAndBottomSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* 7. FAQ & Next Step Banner Section (#1825:4730) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          {/* Header Row (#1825:4732) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                FAQ
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Solutions questions
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Answered only from what’s approved.
            </p>
          </div>

          {/* Left Photo + Right Accordion (#1825:4741) */}
          <div
            className="grid grid-cols-1 items-start gap-[48px] pt-[44px] lg:[grid-template-columns:var(--lg-cols)]"
            style={
              {
                "--lg-cols": "479.40fr 648.60fr",
              } as React.CSSProperties
            }
          >
            {/* Left Photo Card (#1825:4742) */}
            <div
              className="relative h-[420px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/solutions/sol-faq-photo.webp"
                alt="Solutions start with your problem"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
                }}
              />
              <div className="absolute bottom-[22px] left-[22px] right-[22px]">
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-semibold leading-[26.6px] text-white">
                  Solutions start with your problem.
                </p>
                <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                  Clear scope, honest claims.
                </p>
              </div>
            </div>

            {/* Right Accordion (#1825:4753) */}
            <div className="flex flex-col gap-[12px]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`rounded-[16px] border-[0.8px] bg-white transition-all ${
                      isOpen
                        ? "border-[#A8DDD6] shadow-[0_18px_40px_0_rgba(1,34,38,0.08)]"
                        : "border-[#D5E8E6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-[22px] py-[20px] text-left"
                    >
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold text-[#0B1F22]">
                        {item.question}
                      </span>
                      <Image
                        src="/solutions/sol-faq-chevron.svg"
                        alt=""
                        width={20}
                        height={20}
                        className={`shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="px-[22px] pb-[20px]">
                        <p className="font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#51666A]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dark Next Step Banner (#1825:4795) */}
          <div className="pt-[28px]">
            <div
              className="grid grid-cols-1 overflow-hidden rounded-[30px] bg-[#012226] lg:min-h-[360px] lg:[grid-template-columns:var(--lg-cols)]"
              style={
                {
                  "--lg-cols": "646.80fr 529.20fr",
                } as React.CSSProperties
              }
            >
              {/* Left Copy (#1825:4796) */}
              <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-[52px]">
                <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                  Next step
                </p>

                <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
                  Discuss your needs
                </h2>

                <p className="pt-[12px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#C4D9D7]">
                  Tell us about your challenge and we’ll help you find the right
                  solution area.
                </p>

                <div className="flex flex-wrap items-center gap-[12px] pt-[24px]">
                  <Link
                    href="/contact-us"
                    className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
                  >
                    <span>Discuss your needs</span>
                    <Image
                      src="/solutions/sol-arrow-right-17-dark.svg"
                      alt=""
                      width={17}
                      height={17}
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/partners"
                    className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-white/10"
                  >
                    Partner with us
                  </Link>
                </div>
              </div>

              {/* Right Photo (#1825:4814) */}
              <div
                className="relative min-h-[260px] w-full lg:min-h-[360px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/solutions/sol-cta-photo.webp"
                  alt="Business conversation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 530px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Photo Strip Section (#1825:4075) */}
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

      {/* 9. Bottom Jump To Navigation Bar (#1825:4037) */}
      <nav
        aria-label="Solution families"
        className="flex min-h-[211px] w-full items-center border-b-[0.8px] border-[#D5E8E6] bg-[#EEFAF8] py-[44px]"
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <p className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase leading-[17px] tracking-[0.16em] text-[#51666A]">
            Jump to
          </p>

          <div className="pt-[17px]">
            <div className="flex flex-wrap items-center gap-[10px] py-[22px]">
              {JUMP_TO_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-[8px] rounded-full border-[0.8px] border-[#D5E8E6] bg-white px-[16px] py-[10px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22] transition hover:border-[#1E6E73]/50 hover:text-[#1E6E73]"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
