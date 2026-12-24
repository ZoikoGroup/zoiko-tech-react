"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "Is this the official source for Zoiko Tech news?",
    answer:
      "Yes. Articles here are official, dated and corrected openly when needed.",
  },
  {
    question: "Why are there no articles yet?",
    answer:
      "Only approved, published announcements appear. None are published yet.",
  },
  {
    question: "How do I contact the press team?",
    answer:
      "Use Press & Media or Contact Us. No response time is promised here.",
  },
  {
    question: "How are corrections handled?",
    answer:
      "Corrected articles show a dated note explaining what changed and why.",
  },
];

const RELATED_CARDS = [
  {
    eyebrow: "Company",
    title: "Company",
    description: "Who we are.",
    href: "/company",
    image: "/newsroom/related-company.webp",
  },
  {
    eyebrow: "Resources",
    title: "Case Studies",
    description: "Approved customer stories.",
    href: "/resources",
    image: "/newsroom/related-case-studies.webp",
  },
  {
    eyebrow: "Resources",
    title: "Resources",
    description: "Guides and insights.",
    href: "/resources",
    image: "/newsroom/related-resources.webp",
  },
  {
    eyebrow: "Media",
    title: "Press & Media",
    description: "Media resources.",
    href: "#press-resources",
    image: "/newsroom/related-press-media.webp",
  },
];

export default function NewsroomFaqRelatedSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full bg-white py-[96px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Newsroom questions
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            About this official source.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] xl:grid-cols-[564.40px_763.60px] xl:gap-[48px]">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[24px] bg-[#012226] lg:h-[705.5px]">
            <Image
              src="/newsroom/faq-photo.webp"
              alt="The official record"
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
                The official record.
              </p>
              <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                Dated, attributed, corrected openly.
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
                      src="/newsroom/icon-chevron-down.svg"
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

        <div className="pt-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Related
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                More from Zoiko Tech
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Company information and resources.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex h-[230px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 332px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.9) 100%)",
                  }}
                />
                <div className="relative z-10 p-[20px]">
                  <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7FF0DD]">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-[6px] font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7]">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
