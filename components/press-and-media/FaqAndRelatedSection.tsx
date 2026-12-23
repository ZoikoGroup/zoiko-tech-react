"use client";

import { useState } from "react";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "Where can I find official announcements?",
    answer:
      "In the Newsroom, where every article is dated and corrections are noted.",
  },
  {
    question: "Can I use the Zoiko Tech logo?",
    answer:
      "Approved logo files will be published in the press kit with usage rights. Until then, request assets through the media form.",
  },
  {
    question: "How quickly will you respond?",
    answer: "No response time is promised.",
  },
  {
    question: "Is there coverage of Zoiko Tech elsewhere?",
    answer:
      "Third-party coverage will be listed separately, with source and date, only where rights allow.",
  },
  {
    question: "How do I report an error in your facts?",
    answer: "Use the media request form and choose \u201cFact check\u201d.",
  },
];

const RELATED_LINKS = [
  {
    href: "/company-newsroom",
    image: "/press-and-media/related-newsroom.webp",
    tag: "Company",
    title: "Newsroom",
    subtitle: "Official announcements.",
  },
  {
    href: "/about-us",
    image: "/press-and-media/related-company.webp",
    tag: "Company",
    title: "Company",
    subtitle: "Who we are.",
  },
  {
    href: "/about-zoiko-tech",
    image: "/press-and-media/related-about.webp",
    tag: "Company",
    title: "About Zoiko Tech",
    subtitle: "Our story.",
  },
  {
    href: "/company-contact-us",
    image: "/press-and-media/related-contact.webp",
    tag: "Company",
    title: "Contact Us",
    subtitle: "Reach the right team.",
  },
];

export default function FaqAndRelatedSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="scroll-mt-40 bg-white py-[50px]">
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        {/* Top Media FAQ Block */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Media FAQ
            </p>

            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Questions from journalists
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Factual answers with links to dated sources.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,564fr)_minmax(0,764fr)] lg:gap-12">
          {/* Left Photo Card */}
          <div
            className="relative h-[380px] overflow-hidden rounded-[24px] lg:h-[705px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <img
              src="/press-and-media/faq-media-photo.webp"
              alt="Media resources workshop"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <div className="absolute inset-x-[22px] bottom-5 z-10">
              <p className="font-plus-jakarta text-[19px] font-semibold leading-[26.6px] text-white">
                Media resources, done properly.
              </p>
              <p
                className="mt-1 font-poppins text-[13px] font-medium text-[#C4D9D7]"
                style={{ color: "#C4D9D7" }}
              >
                Approved, dated and attributed.
              </p>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`rounded-[16px] border bg-white transition-all ${
                    isOpen
                      ? "border-[#A8DDD6] shadow-[0_18px_40px_0_rgba(1,34,38,0.08)]"
                      : "border-[#D5E8E6]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-[22px] py-5 text-left"
                  >
                    <span className="font-plus-jakarta text-[16px] font-bold leading-[1.35em] text-[#0B1F22]">
                      {item.question}
                    </span>
                    <img
                      src="/press-and-media/icon-faq-toggle.svg"
                      alt=""
                      width={20}
                      height={20}
                      className={`shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-[22px] pb-5 pt-0">
                      <p className="font-poppins text-[15px] leading-[24.75px] text-[#51666A]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Related Cards Block */}
        <div className="mt-14">
          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
                Related
              </p>

              <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                More from Zoiko Tech
              </h2>
            </div>

            <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
              Official news and company information.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_LINKS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative block h-[230px] overflow-hidden rounded-[20px] bg-[#012226]"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.9) 100%)",
                  }}
                />
                <div className="absolute inset-x-5 bottom-5 z-10">
                  <span className="block font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7FF0DD]">
                    {card.tag}
                  </span>
                  <h3 className="mt-1 font-plus-jakarta text-[19px] font-bold leading-[1.25em] text-white">
                    {card.title}
                  </h3>
                  <p
                    className="mt-1 font-poppins text-[13px] text-[#C4D9D7]"
                    style={{ color: "#C4D9D7" }}
                  >
                    {card.subtitle}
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
