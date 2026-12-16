"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ROUTE_OPTIONS = [
  { value: "enterprise-sales", label: "Enterprise Sales — Pricing, demos and enterprise solutions" },
  { value: "general-inquiries", label: "General Inquiries — Corporate questions" },
  { value: "media", label: "Media — Journalists and media organizations" },
  { value: "developer-support", label: "Developer Support — APIs, SDKs and integration help" },
  { value: "security", label: "Security — Report a vulnerability or security concern" },
];

export default function HeroSection() {
  const [selectedRoute, setSelectedRoute] = useState("");

  const handleShowRoute = (e: React.FormEvent) => {
    e.preventDefault();
    const targetRoute = selectedRoute || "general-inquiries";
    window.dispatchEvent(
      new CustomEvent("zoiko:select-route", { detail: targetRoute })
    );
    const el = document.getElementById("choose-a-route");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="top"
      className="relative w-full border-b border-[#D5E8E6] overflow-x-clip"
      style={{
        background:
          "linear-gradient(180deg, rgba(238, 250, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-10 lg:gap-[56px] pt-6 sm:pt-10 pb-20 lg:pb-24">
          {/* Left Column: Eyebrow, Heading, Subtitle & Route Finder Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col items-start gap-[14px]"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 pb-[1px]">
              <span
                className="w-[28px] h-[2px] bg-[#2FE0C8] shrink-0"
                aria-hidden="true"
              />
              <span className="font-poppins font-semibold text-[12px] leading-none uppercase tracking-[0.26em] text-[#1E6E73]">
                Company
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-plus-jakarta font-bold text-[44px] sm:text-[58px] lg:text-[76px] leading-[1] tracking-[-0.035em] text-[#012226]">
              Contact Us
            </h1>

            {/* Subtitle */}
            <p className="font-poppins font-normal text-[16px] sm:text-[19px] leading-[1.65] text-[#51666A] max-w-[560px] pt-[2px]">
              Find the right route for sales, general corporate enquiries,
              media, developer support or security.
            </p>

            {/* Route Picker Card Form */}
            <form
              onSubmit={handleShowRoute}
              className="w-full mt-2 bg-white border border-[#D5E8E6] rounded-[22px] shadow-[0_24px_50px_0_rgba(1,34,38,0.08)] px-5 sm:px-6 pt-7 sm:pt-[34px] pb-6 flex flex-col gap-3"
            >
              <label
                htmlFor="contact-route-select"
                className="font-plus-jakarta font-bold text-[20px] sm:text-[22px] leading-tight text-[#012226]"
              >
                How can we help?
              </label>

              <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                <div className="relative flex-1">
                  <select
                    id="contact-route-select"
                    value={selectedRoute}
                    onChange={(e) => setSelectedRoute(e.target.value)}
                    className="w-full h-[54px] appearance-none bg-[#F7FBFA] border border-[#BFD6D3] focus:border-[#1E6E73] rounded-[12px] pl-[18px] pr-10 font-poppins font-medium text-[15px] sm:text-[16px] leading-[23px] text-[#0B1F22] outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Choose what you need…</option>
                    {ROUTE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <span
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 border-r-2 border-b-2 border-[#51666A] rotate-45 -mt-0.5"
                    aria-hidden="true"
                  />
                </div>

                <button
                  type="submit"
                  className="h-[54px] px-6 rounded-[10px] bg-[#1E6E73] hover:bg-[#17575B] text-white font-poppins font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 shrink-0 transition-colors cursor-pointer"
                >
                  <span>Show me</span>
                  <Image
                    src="/company-contact-us/icon-arrow-right.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="w-[17px] h-[17px]"
                  />
                </button>
              </div>

              <div className="flex items-center gap-2 pt-0.5">
                <Image
                  src="/company-contact-us/icon-info.svg"
                  alt=""
                  width={16}
                  height={20}
                  className="w-4 h-5 shrink-0"
                />
                <p className="font-poppins font-normal text-[13.5px] sm:text-[14px] leading-[1.65] text-[#51666A]">
                  Not sure? General Inquiries is the fallback.
                </p>
              </div>
            </form>
          </motion.div>

          {/* Right Column: Photo Collage & Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="w-full flex justify-center lg:justify-end"
          >
            {/* Desktop & Tablet Proportional Collage matching Figma 532x470 */}
            <div className="relative w-full max-w-[532px] aspect-[532/470] hidden sm:block">
              {/* Decorative Signpost Illustration (bottom-left) */}
              <div
                className="absolute left-0 bottom-0 w-[52%] h-[45.27%] pointer-events-none"
                aria-hidden="true"
              >
                <Image
                  src="/company-contact-us/hero-collage-decor.svg"
                  alt=""
                  fill
                  className="object-contain object-left-bottom"
                />
              </div>

              {/* Photo 1: Top-left team collaboration */}
              <div
                className="absolute left-[6%] top-0 w-[52%] h-[62%] rounded-[22px] border-[6px] border-white overflow-hidden shadow-[0_26px_50px_0_rgba(1,34,38,0.18)]"
                style={{
                  background:
                    "linear-gradient(149deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                }}
              >
                <Image
                  src="/company-contact-us/hero-team-collaboration.webp"
                  alt="Zoiko Tech team collaborating at a desk"
                  fill
                  priority
                  sizes="(max-width: 1024px) 45vw, 277px"
                  className="object-cover"
                />
              </div>

              {/* Photo 2: Top-right specialist */}
              <div
                className="absolute left-[60%] top-[12%] w-[40%] h-[44%] rounded-[22px] border-[6px] border-white overflow-hidden shadow-[0_26px_50px_0_rgba(1,34,38,0.18)]"
                style={{
                  background:
                    "linear-gradient(151deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                }}
              >
                <Image
                  src="/company-contact-us/hero-support-specialist.webp"
                  alt="Zoiko Tech specialist"
                  fill
                  priority
                  sizes="(max-width: 1024px) 35vw, 213px"
                  className="object-cover"
                />
              </div>

              {/* Photo 3: Bottom-right workspace discussion */}
              <div
                className="absolute left-[44%] top-[62%] w-[48%] h-[38%] rounded-[22px] border-[6px] border-white overflow-hidden shadow-[0_26px_50px_0_rgba(1,34,38,0.18)]"
                style={{
                  background:
                    "linear-gradient(158deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                }}
              >
                <Image
                  src="/company-contact-us/hero-workspace-discussion.webp"
                  alt="Zoiko Tech workspace discussion"
                  fill
                  sizes="(max-width: 1024px) 40vw, 256px"
                  className="object-cover"
                />
              </div>

              {/* Floating Pill 1: One page, the right team */}
              <div className="absolute left-0 top-[58%] h-[46px] bg-white rounded-[16px] shadow-[0_18px_40px_0_rgba(1,34,38,0.16)] px-4 flex items-center gap-2.5 z-10">
                <Image
                  src="/company-contact-us/badge-right-team.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 shrink-0"
                />
                <span className="font-poppins font-semibold text-[13.5px] leading-[22px] text-[#012226] whitespace-nowrap">
                  One page, the right team
                </span>
              </div>

              {/* Floating Pill 2: No passwords or card details */}
              <div className="absolute left-[48.9%] top-[2%] h-[46px] bg-white rounded-[16px] shadow-[0_18px_40px_0_rgba(1,34,38,0.16)] px-4 flex items-center gap-2.5 z-10">
                <Image
                  src="/company-contact-us/badge-no-passwords.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 shrink-0"
                />
                <span className="font-poppins font-semibold text-[13.5px] leading-[22px] text-[#012226] whitespace-nowrap">
                  No passwords or card details
                </span>
              </div>
            </div>

            {/* Mobile Stack Layout (< sm) */}
            <div className="w-full grid grid-cols-2 gap-3 sm:hidden">
              <div className="relative col-span-2 h-[200px] rounded-[18px] border-4 border-white overflow-hidden shadow-lg">
                <Image
                  src="/company-contact-us/hero-team-collaboration.webp"
                  alt="Zoiko Tech team collaborating at a desk"
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[140px] rounded-[18px] border-4 border-white overflow-hidden shadow-lg">
                <Image
                  src="/company-contact-us/hero-support-specialist.webp"
                  alt="Zoiko Tech specialist"
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <div className="relative h-[140px] rounded-[18px] border-4 border-white overflow-hidden shadow-lg">
                <Image
                  src="/company-contact-us/hero-workspace-discussion.webp"
                  alt="Zoiko Tech workspace discussion"
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-2 flex flex-wrap gap-2 pt-1">
                <div className="bg-white rounded-[14px] shadow-md px-3.5 py-2.5 flex items-center gap-2">
                  <Image
                    src="/company-contact-us/badge-right-team.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                  <span className="font-poppins font-semibold text-[13px] text-[#012226]">
                    One page, the right team
                  </span>
                </div>
                <div className="bg-white rounded-[14px] shadow-md px-3.5 py-2.5 flex items-center gap-2">
                  <Image
                    src="/company-contact-us/badge-no-passwords.svg"
                    alt=""
                    width={18}
                    height={18}
                  />
                  <span className="font-poppins font-semibold text-[13px] text-[#012226]">
                    No passwords or card details
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
