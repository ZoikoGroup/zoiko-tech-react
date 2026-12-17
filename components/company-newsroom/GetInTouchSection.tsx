"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function GetInTouchSection() {
  return (
    <section className="w-full pb-12">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-2"
        >
          {/* Left Panel: Talk to Zoiko Tech */}
          <div
            className="p-8 sm:p-11 flex flex-col items-start gap-3"
            style={{
              background:
                "linear-gradient(158deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <h2 className="pt-2 font-plus-jakarta font-bold text-[28px] sm:text-[32px] leading-[1.12] tracking-[-0.02em] text-white">
              Talk to Zoiko Tech
            </h2>
            <p className="font-poppins font-normal text-[15px] sm:text-[16px] leading-[1.65] text-[#CFE5E2]">
              Explore platforms and solutions for your organization.
            </p>
            <Link
              href="/company-contact-us"
              className="mt-1 px-6 py-[13.5px] rounded-[10px] bg-[#2FE0C8] hover:bg-[#57E8D4] text-[#001415] font-poppins font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors"
            >
              <span>Contact Sales</span>
              <Image
                src="/company-newsroom/icon-btn-dark.svg"
                alt=""
                width={17}
                height={17}
                className="w-[17px] h-[17px]"
              />
            </Link>
          </div>

          {/* Right Panel: Media inquiry */}
          <div className="p-8 sm:p-11 bg-[#DDF4F2] flex flex-col items-start gap-3">
            <h2 className="pt-2 font-plus-jakarta font-bold text-[28px] sm:text-[32px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
              Media inquiry
            </h2>
            <p className="font-poppins font-normal text-[15px] sm:text-[16px] leading-[1.65] text-[#51666A]">
              For journalists and media organizations.
            </p>
            <Link
              href="/company-contact-us"
              className="mt-1 px-6 py-[13.5px] rounded-[10px] bg-[#1E6E73] hover:bg-[#17575B] text-white font-poppins font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 transition-colors"
            >
              <span>Contact the media team</span>
              <Image
                src="/company-newsroom/icon-btn-white.svg"
                alt=""
                width={17}
                height={17}
                className="w-[17px] h-[17px]"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
