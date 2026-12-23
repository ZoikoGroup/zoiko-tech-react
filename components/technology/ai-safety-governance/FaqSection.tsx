"use client";

import Image from "next/image";
import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What does “safe AI” mean here?",
    a: "An approach: accountable owners, evidence-based decisions and ongoing monitoring. It isn’t a guarantee that any system is safe.",
  },
  {
    q: "How is governance different from what AI agents do?",
    a: "Governance decides what agents are allowed to do; agents act only within those permissions and can’t approve themselves.",
  },
  {
    q: "What happens when a model changes?",
    a: "A model, data or purpose change triggers re-evaluation before the change goes live.",
  },
  {
    q: "Does this make us compliant?",
    a: "No compliance is claimed. Legal assessment remains with your organization and advisers.",
  },
  {
    q: "Where should we start?",
    a: "With an inventory: list your AI use cases, owners and data. Then classify risk.",
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="faq" className="bg-white py-[56px] scroll-mt-[120px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-10">
          <div>
            <p className="font-poppins text-[14px] sm:text-[17px] font-semibold tracking-[0.18em] uppercase text-[#51666A] mb-1.5">
              FAQ
            </p>
            <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              AI governance questions
            </h2>
          </div>
          <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
            Answer-first, without guarantees.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,564fr)_minmax(0,764fr)] gap-8 lg:gap-12 items-start">
          {/* Left Photo Card */}
          <div className="relative h-[380px] lg:h-[705px] rounded-[24px] overflow-hidden bg-[#012226]">
            <Image
              src="/technology/ai-safety-governance/faq-governance-photo.webp"
              alt="Team reviewing AI governance documentation"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 564px"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,20,21,0) 50%, rgba(0,20,21,0.85) 100%)",
              }}
            />
            <div className="absolute bottom-7 left-7 right-7">
              <p className="text-white font-semibold text-[19px] leading-[1.35]">
                Accountable AI, by design.
              </p>
              <p
                className="text-[14px] mt-1 text-[#C4D9D7]"
                style={{ color: "#C4D9D7" }}
              >
                People decide. Evidence guides.
              </p>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-[20px] border transition-all duration-200 bg-white ${
                    isOpen
                      ? "border-[#A8DDD6] shadow-[0_18px_40px_0_rgba(1,34,38,0.08)]"
                      : "border-[#D9EAE8] hover:border-[#B7DCD7]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[17px] sm:text-[18px] font-bold text-[#012226] leading-[1.35]">
                      {item.q}
                    </span>
                    <Image
                      src="/technology/ai-safety-governance/icon-faq-toggle.svg"
                      alt=""
                      width={28}
                      height={28}
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-[15px] leading-[1.65] text-[#456063]">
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
