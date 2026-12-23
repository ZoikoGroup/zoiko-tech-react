"use client";

import { useState } from "react";

const GATES = [
  {
    num: "01",
    label: "Propose",
    icon: "/technology/ai-safety-governance/icon-gate-1.svg",
    description: "Someone suggests an AI use case and its purpose.",
    accountable: "Named owner",
    stopIf: "Use case not yet in scope",
  },
  {
    num: "02",
    label: "Inventory",
    icon: "/technology/ai-safety-governance/icon-gate-2.svg",
    description:
      "The use case, model, data sources, third-party dependencies and jurisdiction are recorded.",
    accountable: "System custodian",
    stopIf: "Owner, data rights or third parties unknown",
  },
  {
    num: "03",
    label: "Classify",
    icon: "/technology/ai-safety-governance/icon-gate-3.svg",
    description:
      "Reviewers assess safety, fairness, privacy, security, misuse, legal and operational risk dimensions.",
    accountable: "Risk & legal reviewers",
    stopIf: "Unacceptable harm or unmitigated legal exposure",
  },
  {
    num: "04",
    label: "Evaluate",
    icon: "/technology/ai-safety-governance/icon-gate-4.svg",
    description:
      "Engineering runs defined tests against agreed thresholds and documents known limitations.",
    accountable: "Evaluation lead",
    stopIf: "Thresholds missed or datasets unverified",
  },
  {
    num: "05",
    label: "Approve",
    icon: "/technology/ai-safety-governance/icon-gate-5.svg",
    description:
      "Accountable human owners review evidence and record an explicit approval or rejection.",
    accountable: "Approval authority",
    stopIf: "Incomplete evidence or unresolved risk conditions",
  },
  {
    num: "06",
    label: "Deploy",
    icon: "/technology/ai-safety-governance/icon-gate-6.svg",
    description:
      "The approved version enters controlled release with active thresholds, override paths and audit logging.",
    accountable: "Release owner",
    stopIf: "Oversight controls or rollback path inactive",
  },
  {
    num: "07",
    label: "Monitor",
    icon: "/technology/ai-safety-governance/icon-gate-7.svg",
    description:
      "Signals track behavior in use, watching for drift, incidents or unapproved changes.",
    accountable: "Operations owner",
    stopIf: "Anomalous behavior triggers containment",
  },
  {
    num: "08",
    label: "Review / retire",
    icon: "/technology/ai-safety-governance/icon-gate-8.svg",
    description:
      "Scheduled reviews decide whether to renew, re-evaluate after change, or retire an unfit system.",
    accountable: "Governance owner",
    stopIf: "System no longer fit for approved purpose",
  },
];

export default function LifecycleSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentGate = GATES[activeIdx];

  return (
    <section
      id="lifecycle"
      className="scroll-mt-40 bg-[#001415] py-[56px]"
    >
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p
              className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2] sm:text-[17px]"
              style={{ color: "#A9C4C2" }}
            >
              Governance lifecycle
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Eight gates, from proposal to retirement
            </h2>
          </div>

          <p
            className="font-poppins text-[16px] leading-[28.05px] text-[#A9C4C2] sm:text-[17px]"
            style={{ color: "#A9C4C2" }}
          >
            Select a gate. This is a conceptual framework &mdash; not a
            progress tracker for a live record.
          </p>
        </div>

        {/* 8 Gate Tabs */}
        <div
          role="tablist"
          aria-label="Lifecycle gates"
          className="mt-8 grid grid-cols-2 overflow-hidden rounded-[22px] border border-[#2FE0C8]/25 sm:grid-cols-4 lg:grid-cols-8"
        >
          {GATES.map((gate, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={gate.num}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`flex flex-col items-center justify-center border-b border-r border-[#2FE0C8]/15 px-3 py-5 text-center transition-colors lg:border-b-0 last:border-r-0 ${
                  isActive
                    ? "bg-[#2FE0C8] text-[#001415]"
                    : "bg-white/[0.03] text-[#A9C4C2] hover:bg-white/[0.06]"
                }`}
              >
                <img
                  src={gate.icon}
                  alt=""
                  width={22}
                  height={22}
                  className={isActive ? "brightness-0" : ""}
                />
                <span
                  className={`mt-2 font-poppins text-[10px] font-bold ${
                    isActive ? "text-[#001415]" : "text-[#5E8A86]"
                  }`}
                >
                  {gate.num}
                </span>
                <span
                  className={`mt-0.5 font-poppins text-[13px] font-semibold leading-[1.25em] ${
                    isActive ? "text-[#001415]" : "text-[#A9C4C2]"
                  }`}
                >
                  {gate.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Gate Details Card */}
        <div
          role="tabpanel"
          className="mt-6 grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#2FE0C8]/25 bg-white/[0.03] lg:grid-cols-[minmax(0,625fr)_minmax(0,750fr)]"
        >
          <div
            className="relative min-h-[260px] lg:min-h-[417px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <img
              src="/technology/ai-safety-governance/lifecycle-gate.webp"
              alt={`${currentGate.label} governance gate review`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-8">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#F2C978]/[0.14] px-2.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F2C978]" />
              <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F2C978]">
                Conceptual gate
              </span>
            </span>

            <h3 className="mt-3 font-plus-jakarta text-[24px] font-bold leading-[1.12em] tracking-[-0.025em] text-white">
              {currentGate.label}
            </h3>

            <p
              className="mt-2 font-poppins text-[15.5px] leading-[25px] text-[#A9C4C2]"
              style={{ color: "#A9C4C2" }}
            >
              {currentGate.description}
            </p>

            <dl className="mt-6 space-y-2.5">
              <div className="grid grid-cols-1 gap-1 rounded-[12px] border border-[#2FE0C8]/15 bg-white/[0.03] px-4 py-3 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center sm:gap-4">
                <dt className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                  Accountable
                </dt>
                <dd
                  className="font-poppins text-[14px] text-[#E6F2F1]"
                  style={{ color: "#E6F2F1" }}
                >
                  {currentGate.accountable}
                </dd>
              </div>

              <div className="grid grid-cols-1 gap-1 rounded-[12px] border border-[#2FE0C8]/15 bg-white/[0.03] px-4 py-3 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center sm:gap-4">
                <dt className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#2FE0C8]">
                  Stop if
                </dt>
                <dd
                  className="font-poppins text-[14px] text-[#E6F2F1]"
                  style={{ color: "#E6F2F1" }}
                >
                  {currentGate.stopIf}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
