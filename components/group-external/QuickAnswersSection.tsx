"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function QuickAnswersSection() {
  return (
    <section className="w-full pt-[72px] sm:pt-[84px] pb-16 sm:pb-20 bg-white">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[7px]">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Quick answers
        </span>

        <h2 className="font-plus-jakarta font-bold text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          About Zoiko Tech and Zoiko Group
        </h2>

        {/* Image + 2x2 FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-7 pt-[14px] items-stretch">
          {/* Left Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="relative min-h-[300px] lg:min-h-[431px] rounded-[22px] overflow-hidden"
            style={{
              background:
                "linear-gradient(154deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <Image
              src="/group-external/faq-meeting-room.webp"
              alt="Colleagues talking in a meeting room"
              fill
              sizes="(max-width: 1024px) 100vw, 513px"
              className="object-cover"
            />
          </motion.div>

          {/* Right 2x2 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <article className="bg-white border border-[#D5E8E6] rounded-[18px] p-6 flex flex-col gap-1.5">
              <h3 className="font-plus-jakarta font-bold text-[18px] leading-[20.16px] tracking-[-0.025em] text-[#012226]">
                Is Zoiko Tech part of Zoiko Group?
              </h3>
              <p className="font-poppins font-normal text-[15px] leading-[1.65] text-[#51666A]">
                Yes. Zoiko Tech Inc. is a Zoiko Group company.
              </p>
            </article>

            <article className="bg-white border border-[#D5E8E6] rounded-[18px] p-6 flex flex-col gap-1.5">
              <h3 className="font-plus-jakarta font-bold text-[18px] leading-[20.16px] tracking-[-0.025em] text-[#012226]">
                Where can I find information about Zoiko Group?
              </h3>
              <p className="font-poppins font-normal text-[15px] leading-[1.65] text-[#51666A]">
                On the Zoiko Group corporate website, linked as “Zoiko Group” in
                the Company menu and footer once the destination is approved.
              </p>
            </article>

            <article className="bg-white border border-[#D5E8E6] rounded-[18px] p-6 flex flex-col gap-1.5">
              <h3 className="font-plus-jakarta font-bold text-[18px] leading-[20.16px] tracking-[-0.025em] text-[#012226]">
                Does Zoiko Tech run every Zoiko Group platform?
              </h3>
              <p className="font-poppins font-normal text-[15px] leading-[1.65] text-[#51666A]">
                Not necessarily. Zoiko Tech is a technology engine for companies
                across the group, but each platform is attributed to its own
                operator.
              </p>
            </article>

            <article className="bg-white border border-[#D5E8E6] rounded-[18px] p-6 flex flex-col gap-1.5">
              <h3 className="font-plus-jakarta font-bold text-[18px] leading-[20.16px] tracking-[-0.025em] text-[#012226]">
                Who do I contact about Zoiko Tech?
              </h3>
              <p className="font-poppins font-normal text-[15px] leading-[1.65] text-[#51666A]">
                Use{" "}
                <Link
                  href="/company-contact-us"
                  className="font-semibold text-[#1E6E73] hover:text-[#012226] underline underline-offset-2 transition-colors"
                >
                  Contact Us
                </Link>{" "}
                to find the right Zoiko Tech team.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
