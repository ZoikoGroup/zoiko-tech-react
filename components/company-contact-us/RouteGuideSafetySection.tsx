"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface RouteGuideRow {
  need: string;
  routeLabel: string;
  routeId?: string;
  href?: string;
}

const ROUTE_GUIDE_ROWS: RouteGuideRow[] = [
  {
    need: "I want pricing, a demo or to buy",
    routeLabel: "Enterprise Sales",
    routeId: "enterprise-sales",
  },
  {
    need: "I have a general question about the company",
    routeLabel: "General Inquiries",
    routeId: "general-inquiries",
  },
  {
    need: "I’m a journalist",
    routeLabel: "Media",
    routeId: "media",
  },
  {
    need: "I’m building with Zoiko Tech APIs",
    routeLabel: "Developer Support",
    routeId: "developer-support",
  },
  {
    need: "I found a security issue",
    routeLabel: "Security",
    routeId: "security",
  },
  {
    need: "I need help with an existing account",
    routeLabel: "Help & Support",
    href: "/global-support",
  },
];

const DO_NOT_SEND_ITEMS = [
  "Passwords, one-time codes or API keys",
  "Card numbers or bank details",
  "Exploit code or vulnerability details — use Responsible Disclosure",
  "Sensitive personal data — use Privacy rights for data requests",
];

export default function RouteGuideSafetySection() {
  const handleSelectRoute = (routeId: string) => {
    window.dispatchEvent(
      new CustomEvent("zoiko:select-route", { detail: routeId })
    );
    const el = document.getElementById("choose-a-route");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="w-full pt-[22px] pb-4">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-[1080px] mx-auto bg-white border border-[#D5E8E6] rounded-[24px] shadow-[0_30px_70px_0_rgba(1,34,38,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-2"
        >
          {/* Left Column: Which route should I use? */}
          <div className="p-6 sm:p-9 pt-8 sm:pt-[44px] flex flex-col gap-[5px]">
            <span className="font-poppins font-semibold text-[11.5px] uppercase tracking-[0.18em] text-[#1E6E73]">
              Not sure?
            </span>
            <h2 className="font-plus-jakarta font-bold text-[26px] sm:text-[30px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
              Which route should I use?
            </h2>

            <div className="pt-[11px] flex flex-col">
              {ROUTE_GUIDE_ROWS.map((row) => (
                <div
                  key={row.need}
                  className="grid grid-cols-1 sm:grid-cols-[1.22fr_1fr] items-start sm:items-center gap-1 sm:gap-4 py-[11px] border-b border-[#D5E8E6]"
                >
                  <span className="font-poppins font-medium text-[14.5px] leading-[23.93px] text-[#51666A]">
                    {row.need}
                  </span>

                  {row.href ? (
                    <Link
                      href={row.href}
                      className="font-poppins font-semibold text-[14.5px] leading-[23.93px] text-[#1E6E73] underline underline-offset-2 hover:text-[#012226] transition-colors justify-self-start"
                    >
                      {row.routeLabel}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => row.routeId && handleSelectRoute(row.routeId)}
                      className="font-poppins font-semibold text-[14.5px] leading-[23.93px] text-[#1E6E73] underline underline-offset-2 hover:text-[#012226] transition-colors text-left cursor-pointer justify-self-start"
                    >
                      {row.routeLabel}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: What not to send */}
          <div className="bg-[#F5FAF9] border-t lg:border-t-0 lg:border-l border-[#D5E8E6] p-6 sm:p-9 pt-8 sm:pt-[44px] lg:pb-[76px] flex flex-col gap-[5px]">
            <span className="font-poppins font-semibold text-[11.5px] uppercase tracking-[0.18em] text-[#1E6E73]">
              Keep yourself safe
            </span>
            <h2 className="font-plus-jakarta font-bold text-[26px] sm:text-[30px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
              What not to send
            </h2>

            <ul className="pt-[11px] flex flex-col gap-3">
              {DO_NOT_SEND_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-[8px] bg-[#FDECEA] flex items-center justify-center shrink-0 mt-0.5">
                    <Image
                      src="/company-contact-us/icon-warning-ban.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="w-4 h-4"
                    />
                  </span>
                  <span className="font-poppins font-normal text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="pt-3 font-poppins font-normal text-[14px] leading-[23.09px] text-[#51666A]">
              Zoiko Tech will never ask for your password or payment details
              through this page.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
