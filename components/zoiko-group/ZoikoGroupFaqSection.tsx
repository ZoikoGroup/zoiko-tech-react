"use client";

import Image from "next/image";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "Who owns Zoiko Tech?",
    a: "Zoiko Tech Inc. is a Zoiko Group company. Further ownership details are shown only once verified.",
  },
  {
    q: "Which entity do I contract with?",
    a: "For Zoiko Tech products and services, you contract with Zoiko Tech.",
  },
  {
    q: "Does Zoiko Tech support other group products?",
    a: "No. Zoiko Tech supports its own products. Other businesses support theirs.",
  },
  {
    q: "Do group careers include Zoiko Tech?",
    a: "Zoiko Tech careers name Zoiko Tech as the employer. Group-wide employment isn’t implied.",
  },
  {
    q: "Where does Zoiko Tech operate?",
    a: "See Global Presence. A group location doesn’t automatically mean a Zoiko Tech office.",
  },
];

export function ZoikoGroupFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="w-full bg-white py-20 lg:py-[96px]">
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1F22] sm:text-[42px]">
              Group questions
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A] lg:pb-1">
            Ownership, entities and scope.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-[44px] lg:grid-cols-[564.4fr_763.6fr] lg:gap-[48px]">
          {/* Left Photo */}
          <div className="relative h-[420px] w-full overflow-hidden rounded-[24px] bg-[#012226] sm:h-[540px] lg:h-[705.5px]">
            <Image
              src="/zoiko-group/faq-visual.webp"
              alt="Part of a group, clear on its role"
              fill
              sizes="(max-width: 1024px) 100vw, 565px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <div className="absolute inset-x-0 bottom-0 p-[22px]">
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-semibold leading-[26.6px] text-white">
                Part of a group. Clear on its role.
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Entity-specific, always.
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
                  className={`overflow-hidden rounded-[16px] border-[0.8px] transition-all ${
                    isOpen
                      ? "border-[#A8DDD6] bg-white shadow-[0px_18px_40px_0px_rgba(1,34,38,0.08)]"
                      : "border-[#D5E8E6] bg-white hover:border-[#A8DDD6]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[1.35] text-[#0B1F22]">
                      {item.q}
                    </span>
                    <Image
                      src={
                        isOpen
                          ? "/zoiko-group/icon-faq-minus.svg"
                          : "/zoiko-group/icon-faq-plus.svg"
                      }
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 shrink-0"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-0">
                      <p className="font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#51666A]">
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
