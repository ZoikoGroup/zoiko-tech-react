"use client";

import Image from "next/image";
import { useState } from "react";

const faqItems = [
  {
    question: "Is Zoiko Tech certified?",
    answer:
      "No certification is shown on this page. Certifications will appear only with a valid certificate, scope and expiry date.",
  },
  {
    question: "How do I report a vulnerability?",
    answer:
      "Through Responsible Disclosure. Please don’t send vulnerability details through support or social channels.",
  },
  {
    question: "Can I get audit reports?",
    answer:
      "Evidence requests aren’t open yet. When they are, restricted documents will require an authorized request.",
  },
  {
    question: "Is my product covered?",
    answer:
      "Product-specific security records aren’t published yet. Coverage will be stated per product.",
  },
  {
    question: "Where can I see outages?",
    answer: "On System Status, which owns service health and incidents.",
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
        {/* Section Header (#1731:12688) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Security questions
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Answer-first, and honest about what isn’t published yet.
          </p>
        </div>

        {/* Left Portrait Card + Right Accordion (#1731:12697) */}
        <div className="mt-[44px] grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[479.4px_minmax(0,1fr)]">
          {/* Portrait Card (#1731:12698) */}
          <div
            className="relative h-[440px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/security/sec-faq.webp"
              alt="Security, explained honestly"
              fill
              sizes="(max-width: 1024px) 100vw, 479px"
              className="object-cover brightness-[1.06] contrast-[1.1]"
            />
            <div
              className="pointer-events-none absolute inset-0 mix-blend-color"
              style={{ backgroundColor: "rgba(0, 220, 232, 0.62)" }}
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
                Security, explained honestly.
              </p>
              <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Verified claims only — nothing inflated.
              </p>
            </div>
          </div>

          {/* Right Accordion (#1731:12709) */}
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
                          ? "/security/sec-icon-faq-open.svg"
                          : "/security/sec-icon-faq-closed.svg"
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
