"use client";

import { useState } from "react";
import Image from "next/image";

const FAQ_ITEMS = [
  {
    question: "What exactly is included?",
    answer:
      "The capability clusters are proposed groupings. Specific scope is confirmed during evaluation — no SKUs or availability are implied here.",
  },
  {
    question: "Which integrations are supported?",
    answer:
      "Supported integrations appear on Integrations and API & SDK Docs once verified.",
  },
  {
    question: "How is an engagement run?",
    answer:
      "The reference pattern above is illustrative. Actual engagements are agreed case by case.",
  },
  {
    question: "How is our data handled?",
    answer:
      "Data responsibilities are defined in agreements. See Security for published information.",
  },
  {
    question: "What support is included?",
    answer:
      "Support arrangements are agreed per engagement. No service levels are promised here.",
  },
  {
    question: "How long does it take?",
    answer: "Timelines depend on scope and are agreed during evaluation.",
  },
];

export default function TechSaasFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Technology &amp; SaaS questions
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Answered without promises we can’t keep.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] xl:grid-cols-[564.40px_763.60px] xl:gap-[48px]">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[24px] bg-[#012226] lg:h-[705.5px]">
            <Image
              src="/technology-saas-solutions/faq-photo.webp"
              alt="Modern software, honestly evaluated"
              fill
              sizes="(max-width: 1024px) 100vw, 565px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <div className="absolute bottom-[22px] left-[22px] right-[22px]">
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-semibold leading-[26.6px] text-white">
                Modern software, honestly evaluated.
              </p>
              <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Fit first, claims later.
              </p>
            </div>
          </div>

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
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-[22px] py-[20px] text-left"
                  >
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold text-[#0B1F22]">
                      {item.question}
                    </span>
                    <Image
                      src="/technology-saas-solutions/icon-chevron-down.svg"
                      alt=""
                      width={20}
                      height={20}
                      className={`h-[20px] w-[20px] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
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
    </section>
  );
}
