"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const CHECKLIST_ITEMS = [
  {
    id: "requirements",
    title: "Requirements",
    description: "What problem are you solving, for whom, and at what scale?",
  },
  {
    id: "integration",
    title: "Integration",
    description: "Which existing systems must this connect to?",
  },
  {
    id: "risk",
    title: "Risk",
    description: "What security, privacy and AI risks need review?",
  },
  {
    id: "operating-model",
    title: "Operating model",
    description: "Who will run, support and improve it?",
  },
  {
    id: "support",
    title: "Support",
    description: "What help do your teams expect after launch?",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "Is every technology here available today?",
    answer:
      "No. Availability and technical scope vary by product and engagement.",
  },
  {
    question: "Where are technical details?",
    answer: "In API & SDK Docs and Integrations as they’re published.",
  },
  {
    question: "Are your systems certified?",
    answer:
      "No certifications are claimed on this page. See Security for published information.",
  },
  {
    question: "How is AI governed?",
    answer:
      "See Responsible AI for principles. AI Safety & Governance details will follow once published.",
  },
  {
    question: "How do I discuss my requirements?",
    answer:
      "Use the checklist above to prepare. The contact route will be linked once connected.",
  },
] as const;

export function ChecklistAndFaqSection() {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = CHECKLIST_ITEMS.filter((i) => checkedIds[i.id]).length;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const progressOffset =
    circumference - (checkedCount / CHECKLIST_ITEMS.length) * circumference;

  return (
    <>
      {/* 9. Buyer Decision Support Checklist Section (#1825:5925) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Buyer decision support
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                How to evaluate fit
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              A simple checklist to prepare for a technical conversation. Nothing
              is saved or sent.
            </p>
          </div>

          <div
            className="grid grid-cols-1 items-start gap-[28px] pt-[44px] lg:[grid-template-columns:var(--lg-cols)]"
            style={
              {
                "--lg-cols": "631.40fr 516.60fr",
              } as React.CSSProperties
            }
          >
            {/* Left Interactive Checklist (#1825:5846) */}
            <div className="flex flex-col gap-[12px]">
              {CHECKLIST_ITEMS.map((item) => {
                const isChecked = !!checkedIds[item.id];
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-start gap-[14px] rounded-[16px] border-[0.8px] p-[18px] transition ${
                      isChecked
                        ? "border-[#1E6E73]/50 bg-[#F4FCFB]"
                        : "border-[#D5E8E6] bg-white hover:border-[#1E6E73]/40"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleItem(item.id)}
                      className="mt-[2px] h-[22px] w-[22px] shrink-0 cursor-pointer accent-[#1E6E73]"
                    />
                    <div>
                      <p className="font-[family-name:var(--font-poppins)] text-[15.5px] font-bold leading-[25.58px] text-[#0B1F22]">
                        {item.title}
                      </p>
                      <p className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[26.4px] text-[#51666A]">
                        {item.description}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            {/* Right Dark Progress Panel (#1825:5903) */}
            <div className="flex flex-col items-center rounded-[24px] bg-[#012226] p-[28px] text-center lg:sticky lg:top-24">
              <div className="relative flex h-[160px] w-[160px] items-center justify-center">
                <svg
                  width="160"
                  height="160"
                  viewBox="0 0 160 160"
                  className="-rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#2FE0C8"
                    strokeOpacity="0.15"
                    strokeWidth="12"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#2FE0C8"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={progressOffset}
                    className="transition-all duration-300"
                  />
                </svg>
                <span className="absolute font-[family-name:var(--font-plus-jakarta)] text-[36px] font-extrabold text-white">
                  {checkedCount}/5
                </span>
              </div>

              <p className="pt-[14px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#C4D9D7]">
                Tick each item as you prepare. Nothing is saved or sent.
              </p>

              <div className="flex w-full flex-col gap-[10px] pt-[18px]">
                <Link
                  href="/contact-us"
                  className="inline-flex h-[48px] w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
                >
                  <span>Talk to our team about your requirements</span>
                  <Image
                    src="/technology/tech-arrow-right-17-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/solutions"
                  className="inline-flex h-[48px] w-full items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-white/10"
                >
                  Explore solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ Section (#1825:5926) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                FAQ
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Technology questions
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Answered from approved facts only.
            </p>
          </div>

          <div
            className="grid grid-cols-1 items-start gap-[48px] pt-[44px] lg:[grid-template-columns:var(--lg-cols)]"
            style={
              {
                "--lg-cols": "479.40fr 648.60fr",
              } as React.CSSProperties
            }
          >
            {/* Left Photo Card (#1825:5938) */}
            <div
              className="relative h-[420px] w-full overflow-hidden rounded-[24px] lg:h-[599.25px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/technology/tech-explore-cap.webp"
                alt="Technology with clear boundaries"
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
                  Technology with clear boundaries.
                </p>
                <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                  Capabilities, not claims.
                </p>
              </div>
            </div>

            {/* Right Accordion (#1825:5949) */}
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
                        src="/technology/tech-faq-chevron.svg"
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
    </>
  );
}
