"use client";

import Image from "next/image";
import { useState } from "react";

const faqItems = [
  {
    question: "Which integrations are available?",
    answer:
      "None are listed as verified yet. Each will appear with its type, owner, lifecycle and compatibility once approved.",
  },
  {
    question: "Are the patterns supported integrations?",
    answer:
      "No. They’re illustrative designs to help you plan, not products or connectors.",
  },
  {
    question: "Where are endpoint details?",
    answer: "In API & SDK Docs, once references are published.",
  },
  {
    question: "Can I propose a new integration?",
    answer:
      "Yes — through Partner With ZoikoTech. Proposing doesn’t imply approval.",
  },
  {
    question: "Who supports a partner-maintained connector?",
    answer:
      "The partner that maintains it. Each verified listing will name its support owner.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:10627) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Integration questions
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Direct answers about what’s listed and what isn’t.
          </p>
        </div>

        {/* Left Portrait Card + Right Accordion (#1724:10636) */}
        <div className="mt-[44px] grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[479.4px_minmax(0,1fr)]">
          {/* Portrait Photo Card (#1724:10637) */}
          <div
            className="relative h-[440px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/integrations/faq-integrations.webp"
              alt="Connect with confidence"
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
                Connect with confidence.
              </p>
              <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Clear labels, no hidden constraints.
              </p>
            </div>
          </div>

          {/* Right Accordion (#1724:10648) */}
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
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-[22px] py-5 text-left"
                  >
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold text-[#0B1F22]">
                      {item.question}
                    </span>
                    <img
                      src={
                        isOpen
                          ? "/integrations/icon-faq-open.svg"
                          : "/integrations/icon-faq-closed.svg"
                      }
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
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
