"use client";

import { useState } from "react";
import Image from "next/image";

const CHECKLIST_ITEMS = [
  {
    id: "workload",
    title: "Workload",
    question: "What will run, and at what scale?",
    icon: "/technology-saas-solutions/icon-check-workload.svg",
  },
  {
    id: "data-sensitivity",
    title: "Data sensitivity",
    question: "What data is involved and how sensitive is it?",
    icon: "/technology-saas-solutions/icon-check-data.svg",
  },
  {
    id: "integrations",
    title: "Integrations",
    question: "Which systems must connect?",
    icon: "/technology-saas-solutions/icon-check-integrations.svg",
  },
  {
    id: "operating-model",
    title: "Operating model",
    question: "Who will run and own it?",
    icon: "/technology-saas-solutions/icon-check-operating.svg",
  },
  {
    id: "compliance-needs",
    title: "Compliance needs",
    question: "Which obligations apply to you?",
    icon: "/technology-saas-solutions/icon-check-compliance.svg",
  },
  {
    id: "support",
    title: "Support",
    question: "What help do teams expect?",
    icon: "/technology-saas-solutions/icon-check-support.svg",
  },
  {
    id: "rollout",
    title: "Rollout",
    question: "How will you phase adoption?",
    icon: "/technology-saas-solutions/icon-check-rollout.svg",
  },
  {
    id: "success-measures",
    title: "Success measures",
    question: "How will you know it worked?",
    icon: "/technology-saas-solutions/icon-check-success.svg",
  },
];

export default function TechSaasChecklistSection() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="checklist"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Evaluation checklist
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Questions to answer before you decide
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            An on-page checklist — not gated, not saved.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {CHECKLIST_ITEMS.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isChecked}
                onClick={() => toggleItem(item.id)}
                className={`flex cursor-pointer flex-col gap-[8px] rounded-[16px] border-[0.8px] p-[18px] text-left shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-all ${
                  isChecked
                    ? "border-[#1E6E73] bg-[#EEFAF8]"
                    : "border-[#D5E8E6] bg-white hover:border-[#A8DDD6]"
                }`}
              >
                <div className="flex w-full items-start justify-between">
                  <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#012226]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px]"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className={`flex h-[20px] w-[20px] items-center justify-center rounded-[5px] border text-[12px] font-bold transition-colors ${
                      isChecked
                        ? "border-[#1E6E73] bg-[#1E6E73] text-white"
                        : "border-[#C9DEDB] bg-white text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                </div>

                <span className="font-[family-name:var(--font-poppins)] text-[15px] font-bold leading-[24.75px] text-[#0B1F22]">
                  {item.title}
                </span>

                <span className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                  {item.question}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mt-[16px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
          {checkedIds.length} of 8 considered. Nothing is saved or sent.
        </p>
      </div>
    </section>
  );
}
