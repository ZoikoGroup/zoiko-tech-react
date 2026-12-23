"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const PRESS_ITEMS = [
  {
    number: "01",
    title: "Press Releases",
    description: "Official company releases, each on its own canonical page.",
    cta: "View press releases →",
    href: "#from-the-newsroom",
  },
  {
    number: "02",
    title: "Media Resources",
    description: "Approved logos, company facts and media assets.",
    cta: "Open media resources →",
    href: "/media-center",
  },
  {
    number: "03",
    title: "Media enquiries",
    description:
      "Journalists can reach us through the Media route on Contact Us.",
    cta: "Go to Contact Us →",
    href: "/company-contact-us",
  },
];

export default function PressMediaSection() {
  return (
    <section
      id="press-and-media"
      className="relative w-full bg-[#03201F] py-16 sm:py-20 overflow-hidden scroll-mt-24"
    >
      {/* Background Image (white-ground mesh inverted + screened onto #03201F) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <Image
          src="/company-newsroom/press-media-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center invert mix-blend-screen opacity-45"
        />
      </div>

      <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-2">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#7FF0DD]">
          Press &amp; media
        </span>

        <h2 className="font-plus-jakarta font-bold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-white">
          Looking for something specific?
        </h2>

        {/* 3-Column Strip */}
        <div className="mt-[18px] border-t border-[#7FF0DD]/30 grid grid-cols-1 md:grid-cols-3">
          {PRESS_ITEMS.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`pt-[26px] pb-6 flex flex-col justify-between min-h-[240px] sm:min-h-[259px] ${
                idx > 0
                  ? "border-t md:border-t-0 md:border-l border-[#7FF0DD]/20 md:pl-8"
                  : ""
              } ${idx < PRESS_ITEMS.length - 1 ? "md:pr-8" : ""}`}
            >
              <div>
                <span
                  className="block font-plus-jakarta font-extrabold text-[46px] leading-none tracking-[-0.02em] text-transparent"
                  style={{
                    WebkitTextStroke: "1px rgba(127, 240, 221, 0.55)",
                  }}
                >
                  {item.number}
                </span>

                <h3 className="mt-5 font-plus-jakarta font-bold text-[22px] leading-snug text-white">
                  {item.title}
                </h3>

                <p className="mt-2 font-poppins font-normal text-[15px] leading-[1.65] text-[#A9C4C2] max-w-[330px]">
                  {item.description}
                </p>
              </div>

              <Link
                href={item.href}
                className="mt-6 inline-flex font-poppins font-semibold text-[14.5px] leading-[23.93px] text-[#2FE0C8] hover:text-[#7FF0DD] transition-colors"
              >
                {item.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
