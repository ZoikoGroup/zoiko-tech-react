"use client";

import Image from "next/image";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "Are there resources I can read today?",
    answer:
      "The resource library is being prepared. Published technical references are available in API & SDK Docs and Integrations.",
  },
  {
    question: "Are resources gated?",
    answer:
      "No gating is planned on this page. If any resource ever requires sign-up, it will say so clearly.",
  },
  {
    question: "Where are case studies?",
    answer:
      "Case studies will have their own page once customer-approved stories are ready.",
  },
  {
    question: "I need help with a product — is this the right place?",
    answer: "For product help, go to Help & Support.",
  },
] as const;

export function ResourcesFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Header Row (#1828:9066) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Resources questions
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Honest answers about what’s available.
          </p>
        </div>

        {/* Left Tall Photo + Right Accordion (#1828:9075) */}
        <div
          className="grid grid-cols-1 items-start gap-[48px] pt-[44px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "479.40fr 648.60fr",
            } as React.CSSProperties
          }
        >
          {/* Left Photo Card (#1828:9076) */}
          <div
            className="relative h-[420px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/resources/res-faq-photo.webp"
              alt="Learning, organized honestly"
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
                Learning, organized honestly.
              </p>
              <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Real resources, clearly labelled.
              </p>
            </div>
          </div>

          {/* Right Accordion (#1828:9087) */}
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
                      src="/resources/res-faq-chevron.svg"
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
    </section>
  );
}
