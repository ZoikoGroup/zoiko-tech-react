"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { DestinationStateConfig } from "./stateConfig";

interface MobileFooterPlacementSectionProps {
  currentState: DestinationStateConfig;
}

const MOBILE_SUBMENU_ITEMS = [
  "About Zoiko Tech",
  "Leadership & Governance",
  "Technology Strategy",
  "Global Presence",
  "Careers",
  "Partners",
  "Sustainability & Impact",
  "Newsroom",
  "Contact Us",
];

const FOOTER_COMPANY_ITEMS = [
  "About",
  "Leadership",
  "Global Presence",
  "Careers",
  "Partners",
  "Newsroom",
  "Contact",
];

const FOOTER_TRUST_ITEMS = [
  "Trust Center",
  "Privacy",
  "Security",
  "Accessibility",
];

export default function MobileFooterPlacementSection({
  currentState,
}: MobileFooterPlacementSectionProps) {
  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 250, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[7px]">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Placements 2 &amp; 3 · Mobile and footer
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          On phones and in the footer
        </h2>

        <p className="pt-[2px] font-poppins font-normal text-[15px] sm:text-[16px] leading-[26.39px] text-[#51666A] max-w-[680px]">
          On small screens, Zoiko Group is a full-width row inside the Company
          section. In the footer it sits in the Company column, using the same
          destination record.
        </p>

        {/* Centered 2-Column Preview */}
        <div className="max-w-[996px] w-full mx-auto grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-7 pt-[20px] items-start">
          {/* Left: Mobile Phone Drawer Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative rounded-[28px] px-6 sm:px-14 lg:px-[96px] py-10 overflow-hidden"
            style={{
              background:
                "linear-gradient(140deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            {/* Background Photo + Overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/group-external/mobile-preview-bg.webp"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 601px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#01181B]/35" />
            </div>

            {/* Phone Mockup Frame */}
            <div
              aria-label="Mobile menu preview"
              className="relative z-10 w-full max-w-[367px] mx-auto bg-white border-[10px] border-[#0B1F22] rounded-[38px] shadow-[0_30px_60px_0_rgba(1,34,38,0.2)] overflow-hidden"
            >
              {/* Top Phone Header */}
              <div className="px-4 py-3.5 border-b border-[#D5E8E6] flex items-center justify-between">
                <span className="font-plus-jakarta font-extrabold text-[14px] text-[#012226]">
                  ZOiKO TECH
                </span>
                <Image
                  src="/group-external/icon-mobile-menu.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5"
                />
              </div>

              {/* Drawer Accordions */}
              <div className="px-2.5 pt-2 pb-[22px] flex flex-col">
                {["Platforms", "Solutions", "Technology"].map((section) => (
                  <div
                    key={section}
                    className="h-12 px-2.5 border-b border-[#D5E8E6] flex items-center justify-between"
                  >
                    <span className="font-poppins font-semibold text-[16px] text-[#012226]">
                      {section}
                    </span>
                    <Image
                      src="/group-external/icon-chevron.svg"
                      alt=""
                      width={16}
                      height={20}
                      className="w-4 h-5"
                    />
                  </div>
                ))}

                {/* Active Company Accordion */}
                <div className="h-12 px-2.5 border-b border-[#D5E8E6] flex items-center justify-between">
                  <span className="font-poppins font-semibold text-[16px] text-[#1E6E73]">
                    Company
                  </span>
                  <Image
                    src="/group-external/icon-chevron.svg"
                    alt=""
                    width={16}
                    height={20}
                    className="w-4 h-5 rotate-180"
                  />
                </div>

                {/* Indented Submenu */}
                <div className="ml-4 pl-3 pt-2.5 pb-1 border-l-2 border-[#DDF4F2] flex flex-col">
                  {MOBILE_SUBMENU_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="px-2.5 py-[9px] rounded-[10px] font-poppins font-normal text-[14px] leading-[1.65] text-[#0B1F22]"
                    >
                      {item}
                    </div>
                  ))}

                  {/* Zoiko Group Mobile Row */}
                  {currentState.rowRemoved ? (
                    <div className="mt-1 px-2.5 py-[9px] rounded-[10px] bg-[#FDECEA]/60 border border-dashed border-[#B3261E]/40 flex items-center justify-between gap-2">
                      <span className="font-poppins font-medium text-[14px] text-[#B3261E] line-through">
                        Zoiko Group
                      </span>
                      <span className="px-[7px] py-[3px] rounded-full bg-[#FDECEA] font-poppins font-semibold text-[10px] uppercase tracking-[0.12em] text-[#B3261E]">
                        Removed
                      </span>
                    </div>
                  ) : currentState.isLiveLink ? (
                    <div className="mt-1 px-2.5 py-[9px] rounded-[10px] bg-[#EEFAF8] border border-[#1E6E73] flex items-center justify-between gap-2">
                      <span className="font-poppins font-semibold text-[14px] text-[#012226]">
                        Zoiko Group
                      </span>
                      <span
                        className="font-poppins font-bold text-[14px] text-[#1E6E73]"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </div>
                  ) : (
                    <div className="mt-1 px-2.5 py-[9px] rounded-[10px] bg-[#F6F8F8] border border-dashed border-[#C9D9D7] flex items-center justify-between gap-2">
                      <span className="font-poppins font-medium text-[14px] text-[#51666A]">
                        Zoiko Group
                      </span>
                      <span
                        className="px-[7px] py-[3px] rounded-full font-poppins font-semibold text-[10px] uppercase tracking-[0.12em]"
                        style={{
                          backgroundColor: currentState.badgeBg,
                          color: currentState.badgeText,
                        }}
                      >
                        {currentState.pillTag}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Footer Preview + Same Record Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col gap-5"
          >
            {/* Dark Footer Preview Card */}
            <div
              aria-label="Footer preview"
              className="bg-[#070B10] rounded-[20px] p-7 flex flex-col gap-6"
            >
              <div className="grid grid-cols-2 gap-6">
                {/* Company Column */}
                <div className="flex flex-col gap-3">
                  <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.16em] text-white">
                    Company
                  </span>
                  <div className="flex flex-col gap-0.5">
                    {FOOTER_COMPANY_ITEMS.map((item) => (
                      <span
                        key={item}
                        className="py-[5.5px] font-poppins font-normal text-[14px] leading-[1.65] text-[#B8C6C5]"
                      >
                        {item}
                      </span>
                    ))}

                    {!currentState.rowRemoved && (
                      <span
                        className={`py-[5.5px] font-poppins text-[14px] leading-[1.65] inline-flex items-center gap-1.5 ${
                          currentState.isLiveLink
                            ? "font-semibold text-[#2FE0C8]"
                            : "font-normal text-[#B8C6C5]"
                        }`}
                      >
                        <span>Zoiko Group</span>
                        {currentState.isLiveLink && (
                          <span aria-hidden="true">↗</span>
                        )}
                      </span>
                    )}
                  </div>
                </div>

                {/* Trust & Support Column */}
                <div className="flex flex-col gap-3">
                  <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.16em] text-white">
                    Trust &amp; Support
                  </span>
                  <div className="flex flex-col gap-0.5">
                    {FOOTER_TRUST_ITEMS.map((item) => (
                      <span
                        key={item}
                        className="py-[5.5px] font-poppins font-normal text-[14px] leading-[1.65] text-[#B8C6C5]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Relationship Line */}
              <div className="border-t border-[#1C2A2E] pt-3.5">
                <p className="font-poppins font-normal text-[13.5px] leading-[22.28px] text-[#8FA3A1]">
                  © Zoiko Tech Inc. Zoiko Tech Inc. is a Zoiko Group company.
                </p>
              </div>
            </div>

            {/* White Explanation Card */}
            <div className="bg-white border border-[#D5E8E6] rounded-[20px] p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/group-external/icon-same-record.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 shrink-0"
                />
                <h3 className="font-plus-jakarta font-bold text-[19px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
                  Same record, every placement
                </h3>
              </div>

              <ul className="flex flex-col gap-2 pl-1">
                <li className="flex items-start gap-2 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#51666A]">
                  <span className="select-none">-</span>
                  <span>
                    Menu, drawer and footer all read one destination ID:{" "}
                    <strong className="font-bold text-[#012226]">
                      corporate_group_external
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2 font-poppins font-normal text-[14.5px] leading-[23.93px] text-[#51666A]">
                  <span className="select-none">-</span>
                  <span>
                    No placement has its own URL field, so they can’t drift
                    apart.
                  </span>
                </li>
                <li className="flex items-start gap-2 font-poppins font-normal text-[14.5px] leading-[23.93px] text-[#51666A]">
                  <span className="select-none">-</span>
                  <span>
                    The relationship line in the footer stays, whatever the link
                    state.
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
