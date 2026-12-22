"use client";

import Image from "next/image";
import { useState } from "react";

const supplierFaq = [
  {
    question: "Who can supply Zoiko Tech?",
    answer:
      "Organizations offering goods or services in categories Zoiko Tech may source. Fit is confirmed only through Procurement’s assessment.",
  },
  {
    question: "How do I express interest?",
    answer:
      "Through the supplier inquiry route once it’s enabled. Until then, no submissions are accepted on this page.",
  },
  {
    question: "Does an inquiry guarantee selection?",
    answer:
      "No. An inquiry doesn’t guarantee approval, a tender invitation or a contract.",
  },
  {
    question: "Are there open tenders?",
    answer: "No public opportunities are listed right now.",
  },
  {
    question: "I want to resell Zoiko Tech — is this the right page?",
    answer:
      "No — reselling is covered on Resellers & Channels. This page is for organizations that want to supply Zoiko Tech.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Supplier questions
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Short, direct answers.
          </p>
        </div>

        {/* Left photo + Right 5-item accordion */}
        <div className="grid grid-cols-1 items-start gap-[36px] pt-[44px] lg:grid-cols-[minmax(0,479.4fr)_minmax(0,648.6fr)] lg:gap-[48px]">
          <div
            className="relative h-[420px] w-full overflow-hidden rounded-[24px] sm:h-[520px] lg:h-[599.25px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/supplier/faq-team.webp"
              alt="Clear routes for suppliers"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <div className="absolute inset-x-[22px] bottom-[20px] z-10">
              <p className="font-plus-jakarta text-[19px] font-semibold leading-[26.6px] text-white">
                Clear routes for suppliers.
              </p>
              <p className="pt-[6px] font-poppins text-[13px] font-medium text-[#C4D9D7]">
                No hidden tenders, no surprises.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            {supplierFaq.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[16px] border bg-white transition-all ${
                    isOpen
                      ? "border-[#A8DDD6] shadow-[0px_18px_40px_0px_rgba(1,34,38,0.08)]"
                      : "border-[#D5E8E6]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-[16px] px-[22px] py-[20px] text-left"
                  >
                    <span className="font-plus-jakarta text-[17px] font-semibold text-[#0B1F22]">
                      {item.question}
                    </span>
                    <Image
                      src="/supplier/icon-faq-chevron.svg"
                      alt=""
                      width={20}
                      height={20}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-[22px] pb-[20px]">
                      <p className="font-poppins text-[15px] font-normal leading-[24.75px] text-[#51666A]">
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
