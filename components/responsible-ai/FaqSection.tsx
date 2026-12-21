"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type React from "react";

const faqItems = [
  {
    question: "Does Zoiko Tech use AI?",
    answer:
      "Zoiko Tech builds AI-powered platforms. Product-level AI coverage will be published per product once verified.",
  },
  {
    question: "Is a human always involved?",
    answer:
      "Not necessarily. Human oversight is a principle applied where outcomes matter; it doesn’t mean every output is reviewed by a person.",
  },
  {
    question: "Are your models audited?",
    answer: "No audits or certifications are claimed on this page.",
  },
  {
    question: "Can AI make mistakes?",
    answer:
      "Yes. AI output can be wrong or biased — review important results before relying on them.",
  },
  {
    question: "How do I report a security issue with an AI feature?",
    answer:
      "Use Responsible Disclosure for vulnerabilities. AI behavior concerns use the AI concern route once it opens.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13924) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Responsible AI questions
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Plain answers, tied to what’s actually published.
          </p>
        </div>

        {/* Left Portrait Card + Right Accordion (#1746:13933) */}
        <div
          className="mt-[44px] grid grid-cols-1 items-start gap-[48px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "479.4px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          {/* Portrait Card (#1746:13934) */}
          <div
            className="relative h-[440px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/responsible-ai/rai-faq.webp"
              alt="AI with people at the center"
              fill
              sizes="(max-width: 1024px) 100vw, 479px"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <div className="absolute bottom-5 left-[22px] right-[22px] z-10">
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-semibold leading-[26.6px] text-white">
                AI with people at the center.
              </p>
              <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Principles first, claims only when proven.
              </p>
            </div>
          </div>

          {/* Right Accordion (#1746:13945) */}
          <div className="flex flex-col gap-3">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[16px] border-[0.8px] bg-white transition-all ${
                    isOpen
                      ? "border-[#A8DDD6] shadow-[0_18px_40px_0_rgba(1,34,38,0.08)]"
                      : "border-[#D5E8E6]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-[22px] py-5 text-left"
                  >
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold text-[#0B1F22]">
                      {item.question}
                    </span>
                    <Image
                      src="/responsible-ai/rai-chevron-down.svg"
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
                    <div className="px-[22px] pb-5">
                      <p className="font-[family-name:var(--font-poppins)] text-[15px] leading-[24.75px] text-[#51666A]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Centered Link Button (#1746:13992) */}
        <div className="flex justify-center pt-[22px]">
          <Link
            href="/industry-specific-solutions"
            className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] border-[0.8px] border-[#1E6E73] bg-white px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#1E6E73] transition hover:bg-[#F4FCFB]"
          >
            <span>Explore Zoiko Tech solutions</span>
            <svg
              width="17"
              height="17"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3.54297 8.5H13.4596M9.20964 12.75L13.4596 8.5L9.20964 4.25"
                stroke="currentColor"
                strokeWidth="1.275"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
