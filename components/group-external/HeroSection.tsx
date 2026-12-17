"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const HERO_BULLETS = [
  {
    icon: "/group-external/icon-hero-check-1.svg",
    text: "One link, one approved destination — the same everywhere it appears.",
  },
  {
    icon: "/group-external/icon-hero-check-2.svg",
    text: "Goes straight to the external site. No interstitial or confirmation step.",
  },
  {
    icon: "/group-external/icon-hero-check-3.svg",
    text: "Fails closed: if the destination isn’t authorized, there’s no live link.",
  },
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 80% 30%, rgba(47, 224, 200, 0.18) 0%, rgba(47, 224, 200, 0) 60%), linear-gradient(171deg, rgba(1, 24, 27, 1) 0%, rgba(3, 48, 47, 1) 100%)",
      }}
    >
      {/* Background Architectural Image + Left Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/group-external/hero-architecture-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.22]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(1, 24, 27, 1) 0%, rgba(1, 24, 27, 0) 26%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.04fr_0.96fr] items-center gap-10 lg:gap-[56px] pt-8 sm:pt-10 pb-16 sm:pb-[90px]">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-start gap-[17px]"
          >
            {/* Mint Badge */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#2FE0C8]">
              <Image
                src="/group-external/icon-external-badge.svg"
                alt=""
                width={14}
                height={14}
                className="w-[14px] h-[14px]"
              />
              <span className="font-poppins font-semibold text-[12px] leading-none uppercase tracking-[0.2em] text-[#001415]">
                External destination
              </span>
            </span>

            {/* Heading + Subtitle */}
            <div className="flex flex-col gap-2.5 pt-[1px]">
              <h1 className="font-plus-jakarta font-bold text-[44px] sm:text-[58px] lg:text-[72px] leading-[1.02] tracking-[-0.035em] text-white">
                Zoiko Group
              </h1>
              <p className="font-plus-jakarta font-semibold text-[20px] sm:text-[26px] leading-[1.15] text-[#7FF0DD]">
                How the link to our parent group works
              </p>
            </div>

            {/* Body Copy */}
            <p className="font-poppins font-normal text-[16px] sm:text-[18px] leading-[1.65] text-[#CFE3E0] max-w-[565px]">
              Zoiko Tech Inc. is a Zoiko Group company. “Zoiko Group” in the
              Company menu and footer is a link out to the parent group’s own
              corporate website — not a page on zoikotech.com.
            </p>

            {/* 3 Check Items */}
            <ul className="pt-1 flex flex-col gap-2.5">
              {HERO_BULLETS.map((item) => (
                <li key={item.text} className="flex items-start gap-2.5">
                  <span className="pt-[3px] shrink-0">
                    <Image
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="w-[18px] h-[18px]"
                    />
                  </span>
                  <span className="font-poppins font-normal text-[14.5px] sm:text-[15px] leading-[1.65] text-[#B8D3D0]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Illustration + Overlapping Workspace Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="w-full flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[560px] aspect-[560/420]">
              <Image
                src="/group-external/hero-external-illustration.svg"
                alt="Illustration showing a link leaving the Zoiko Tech site to the separate Zoiko Group corporate website"
                fill
                priority
                className="object-contain"
              />

              {/* Overlapping Bottom-Left Workspace Card */}
              <div
                className="absolute left-[4%] -bottom-[5%] w-[32%] aspect-[179/112] rounded-[18px] border-[4px] sm:border-[5px] border-white overflow-hidden shadow-[0_22px_44px_0_rgba(0,0,0,0.35)]"
                style={{
                  background:
                    "linear-gradient(161deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                }}
              >
                <Image
                  src="/group-external/hero-workspace-card.webp"
                  alt="Modern corporate workspace"
                  fill
                  priority
                  sizes="(max-width: 1024px) 32vw, 180px"
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
