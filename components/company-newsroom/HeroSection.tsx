"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full bg-[#F5FAF9] border-b border-[#D5E8E6] overflow-x-clip"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/company-newsroom/hero-bg-pattern.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center mix-blend-multiply opacity-70"
        />
      </div>

      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-8 pt-6">
        {/* Top Editorial Rule Bar */}
        <div className="border-t-[3px] border-b border-[#012226] py-2.5 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/company-newsroom/topbar-company.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px] shrink-0"
            />
            <span className="font-poppins font-semibold text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[#012226]">
              Zoiko Tech · Company
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Image
              src="/company-newsroom/topbar-date.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px] shrink-0"
            />
            <span className="font-poppins font-semibold text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[#012226]">
              Wednesday, December 16, 2026
            </span>
          </div>

          <span className="font-poppins font-semibold text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[#012226]">
            Corporate news &amp; announcements
          </span>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] items-center gap-10 lg:gap-[56px] pt-10 sm:pt-11 pb-14 sm:pb-16">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-start gap-[14px]"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 pb-[1px]">
              <span
                className="w-[34px] h-[2px] bg-[#2FE0C8] shrink-0"
                aria-hidden="true"
              />
              <span className="font-poppins font-semibold text-[12px] leading-none uppercase tracking-[0.26em] text-[#1E6E73]">
                Newsroom
              </span>
            </div>

            {/* Display Title + Subheadline */}
            <div className="flex flex-col gap-[14px]">
              <h1 className="font-plus-jakarta font-bold text-[52px] sm:text-[78px] lg:text-[102px] xl:text-[112px] leading-[0.92] tracking-[-0.045em] text-[#012226]">
                Newsroom
              </h1>
              <p className="font-plus-jakarta font-bold text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.25] tracking-[-0.01em] text-[#1E6E73]">
                Corporate news and announcements from
                <br className="hidden sm:inline" /> Zoiko Tech.
              </p>
            </div>

            {/* Description */}
            <p className="font-poppins font-normal text-[16px] sm:text-[18px] leading-[1.65] text-[#51666A] max-w-[560px] pt-[3px]">
              Approved company news, announcements and statements — each with
              its type and date, and linked to the official record.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3.5">
              <Link
                href="#from-the-newsroom"
                className="h-[48px] px-6 rounded-[10px] bg-[#1E6E73] hover:bg-[#17575B] text-white font-poppins font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors"
              >
                <span>Browse news</span>
                <Image
                  src="/company-newsroom/icon-btn-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="w-[17px] h-[17px]"
                />
              </Link>

              <Link
                href="#press-and-media"
                className="h-[48px] px-6 rounded-[10px] bg-white hover:bg-[#EEFAF8] border border-[#1E6E73] text-[#1E6E73] font-poppins font-semibold text-[15px] inline-flex items-center justify-center transition-colors"
              >
                Media &amp; press
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Editorial Illustration + Newspaper Photo + Verified Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="w-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[476px] aspect-[476/391]">
              {/* Main Isometric Vector Illustration */}
              <Image
                src="/company-newsroom/hero-newsroom-illustration.svg"
                alt="Editorial record stacks with news, announcement, press release, and statement tags"
                fill
                priority
                className="object-contain"
              />

              {/* Top-Right Framed Newspaper Stack Photo */}
              <div
                className="absolute right-0 top-0 w-[36%] aspect-[171/214] rounded-[16px] border-[5px] sm:border-[6px] border-white overflow-hidden shadow-[0_26px_50px_0_rgba(1,34,38,0.25)]"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                }}
              >
                <Image
                  src="/company-newsroom/hero-newspapers.webp"
                  alt="Stack of printed newspapers"
                  fill
                  priority
                  sizes="(max-width: 1024px) 36vw, 172px"
                  className="object-cover"
                />
              </div>

              {/* Bottom-Left Verified Record Card */}
              <div className="absolute left-[4%] bottom-[6%] w-[240px] sm:w-[250px] bg-white rounded-[14px] shadow-[0_18px_40px_0_rgba(1,34,38,0.16)] px-3.5 sm:px-4 py-3 flex items-center gap-2.5 z-10">
                <Image
                  src="/company-newsroom/badge-verified.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="w-[22px] h-[22px] shrink-0"
                />
                <p className="font-poppins font-normal text-[12.5px] sm:text-[13.5px] leading-[1.6] text-[#0B1F22]">
                  Only approved, published items appear here — no drafts or
                  rumours.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
