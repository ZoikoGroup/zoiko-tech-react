"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { DestinationStateConfig } from "./stateConfig";

interface CompanyMenuPlacementSectionProps {
  currentState: DestinationStateConfig;
}

const MENU_ITEMS = [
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

const NAV_LINKS = [
  "Platforms",
  "Solutions",
  "Industries",
  "Technology",
  "Resources",
];

export default function CompanyMenuPlacementSection({
  currentState,
}: CompanyMenuPlacementSectionProps) {
  return (
    <section className="w-full py-[50px]">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[7px]">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Placement 1 · Company menu
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          In the Company mega-menu
        </h2>

        <p className="pt-[2px] font-poppins font-normal text-[15px] sm:text-[16px] leading-[26.39px] text-[#51666A] max-w-[680px]">
          Zoiko Group is the last row in the Company panel. The whole row is one
          target, with an external arrow beside the label.
        </p>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] gap-7 pt-[20px] items-start">
          {/* Left: Desktop Menu Preview */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            aria-label="Desktop menu preview"
            className="bg-[#F4F8F8] border border-[#D5E8E6] rounded-[20px] shadow-[0_24px_60px_0_rgba(1,34,38,0.08)] overflow-hidden pb-[22px]"
          >
            {/* Browser Top Bar */}
            <div className="bg-[#E8F0EF] border-b border-[#D5E8E6] px-3.5 py-2.5 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9D9D7]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9D9D7]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9D9D7]" />
              <span className="pl-2.5 font-poppins font-normal text-[12px] text-[#51666A]">
                zoikotech.com
              </span>
            </div>

            {/* Site Header Mockup */}
            <div className="bg-white border-b border-[#D5E8E6] px-4 sm:px-[22px] py-3.5 flex items-center justify-between gap-3 overflow-x-auto">
              <span className="font-plus-jakarta font-extrabold text-[14px] leading-tight text-[#012226] shrink-0">
                ZOiKO
                <br />
                TECH
              </span>

              <div className="flex items-center gap-4 lg:gap-[22px] shrink-0">
                {NAV_LINKS.map((link) => (
                  <span
                    key={link}
                    className="font-poppins font-normal text-[13px] sm:text-[14px] text-[#0B1F22] whitespace-nowrap"
                  >
                    {link}
                  </span>
                ))}
                <span className="font-poppins font-semibold text-[13px] sm:text-[14px] text-[#1E6E73] pb-1 shadow-[inset_0_-2px_0_0_#1E6E73] whitespace-nowrap">
                  Company
                </span>
              </div>

              <span className="px-3.5 py-1.5 rounded-[8px] bg-[#1E6E73] text-white font-poppins font-semibold text-[12px] sm:text-[13px] leading-tight text-center shrink-0">
                Contact
                <br className="hidden sm:inline" /> Sales
              </span>
            </div>

            {/* Company Mega-Menu Panel */}
            <div className="mx-auto w-[94%] max-w-[773px] bg-white rounded-b-[16px] shadow-[0_20px_40px_0_rgba(1,34,38,0.1)] p-4 sm:p-[22px] grid grid-cols-1 sm:grid-cols-3 gap-x-[18px] gap-y-1">
              {MENU_ITEMS.map((item) => (
                <div
                  key={item}
                  className="h-[44px] px-3 rounded-[10px] flex items-center font-poppins font-normal text-[14px] sm:text-[14.5px] text-[#0B1F22]"
                >
                  {item}
                </div>
              ))}

              {/* Row 4, Col 1: Zoiko Group Preview Item */}
              {currentState.rowRemoved ? (
                <div className="h-[44px] px-3 rounded-[10px] bg-[#FDECEA]/60 border border-dashed border-[#B3261E]/40 flex items-center justify-between gap-2">
                  <span className="font-poppins font-medium text-[13px] text-[#B3261E] line-through">
                    Zoiko Group
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#FDECEA] font-poppins font-semibold text-[10px] uppercase tracking-[0.12em] text-[#B3261E]">
                    Removed
                  </span>
                </div>
              ) : currentState.isLiveLink ? (
                <div className="h-[44px] px-3 rounded-[10px] bg-[#EEFAF8] border border-[#1E6E73] flex items-center justify-between gap-2">
                  <span className="font-poppins font-semibold text-[14.5px] text-[#012226]">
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
                <div className="h-[44px] px-3 rounded-[10px] bg-[#F6F8F8] border border-dashed border-[#C9D9D7] flex items-center justify-between gap-2">
                  <span className="font-poppins font-medium text-[14.5px] text-[#51666A]">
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
          </motion.div>

          {/* Right: What you're seeing Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="bg-white border border-[#D5E8E6] rounded-[20px] px-6 pb-6 overflow-hidden flex flex-col gap-[11px]"
          >
            {/* Top Cropped Photo */}
            <div
              className="relative h-[150px] -mx-6"
              style={{
                background:
                  "linear-gradient(167deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
              }}
            >
              <Image
                src="/group-external/preview-laptop-browsing.webp"
                alt="Person browsing a website on a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 372px"
                className="object-cover"
              />
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              <Image
                src="/group-external/icon-what-you-see.svg"
                alt=""
                width={20}
                height={20}
                className="w-5 h-5 shrink-0"
              />
              <h3 className="font-plus-jakarta font-bold text-[19px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
                What you’re seeing
              </h3>
            </div>

            <ul className="flex flex-col gap-2 pl-1">
              {currentState.seeingBullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#51666A]"
                >
                  <span className="text-[#51666A] select-none">-</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Colored State Callout */}
            <div
              className="rounded-[12px] px-3.5 py-3.5 font-poppins text-[14px] leading-[23.09px]"
              style={{ backgroundColor: currentState.calloutBg }}
            >
              <strong className="font-bold text-[#012226]">
                {currentState.label}:{" "}
              </strong>
              <span style={{ color: currentState.calloutTextColor }}>
                {currentState.calloutBody}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
