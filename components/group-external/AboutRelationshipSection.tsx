"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutRelationshipSection() {
  return (
    <section className="w-full py-[50px]">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[7px]">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Placement 4 · Optional context
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          Relationship copy on About
        </h2>

        <p className="pt-[2px] font-poppins font-normal text-[15px] sm:text-[16px] leading-[26.39px] text-[#51666A] max-w-[680px]">
          An optional, short line on About Zoiko Tech — one inline link at most,
          and no separate call-to-action button.
        </p>

        {/* Horizontal Context Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mt-5 bg-white border border-[#D5E8E6] rounded-[20px] overflow-hidden flex flex-col sm:flex-row"
        >
          {/* Left Office Image */}
          <div
            className="relative w-full sm:w-[200px] min-h-[200px] sm:min-h-[220px] shrink-0"
            style={{
              background:
                "linear-gradient(148deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <Image
              src="/group-external/about-office-building.webp"
              alt="Corporate office building"
              fill
              sizes="(max-width: 640px) 100vw, 200px"
              className="object-cover"
            />
          </div>

          {/* Right Copy */}
          <div className="flex-1 px-6 sm:px-[26px] py-7 sm:py-[34px] flex flex-col justify-center gap-1">
            <span className="font-poppins font-semibold text-[11px] uppercase tracking-[0.16em] text-[#1E6E73]">
              About Zoiko Tech · relationship module
            </span>

            <h3 className="font-plus-jakarta font-bold text-[22px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
              Part of a wider group
            </h3>

            <p className="pt-[3px] font-poppins font-normal text-[15px] leading-[1.65] text-[#51666A]">
              Zoiko Tech Inc. is a{" "}
              <strong className="font-semibold text-[#012226]">
                Zoiko Group
              </strong>{" "}
              company, and serves as a technology engine for companies across
              the wider Zoiko Group.
            </p>

            <p className="pt-[3px] font-poppins font-normal text-[13.5px] leading-[22.28px] text-[#51666A]">
              Group companies and platforms are separately attributed — this
              line doesn’t mean Zoiko Tech operates or contracts for each of
              them.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
