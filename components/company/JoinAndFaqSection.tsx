"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ROUTE_CARDS = [
  {
    title: "Careers",
    description: "Explore roles and how we hire.",
    href: "/careers",
    image: "/company/co-route-1.webp",
    icon: "/company/co-route-icon-1.svg",
  },
  {
    title: "Partners",
    description: "Explore partnership paths.",
    href: "/partners",
    image: "/company/co-route-2.webp",
    icon: "/company/co-route-icon-2.svg",
  },
  {
    title: "Press & media",
    description: "Official news and media routes.",
    href: "/company-newsroom",
    image: "/company/co-route-3.webp",
    icon: "/company/co-route-icon-3.svg",
  },
  {
    title: "Contact",
    description: "Reach the right team.",
    href: "/contact-us",
    image: "/company/co-cap-solutions.webp",
    icon: "/company/co-route-icon-4.svg",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "What does Zoiko Tech do?",
    answer:
      "Zoiko Tech delivers enterprise SaaS, AI-powered platforms and intelligent infrastructure. See Solutions and Technology for details.",
  },
  {
    question: "Where is Zoiko Tech based?",
    answer:
      "Global HQ in Sacramento, California, and European HQ in London. Global Presence explains offices and service markets.",
  },
  {
    question: "Is Zoiko Tech certified?",
    answer:
      "No certifications are claimed on this page. See Security for published information.",
  },
  {
    question: "How do I contact the right team?",
    answer: "Choose a route above — Careers, Partners, Press or Contact.",
  },
] as const;

export function JoinAndFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Header Row (#1828:7645) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
              Join &amp; collaborate
            </p>
            <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Choose your route
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Each intent has its own destination — no catch-all form.
          </p>
        </div>

        {/* 4 Dark Route Cards (#1828:7654) */}
        <div className="grid grid-cols-1 gap-[16px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
          {ROUTE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex h-[280px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
            >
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
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />

              <div className="relative z-10 p-[20px]">
                <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#2FE0C8]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-white">
                  {card.title}
                </h3>

                <p className="pt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7]">
                  {card.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* FAQ Block (#1828:7715) */}
        <div className="pt-[56px]">
          <div
            className="grid grid-cols-1 items-start gap-[48px] lg:[grid-template-columns:var(--lg-cols)]"
            style={
              {
                "--lg-cols": "479.40fr 648.60fr",
              } as React.CSSProperties
            }
          >
            {/* Left Tall Photo Card (#1828:7716) */}
            <div
              className="relative h-[420px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/company/co-faq-photo.webp"
                alt="Engineering the future"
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
                  Engineering the future.
                </p>
                <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                  Across borders. At scale.
                </p>
              </div>
            </div>

            {/* Right Accordion (#1828:7727) */}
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
                        src="/company/co-faq-chevron.svg"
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
        </div>
      </div>
    </section>
  );
}
