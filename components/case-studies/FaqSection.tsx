"use client";

import Image from "next/image";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "Why are there no case studies yet?",
    a: "We publish only with current customer permission and verified evidence. None meet that bar yet.",
  },
  {
    q: "Can I expect the same results?",
    a: "No. Outcomes apply to a specific customer, scope and period, and are never promised for others.",
  },
  {
    q: "Are the quotes real?",
    a: "Every quote will be approved and attributed. None are shown until then.",
  },
  {
    q: "Can my organization be featured?",
    a: "Talk to our team — any story needs your written approval and verified evidence.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="py-[50px] scroll-mt-24"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-11">
          <div>
            <p className="font-poppins text-[14px] sm:text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A] mb-2">
              FAQ
            </p>
            <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              Case study questions
            </h2>
          </div>
          <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
            Honest about what’s available.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,564fr)_minmax(0,764fr)] gap-8 lg:gap-12 items-start">
          {/* Left Photo Card */}
          <div className="relative h-[380px] lg:h-[705px] rounded-[24px] overflow-hidden bg-[#012226]">
            <Image
              src="/case-studies/hero-specimen-main.webp"
              alt="Customer story planning discussion"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 564px"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <div className="absolute bottom-[22px] left-[22px] right-[22px]">
              <p className="font-plus-jakarta text-[19px] font-semibold leading-[1.4] text-white">
                Stories you can trust.
              </p>
              <p
                className="mt-1.5 font-poppins text-[13px] font-medium text-[#C4D9D7]"
                style={{ color: "#C4D9D7" }}
              >
                Permission first. Evidence always.
              </p>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-[16px] border bg-white transition-all duration-200 ${
                    isOpen
                      ? "border-[#A8DDD6] shadow-[0_18px_40px_0_rgba(1,34,38,0.08)]"
                      : "border-[#D5E8E6] hover:border-[#B7DCD7]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-[22px] py-[20px] text-left"
                  >
                    <span className="font-plus-jakarta text-[17px] font-semibold text-[#0B1F22] leading-[1.35]">
                      {item.q}
                    </span>
                    <Image
                      src="/case-studies/icon-faq-toggle.svg"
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
                      <p className="font-poppins text-[15px] leading-[24.75px] text-[#51666A]">
                        {item.a}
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
