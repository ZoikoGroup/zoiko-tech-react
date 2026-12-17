"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PrivacySafetySection() {
  return (
    <section
      className="w-full py-20 lg:py-24"
      style={{
        background:
          "linear-gradient(-90deg, rgba(52, 212, 202, 0.2) 9%, rgba(6, 35, 31, 0.2) 29%), #03201F",
      }}
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-2">
        {/* Eyebrow */}
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#7FF0DD]">
          Privacy &amp; safety
        </span>

        {/* Heading */}
        <h2 className="font-plus-jakarta font-bold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-white">
          Contacting us safely
        </h2>

        {/* 3 Safety Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-[22px]">
          {/* Card 1: Your data */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0 }}
            className="bg-white/[0.03] border border-[#7FF0DD]/[0.22] rounded-[18px] p-[26px] pb-8 flex flex-col"
          >
            <Image
              src="/company-contact-us/safety-your-data.svg"
              alt=""
              width={26}
              height={26}
              className="w-[26px] h-[26px]"
            />
            <h3 className="pt-4 font-plus-jakarta font-bold text-[18px] text-white">
              Your data
            </h3>
            <p className="pt-1.5 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#A9C4C2]">
              We collect only what’s needed to respond. Read the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold underline text-[#2FE0C8] hover:text-[#7FF0DD] transition-colors"
              >
                privacy notice
              </Link>
              .
            </p>
          </motion.div>

          {/* Card 2: Beware of impersonation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="bg-white/[0.03] border border-[#7FF0DD]/[0.22] rounded-[18px] p-[26px] pb-8 flex flex-col"
          >
            <Image
              src="/company-contact-us/safety-impersonation.svg"
              alt=""
              width={26}
              height={26}
              className="w-[26px] h-[26px]"
            />
            <h3 className="pt-4 font-plus-jakarta font-bold text-[18px] text-white">
              Beware of impersonation
            </h3>
            <p className="pt-1.5 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#A9C4C2]">
              We never ask for passwords, codes or payment details by email or
              form. If in doubt, start from this page.
            </p>
          </motion.div>

          {/* Card 3: Security issues */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="bg-white/[0.03] border border-[#7FF0DD]/[0.22] rounded-[18px] p-[26px] pb-8 flex flex-col"
          >
            <Image
              src="/company-contact-us/safety-security-issues.svg"
              alt=""
              width={26}
              height={26}
              className="w-[26px] h-[26px]"
            />
            <h3 className="pt-4 font-plus-jakarta font-bold text-[18px] text-white">
              Security issues
            </h3>
            <p className="pt-1.5 font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#A9C4C2]">
              Report vulnerabilities through{" "}
              <Link
                href="/cybersecurity-protection"
                className="font-semibold underline text-[#2FE0C8] hover:text-[#7FF0DD] transition-colors"
              >
                Responsible Disclosure
              </Link>{" "}
              — not the general form.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
