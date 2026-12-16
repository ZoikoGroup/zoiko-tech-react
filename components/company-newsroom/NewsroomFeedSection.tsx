"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const CONTENT_TYPES = [
  "All types",
  "News",
  "Announcement",
  "Press Release",
  "Statement",
];

const TOPICS = [
  "All topics",
  "Corporate",
  "Platforms",
  "Security & Trust",
  "Partnerships",
];

const YEARS = ["All years", "2026", "2025"];

const EXPLORE_LINKS = [
  {
    label: "About Zoiko Tech",
    icon: "/company-newsroom/pill-about.svg",
    href: "/about-us",
  },
  {
    label: "Leadership",
    icon: "/company-newsroom/pill-leadership.svg",
    href: "/leadership-and-governance",
  },
  {
    label: "Technology Strategy",
    icon: "/company-newsroom/pill-strategy.svg",
    href: "/strategy",
  },
  {
    label: "Contact Us",
    icon: "/company-newsroom/pill-contact.svg",
    href: "/company-contact-us",
  },
];

export default function NewsroomFeedSection() {
  const [keyword, setKeyword] = useState("");
  const [contentType, setContentType] = useState("All types");
  const [topic, setTopic] = useState("All topics");
  const [year, setYear] = useState("All years");
  const [showPreviewHint, setShowPreviewHint] = useState(false);

  const handleReset = () => {
    setKeyword("");
    setContentType("All types");
    setTopic("All topics");
    setYear("All years");
  };

  return (
    <section
      id="from-the-newsroom"
      className="w-full scroll-mt-24 pt-2"
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8">
        {/* Section Header with Bottom 3px Rule */}
        <div className="border-b-[3px] border-[#012226] pb-[18px] flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
              Latest
            </span>
            <h2 className="font-plus-jakarta font-bold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
              From the newsroom
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowPreviewHint((prev) => !prev)}
            aria-expanded={showPreviewHint}
            className="h-[36px] px-3.5 rounded-full border border-dashed border-[#9CC9C2] hover:border-[#1E6E73] inline-flex items-center gap-2 font-poppins font-semibold text-[13.5px] leading-[22.28px] text-[#1E6E73] transition-colors cursor-pointer"
          >
            <Image
              src="/company-newsroom/icon-preview-states.svg"
              alt=""
              width={15}
              height={15}
              className="w-[15px] h-[15px]"
            />
            <span>Preview states</span>
          </button>
        </div>

        {showPreviewHint && (
          <div className="mt-4 bg-[#F5FAF9] border border-dashed border-[#9CC9C2] rounded-[12px] px-4 py-3 font-poppins text-[13.5px] text-[#51666A]">
            Currently displaying the approved empty publication state (0
            approved items). Only reviewed, published newsroom records are
            surfaced here.
          </div>
        )}

        {/* Dark Search & Filter Bar */}
        <div className="mt-8 bg-[#012226] rounded-[16px] p-[18px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_auto] gap-3 items-end">
          {/* Search Input */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-search"
              className="font-poppins font-medium text-[12.5px] text-[#A9C9C6]"
            >
              Search news
            </label>
            <div className="relative">
              <Image
                src="/company-newsroom/icon-search.svg"
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10"
              />
              <input
                id="news-search"
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Keyword"
                className="w-full h-[48px] bg-[#0A2B2E]/55 border border-[#2B4B4E] focus:border-[#2FE0C8] rounded-[10px] pl-11 pr-4 font-poppins font-normal text-[15px] text-white placeholder:text-[#89A8A5] outline-none transition-colors"
              />
            </div>
          </div>

          {/* Content type */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-type"
              className="font-poppins font-medium text-[12.5px] text-[#A9C9C6]"
            >
              Content type
            </label>
            <div className="relative">
              <select
                id="news-type"
                value={contentType}
                onChange={(e) => setContentType(e.target.value)}
                className="w-full h-[48px] appearance-none bg-[#0A2B2E]/55 border border-[#2B4B4E] focus:border-[#2FE0C8] rounded-[10px] pl-[18px] pr-8 font-poppins font-normal text-[15px] text-white outline-none transition-colors cursor-pointer"
              >
                {CONTENT_TYPES.map((type) => (
                  <option
                    key={type}
                    value={type}
                    className="bg-[#012226] text-white"
                  >
                    {type}
                  </option>
                ))}
              </select>
              <span
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-2 h-2 border-r-[1.5px] border-b-[1.5px] border-[#A9C9C6] rotate-45 -mt-0.5"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Topic */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-topic"
              className="font-poppins font-medium text-[12.5px] text-[#A9C9C6]"
            >
              Topic
            </label>
            <div className="relative">
              <select
                id="news-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full h-[48px] appearance-none bg-[#0A2B2E]/55 border border-[#2B4B4E] focus:border-[#2FE0C8] rounded-[10px] pl-[18px] pr-8 font-poppins font-normal text-[15px] text-white outline-none transition-colors cursor-pointer"
              >
                {TOPICS.map((t) => (
                  <option
                    key={t}
                    value={t}
                    className="bg-[#012226] text-white"
                  >
                    {t}
                  </option>
                ))}
              </select>
              <span
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-2 h-2 border-r-[1.5px] border-b-[1.5px] border-[#A9C9C6] rotate-45 -mt-0.5"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Year */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="news-year"
              className="font-poppins font-medium text-[12.5px] text-[#A9C9C6]"
            >
              Year
            </label>
            <div className="relative">
              <select
                id="news-year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full h-[48px] appearance-none bg-[#0A2B2E]/55 border border-[#2B4B4E] focus:border-[#2FE0C8] rounded-[10px] pl-[18px] pr-8 font-poppins font-normal text-[15px] text-white outline-none transition-colors cursor-pointer"
              >
                {YEARS.map((y) => (
                  <option
                    key={y}
                    value={y}
                    className="bg-[#012226] text-white"
                  >
                    {y}
                  </option>
                ))}
              </select>
              <span
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-2 h-2 border-r-[1.5px] border-b-[1.5px] border-[#A9C9C6] rotate-45 -mt-0.5"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={handleReset}
            className="h-[48px] px-[18px] border border-[#2B4B4E] hover:border-[#7FF0DD]/70 rounded-[10px] font-poppins font-semibold text-[14px] text-white transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>

        {/* Status Bar */}
        <div className="mt-[18px] flex flex-wrap items-center justify-between gap-3.5">
          <span className="font-poppins font-semibold text-[14px] leading-[1.65] text-[#012226]">
            0 approved items
          </span>
          <span className="font-poppins font-normal text-[14px] leading-[1.65] text-[#51666A]">
            Newest first
          </span>
        </div>

        {/* Empty State Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-7 bg-[#FBFDFC] border border-dashed border-[#9CC9C2] rounded-[18px] p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10"
        >
          <div className="shrink-0">
            <Image
              src="/company-newsroom/empty-news-illustration.svg"
              alt="Empty newsroom publication placeholder"
              width={260}
              height={200}
              className="w-[220px] sm:w-[260px] h-auto"
            />
          </div>

          <div className="flex-1 max-w-[794px] flex flex-col gap-[7px]">
            <h3 className="font-plus-jakarta font-bold text-[24px] sm:text-[26px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
              No news published yet
            </h3>
            <p className="font-poppins font-normal text-[15px] sm:text-[16px] leading-[26.39px] text-[#51666A] max-w-[560px]">
              Approved company news and announcements will appear here with
              their type and date. In the meantime, learn more about Zoiko
              Tech.
            </p>

            {/* Quick Explore Pills */}
            <div className="flex flex-wrap items-center gap-2.5 pt-[11px]">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="h-[44px] px-4 rounded-full bg-white border border-[#D5E8E6] hover:border-[#1E6E73] inline-flex items-center gap-2 transition-colors"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="w-4 h-4 shrink-0"
                  />
                  <span className="font-poppins font-semibold text-[14px] leading-[1.65] text-[#012226]">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
