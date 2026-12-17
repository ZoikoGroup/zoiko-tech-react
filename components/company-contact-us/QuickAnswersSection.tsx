"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const QUICK_ANSWERS = [
  {
    question: "I need help with my account or a product.",
    prefix: "Existing customers get the fastest help through ",
    linkLabel: "Help & Support",
    linkHref: "/global-support",
    suffix: ".",
  },
  {
    question: "I want to exercise my privacy rights.",
    prefix: "Use the ",
    linkLabel: "Privacy rights",
    linkHref: "/privacy-policy",
    suffix: " process for access and deletion requests.",
  },
  {
    question: "I’m interested in partnering with Zoiko Tech.",
    prefix: "See partnership paths and express interest on ",
    linkLabel: "Partners",
    linkHref: "/supplier",
    suffix: ".",
  },
  {
    question: "I’m looking for a job.",
    prefix: "Browse open roles and how hiring works on ",
    linkLabel: "Careers",
    linkHref: "/about-us",
    suffix: ".",
  },
];

export default function QuickAnswersSection() {
  return (
    <section className="w-full py-20 lg:py-24 bg-white">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-2">
        {/* Eyebrow */}
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Quick answers
        </span>

        {/* Heading */}
        <h2 className="font-plus-jakarta font-bold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          Other ways we can help
        </h2>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 pt-[18px]">
          {QUICK_ANSWERS.map((item, idx) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="py-[21px] border-b border-[#D5E8E6] flex flex-col gap-[5px]"
            >
              <h3 className="font-plus-jakarta font-bold text-[19px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
                {item.question}
              </h3>
              <p className="font-poppins font-normal text-[15px] leading-[1.65] text-[#51666A]">
                {item.prefix}
                <Link
                  href={item.linkHref}
                  className="font-semibold underline text-[#1E6E73] hover:text-[#012226] transition-colors"
                >
                  {item.linkLabel}
                </Link>
                {item.suffix}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
