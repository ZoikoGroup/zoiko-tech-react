"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { DestinationStateConfig } from "./stateConfig";

interface ReleaseControlSectionProps {
  currentState: DestinationStateConfig;
}

const RELEASE_GATES = [
  {
    icon: "/group-external/gate-legal.svg",
    label: "Corporate / Legal — exact URL and relationship wording",
  },
  {
    icon: "/group-external/gate-security.svg",
    label: "Security — domain, TLS and redirect validation",
  },
  {
    icon: "/group-external/gate-web.svg",
    label: "Web — single record wired to every placement",
  },
  {
    icon: "/group-external/gate-qa.svg",
    label: "QA — keyboard, screen reader, reflow and link checks",
  },
  {
    icon: "/group-external/gate-release.svg",
    label: "Production release flag",
  },
];

const SCHEMA_JSON = `{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Zoiko Tech Inc.",
  "parentOrganization": {
    "@type": "Organization",
    "name": "Zoiko Group"
  }
}`;

export default function ReleaseControlSection({
  currentState,
}: ReleaseControlSectionProps) {
  const recordRows = [
    { term: "Public label", value: "Zoiko Group", pending: false },
    { term: "Approved URL", value: currentState.approvedUrl, pending: !currentState.isLiveLink },
    { term: "Publication state", value: currentState.label, pending: !currentState.isLiveLink },
    {
      term: "Placements",
      value: "Company menu · Footer (Company) · About (optional)",
      pending: false,
    },
    { term: "Link target", value: "Same tab (default)", pending: false },
    {
      term: "Ownership evidence",
      value: currentState.ownershipEvidence,
      pending: !currentState.isLiveLink,
    },
    {
      term: "Security approval",
      value: currentState.securityApproval,
      pending: !currentState.isLiveLink,
    },
    {
      term: "Last health check",
      value: currentState.healthCheck,
      pending: !currentState.isLiveLink,
    },
    { term: "Outbound parameters", value: "None allowed", pending: false },
  ];

  return (
    <section className="relative w-full bg-[#0F3C37] py-[50px] overflow-hidden">
      {/* Background Texture Image (white-ground waves inverted + screened onto #0F3C37) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/group-external/release-control-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center invert mix-blend-screen opacity-45"
        />
      </div>

      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[7px]">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#7FF0DD]">
          Release control
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-white">
          Destination record &amp; release gates
        </h2>

        <p className="pt-[2px] font-poppins font-normal text-[15px] sm:text-[16px] leading-[26.39px] text-[#A9C4C2] max-w-[680px]">
          Design approval doesn’t publish the link. The exact URL, ownership,
          security review and production acceptance are separate gates — none
          are approved yet.
        </p>

        {/* Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-5 border border-[#7FF0DD]/[0.22] rounded-[22px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.2fr]"
        >
          <div
            className="relative min-h-[220px] lg:h-[240px]"
            style={{
              background:
                "linear-gradient(165deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <Image
              src="/group-external/release-team-review.webp"
              alt="Team reviewing work together"
              fill
              sizes="(max-width: 1024px) 100vw, 562px"
              className="object-cover"
            />
          </div>

          <div className="bg-white/[0.04] px-6 sm:px-[30px] py-10 lg:py-0 flex flex-col justify-center gap-2">
            <h3 className="font-plus-jakarta font-bold text-[22px] leading-snug text-white">
              Approved by people, not by default
            </h3>
            <p className="font-poppins font-normal text-[15px] leading-[1.65] text-[#A9C4C2]">
              Corporate/Legal, Security, Web and QA each sign off before the
              link goes live — and any of them can withdraw it.
            </p>
          </div>
        </motion.div>

        {/* 2-Column Record & Gates Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-[20px] items-stretch">
          {/* Left Card: Destination record */}
          <div className="bg-white/[0.03] border border-[#7FF0DD]/[0.22] rounded-[20px] p-6 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-plus-jakarta font-bold text-[18px] leading-[1.12] tracking-[-0.025em] text-white">
                Destination record
              </h3>
              <code className="px-2 py-1 rounded-[6px] bg-[#2FE0C8]/10 font-inter font-medium text-[12.5px] tracking-[-0.036em] text-[#7FF0DD]">
                corporate_group_external
              </code>
            </div>

            <dl className="flex flex-col">
              {recordRows.map((row) => (
                <div
                  key={row.term}
                  className="py-2.5 border-b border-dashed border-[#7FF0DD]/[0.15] last:border-b-0 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-1 sm:gap-3 items-baseline"
                >
                  <dt className="font-poppins font-normal text-[14px] leading-[1.65] text-[#8FB0AD]">
                    {row.term}
                  </dt>
                  <dd
                    className={`font-inter font-normal text-[13px] leading-[1.65] ${
                      row.pending ? "text-[#F1C27D]" : "text-[#E6F2F1]"
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Card: Release gates */}
          <div className="bg-white/[0.03] border border-[#7FF0DD]/[0.22] rounded-[20px] p-6 flex flex-col gap-3.5">
            <h3 className="font-plus-jakarta font-bold text-[18px] leading-[1.12] tracking-[-0.025em] text-white">
              Release gates
            </h3>

            <ul className="flex flex-col gap-2.5">
              {RELEASE_GATES.map((gate) => (
                <li
                  key={gate.label}
                  className="bg-white/[0.04] rounded-[12px] px-3.5 py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Image
                      src={gate.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="w-5 h-5 shrink-0"
                    />
                    <span className="font-poppins font-normal text-[13px] leading-[22px] text-[#D8E9E7]">
                      {gate.label}
                    </span>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-[#F1C27D]/15 font-poppins font-semibold text-[11px] uppercase tracking-[0.1em] text-[#F1C27D] shrink-0">
                    Pending
                  </span>
                </li>
              ))}
            </ul>

            <p className="pt-0.5 font-poppins font-normal text-[14px] leading-[1.65] text-[#A9C4C2]">
              Machine-readable relationship (on the About page only, if
              approved):
            </p>

            <pre className="bg-[#011012] rounded-[12px] p-4 overflow-x-auto font-inter font-normal text-[12.5px] leading-[19.97px] text-[#9FE8C9]">
              <code>{SCHEMA_JSON}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
