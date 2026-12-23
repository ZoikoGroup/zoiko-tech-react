"use client";

import Image from "next/image";
import { useState } from "react";

const safeguardTopics = [
  {
    title: "Testing & evaluation",
    description:
      "AI features are intended to be evaluated for quality, safety and limitations before release, using methods suited to each use case.",
    icon: "/responsible-ai/rai-risk-testing.svg",
  },
  {
    title: "Misuse prevention",
    description:
      "Safeguards are intended to reduce foreseeable misuse, with clear acceptable-use guidance.",
    icon: "/responsible-ai/rai-risk-misuse.svg",
  },
  {
    title: "Data handling",
    description:
      "Data used with AI features should follow the applicable privacy terms for each product.",
    icon: "/responsible-ai/rai-risk-data.svg",
  },
  {
    title: "Human oversight",
    description:
      "Where outcomes matter, people should be able to review, question or override AI output. This doesn’t mean every output is reviewed by a person.",
    icon: "/responsible-ai/rai-risk-oversight.svg",
  },
  {
    title: "Monitoring",
    description:
      "Real-world behavior is intended to be monitored so issues can be found and addressed.",
    icon: "/responsible-ai/rai-risk-monitoring.svg",
  },
] as const;

export function RiskSafeguardsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="risk-safeguards" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13503) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Risk &amp; safeguards
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              How risks are approached
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Governance topics, described in evidence-aware language. No metrics
            or scores are shown.
          </p>
        </div>

        {/* 5 Expandable Topic Rows (#1746:13512) */}
        <div className="flex flex-col gap-3 pt-[44px]">
          {safeguardTopics.map((topic, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={topic.title}
                className="overflow-hidden rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center gap-[14px] px-5 py-[18px] text-left"
                >
                  <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[12px] bg-[#DDF4F2]">
                    <Image
                      src={topic.icon}
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="flex-1 font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold text-[#0B1F22]">
                    {topic.title}
                  </span>

                  <Image
                    src="/responsible-ai/rai-chevron-down.svg"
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
                  <div className="pb-5 pl-5 pr-5 sm:pl-[76px]">
                    <p className="font-[family-name:var(--font-poppins)] text-[15px] leading-[24.75px] text-[#51666A]">
                      {topic.description}
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                        <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                        <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                          Framework · not a verified control
                        </span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
