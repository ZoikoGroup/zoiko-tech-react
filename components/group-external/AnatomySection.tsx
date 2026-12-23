"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ANATOMY_SPECS = [
  {
    number: "1",
    title: "Canonical label",
    description: "Always “Zoiko Group” — no keyword-stuffed variants.",
  },
  {
    number: "2",
    title: "Decorative arrow",
    description:
      "Signals an external site. Not focusable; the accessible name adds “external site”.",
  },
  {
    number: "3",
    title: "Comfortable target",
    description:
      "At least 44px tall, with the label wrapping before the arrow on small screens.",
  },
  {
    number: "4",
    title: "One focus stop",
    description:
      "Tab once, Enter to go. Visible focus ring; no hover-only behavior.",
  },
];

export default function AnatomySection() {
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
          Anatomy
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          One link, built to be accessible
        </h2>

        {/* Diagram + Numbered List */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-9 pt-[20px]">
          {/* Annotated Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="w-full flex justify-center"
          >
            <Image
              src="/group-external/anatomy-link-diagram.svg"
              alt="Annotated link diagram: one focusable anchor containing the label Zoiko Group and a decorative external arrow, at least 44 pixels tall"
              width={627}
              height={290}
              className="w-full max-w-[627px] h-auto"
            />
          </motion.div>

          {/* 4 Specs */}
          <ol className="flex flex-col gap-3.5">
            {ANATOMY_SPECS.map((spec) => (
              <li key={spec.number} className="flex items-start gap-4">
                <span className="w-[30px] h-[30px] rounded-full bg-[#012226] text-[#2FE0C8] font-poppins font-bold text-[13px] flex items-center justify-center shrink-0 mt-0.5">
                  {spec.number}
                </span>
                <div className="flex flex-col">
                  <span className="font-poppins font-bold text-[15px] leading-[1.65] text-[#012226]">
                    {spec.title}
                  </span>
                  <span className="font-poppins font-normal text-[14.5px] sm:text-[15px] leading-[1.65] text-[#51666A]">
                    {spec.description}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Full-Width Keyboard Banner */}
        <div
          className="relative mt-4 w-full h-[210px] sm:h-[235px] rounded-[22px] overflow-hidden"
          style={{
            background:
              "linear-gradient(174deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
          }}
        >
          <Image
            src="/group-external/anatomy-keyboard.webp"
            alt="Hands typing on a keyboard"
            fill
            sizes="(max-width: 1240px) 100vw, 1176px"
            className="object-cover"
          />

          <div className="absolute left-4 bottom-4 bg-white rounded-full px-3 py-1.5 shadow-sm">
            <span className="font-poppins font-semibold text-[12px] text-[#012226]">
              Works with keyboard, touch and screen readers
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
