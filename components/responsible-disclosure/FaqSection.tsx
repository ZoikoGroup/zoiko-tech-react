"use client";

import Image from "next/image";
import { useState } from "react";
import type React from "react";

const faqItems: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Am I authorized to test Zoiko Tech systems?",
    answer: (
      <>
        No authorization is granted by this page. Testing permissions will be
        defined
        <br className="hidden lg:inline" /> only by the approved published
        policy.
      </>
    ),
  },
  {
    question: "Is there a bug bounty?",
    answer: "No. No reward or bounty program is offered.",
  },
  {
    question: "What if someone already reported it?",
    answer: (
      <>
        Duplicate reports are handled during triage. We won’t reveal details of
        other
        <br className="hidden lg:inline" /> submissions.
      </>
    ),
  },
  {
    question: "When can I publish my findings?",
    answer: (
      <>
        Please coordinate with Zoiko Tech before public disclosure. Timing would
        be
        <br className="hidden lg:inline" /> agreed case by case.
      </>
    ),
  },
  {
    question: "Will my report be kept confidential?",
    answer: (
      <>
        Reports should be shared only through the verified secure channel, once
        <br className="hidden lg:inline" /> available. Don’t include personal
        data.
      </>
    ),
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1774:15768) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Disclosure questions
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Answers limited to what’s approved.
          </p>
        </div>

        {/* Left Portrait Card + Right Accordion (#1774:15777) */}
        <div
          className="mt-[44px] grid grid-cols-1 items-start gap-[48px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "479.4px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          {/* Portrait Card (#1774:15778) */}
          <div
            className="relative h-[440px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/responsible-disclosure/rd-faq.webp"
              alt="Report safely, together"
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
                Report safely, together.
              </p>
              <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Good-faith research makes everyone safer.
              </p>
            </div>
          </div>

          {/* Right Accordion (#1774:15789) */}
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
                      src="/responsible-disclosure/rd-chevron-down.svg"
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
      </div>
    </section>
  );
}
