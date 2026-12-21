"use client";

import Image from "next/image";
import { useState } from "react";

const glossaryTerms = [
  {
    term: "Reseller",
    definition: "Buys and resells to its own customers.",
  },
  {
    term: "Distributor",
    definition: "Supplies a network of downstream resellers.",
  },
  {
    term: "Referral partner",
    definition: "Introduces customers; doesn’t resell.",
  },
  {
    term: "Supplier",
    definition: "Provides goods or services to Zoiko Tech — see Suppliers.",
  },
] as const;

const faqItems = [
  {
    question: "What is a reseller?",
    answer:
      "A reseller buys approved offerings and sells them to its own customers, under a separate signed agreement.",
  },
  {
    question: "Who can inquire?",
    answer:
      "Organizations interested in reselling, distribution, referral or services-led collaboration can start a conversation through Partner With ZoikoTech.",
  },
  {
    question: "Is partnership guaranteed?",
    answer:
      "No. Every inquiry is reviewed, and a relationship exists only once a separate agreement is signed.",
  },
  {
    question: "Are margins or discounts published?",
    answer:
      "No. Commercial terms aren’t published here and would come only from a legally reviewed agreement.",
  },
  {
    question: "Is my territory exclusive?",
    answer:
      "No exclusivity or geographic coverage is stated or implied on this page.",
  },
  {
    question: "I’m already a partner — where do I go?",
    answer:
      "Use the Partner Portal for approved partner access. This page is for prospective partners.",
  },
] as const;

export function GlossaryAndFaqSection() {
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
        {/* Glossary */}
        <div>
          <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
            Glossary
          </span>

          <dl className="grid grid-cols-1 gap-[14px] pt-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {glossaryTerms.map((item) => (
              <div
                key={item.term}
                className="flex min-h-[115.4px] flex-col rounded-[16px] border border-[#D5E8E6] bg-white p-[20px]"
              >
                <dt className="font-plus-jakarta text-[17px] font-bold text-[#17585C]">
                  {item.term}
                </dt>
                <dd className="pt-[6px] font-poppins text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* FAQ */}
        <div className="pt-[56px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col">
              <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                FAQ
              </span>
              <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
                Questions, answered plainly
              </h2>
            </div>

            <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Direct answers, with caveats where details depend on review.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-[36px] pt-[44px] lg:grid-cols-[minmax(0,479.4fr)_minmax(0,648.6fr)] lg:gap-[48px]">
            {/* Left tall FAQ team image (#1649:4846) */}
            <div
              className="relative h-[420px] w-full overflow-hidden rounded-[24px] sm:h-[520px] lg:h-[599.25px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/resellers-channels/faq-team.webp"
                alt="Channel partnerships team"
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
                  Channel partnerships, explained honestly.
                </p>
                <p className="pt-[6px] font-poppins text-[13px] font-medium text-[#C4D9D7]">
                  No hidden promises — just how it could work.
                </p>
              </div>
            </div>

            {/* Right accordion questions (#1649:4857) */}
            <div className="flex flex-col gap-[12px]">
              {faqItems.map((item, idx) => {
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
                        src="/resellers-channels/icon-faq-chevron.svg"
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
      </div>
    </section>
  );
}
