"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const CONTEXT_CARDS = [
  {
    title: "About",
    description: "Who we are and what we build.",
    image: "/company-newsroom/context-about.webp",
    alt: "Zoiko Tech modern office interior",
    href: "/about-us",
  },
  {
    title: "Leadership",
    description: "How we’re led and governed.",
    image: "/company-newsroom/context-leadership.webp",
    alt: "Zoiko Tech leadership team meeting",
    href: "/leadership-and-governance",
  },
  {
    title: "Technology Strategy",
    description: "How our platforms fit together.",
    image: "/company-newsroom/context-technology-strategy.webp",
    alt: "Technology architecture and code display",
    href: "/strategy",
  },
  {
    title: "Global Presence",
    description: "Where we operate.",
    image: "/company-newsroom/context-global-presence.webp",
    alt: "Global corporate office towers",
    href: "/global-vision",
  },
];

export default function CorporateContextSection() {
  return (
    <section className="w-full">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-2">
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Corporate context
        </span>

        <h2 className="font-plus-jakarta font-bold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          Get to know Zoiko Tech
        </h2>

        {/* 4 Context Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px] pt-[14px]">
          {CONTEXT_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
            >
              <Link
                href={card.href}
                className="group flex flex-col gap-[1px]"
              >
                <div
                  className="relative w-full h-[210px] rounded-[14px] overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(143deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="pt-[13px] flex items-center justify-between gap-2">
                  <h3 className="font-plus-jakarta font-bold text-[18px] text-[#012226] group-hover:text-[#1E6E73] transition-colors">
                    {card.title}
                  </h3>
                  <Image
                    src="/company-newsroom/icon-card-arrow.svg"
                    alt=""
                    width={18}
                    height={20}
                    className="w-[18px] h-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </div>

                <p className="font-poppins font-normal text-[14px] leading-[1.65] text-[#51666A]">
                  {card.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
