"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface IntentItem {
  id: string;
  wheelTitle: string;
  wheelSubtitle: string;
  cardTitle: string;
  cardDescription: string;
  ctaLabel: string;
  href: string;
  icon: string;
  /** Exact center coordinates on the 520x520 wheel canvas (percentages) */
  leftPct: number;
  topPct: number;
  angleDeg: number;
}

const INTENTS: IntentItem[] = [
  {
    id: "enterprise",
    wheelTitle: "Enterprise",
    wheelSubtitle: "Contact Sales",
    cardTitle: "Enterprise",
    cardDescription: "Solutions and sales conversations",
    ctaLabel: "Contact Sales",
    href: "/contact-us",
    icon: "/global-presence/icon-intent-enterprise.svg",
    leftPct: 50,
    topPct: 6,
    angleDeg: -90,
  },
  {
    id: "careers",
    wheelTitle: "Careers",
    wheelSubtitle: "Explore roles",
    cardTitle: "Careers",
    cardDescription: "Roles and hiring locations",
    ctaLabel: "Explore Careers",
    href: "/careers",
    icon: "/global-presence/icon-intent-careers.svg",
    leftPct: 91.8,
    topPct: 36.4,
    angleDeg: -18,
  },
  {
    id: "partners",
    wheelTitle: "Partners",
    wheelSubtitle: "Work together",
    cardTitle: "Partners",
    cardDescription: "Ways to work together",
    ctaLabel: "Partners",
    href: "/partners",
    icon: "/global-presence/icon-intent-partners.svg",
    leftPct: 75.9,
    topPct: 85.6,
    angleDeg: 54,
  },
  {
    id: "media",
    wheelTitle: "Media",
    wheelSubtitle: "Newsroom",
    cardTitle: "Media",
    cardDescription: "Press and newsroom enquiries",
    ctaLabel: "Newsroom",
    href: "/media-center",
    icon: "/global-presence/icon-intent-media.svg",
    leftPct: 24.1,
    topPct: 85.6,
    angleDeg: 126,
  },
  {
    id: "general",
    wheelTitle: "General",
    wheelSubtitle: "Contact Us",
    cardTitle: "General enquiries",
    cardDescription: "Anything else",
    ctaLabel: "Contact Us",
    href: "/contact-us",
    icon: "/global-presence/icon-intent-general.svg",
    leftPct: 8.2,
    topPct: 36.4,
    angleDeg: 198,
  },
];

export default function ContactByIntentSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeIntent = INTENTS.find((item) => item.id === activeId) ?? null;

  return (
    <section
      id="contact-by-intent"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(14, 124, 113, 0.05) 3%, rgba(14, 124, 113, 0) 3%), linear-gradient(90deg, rgba(14, 124, 113, 0.05) 3%, rgba(14, 124, 113, 0) 3%), #F6FBFA",
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[48px] px-6 sm:px-[32px]">
        {/* Section header with D */}
        <div className="flex items-start gap-[18px] sm:gap-[24px]">
          <div className="w-[72px] shrink-0 sm:w-[120px]">
            <span
              aria-hidden="true"
              className="block font-plus-jakarta text-[72px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#1E6E73] sm:text-[96px]"
            >
              D
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <span className="font-poppins text-[12px] font-semibold uppercase leading-none tracking-[0.24em] text-[#51666A]">
              Contact by intent
            </span>
            <h2 className="max-w-[814px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[44px]">
              Pick your reason, not your nearest office
            </h2>
            <p className="max-w-[700px] pt-[5px] font-poppins text-[16px] font-normal leading-[28px] text-[#51666A] sm:text-[17px]">
              Location doesn’t decide who you should contact — your reason does.
            </p>
          </div>
        </div>

        {/* Wheel + Action Cards */}
        <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:gap-[76px] lg:pl-[20px]">
          {/* Left: 520x520 Radial Intent Wheel */}
          <div className="relative mx-auto hidden h-[440px] w-[440px] shrink-0 sm:block xl:h-[520px] xl:w-[520px]">
            {/* Base concentric rings SVG (395.22 / 520 = 76%) */}
            <img
              src="/global-presence/intent-wheel-ring.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 object-contain"
            />

            {/* Radial spoke lines */}
            <svg
              viewBox="0 0 520 520"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {INTENTS.map((item) => {
                const rad = (item.angleDeg * Math.PI) / 180;
                const x2 = 260 + Math.cos(rad) * 197.6;
                const y2 = 260 + Math.sin(rad) * 197.6;
                const isActive = activeId === item.id;
                return (
                  <line
                    key={item.id}
                    x1={260}
                    y1={260}
                    x2={x2}
                    y2={y2}
                    stroke={isActive ? "#1E6E73" : "#B8D2CF"}
                    strokeWidth={isActive ? 2.5 : 1.75}
                    className="transition-colors duration-200"
                  />
                );
              })}
            </svg>

            {/* Center hub (166.41 / 520 = 32%) */}
            <div className="absolute left-1/2 top-1/2 z-10 flex h-[32%] w-[32%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#012226] px-3 text-center">
              <span className="font-poppins text-[11px] font-normal uppercase leading-[1.65] tracking-[0.14em] text-[#7FF0DD]">
                {activeIntent ? activeIntent.ctaLabel : "WHERE TO?"}
              </span>
              <span className="mt-[2.89px] font-plus-jakarta text-[16px] font-bold leading-tight text-white">
                {activeIntent ? activeIntent.wheelTitle : "Pick your reason"}
              </span>
            </div>

            {/* 5 orbital nodes */}
            {INTENTS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setActiveId(item.id)}
                  onMouseLeave={() => setActiveId(null)}
                  style={{ left: `${item.leftPct}%`, top: `${item.topPct}%` }}
                  className="group absolute z-20 flex w-[132px] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
                >
                  <span
                    className={`flex h-[60px] w-[60px] items-center justify-center rounded-[30px] border-2 border-[#1E6E73] bg-white shadow-[0px_10px_24px_0px_rgba(1,34,38,0.12)] transition-transform duration-200 ${
                      isActive
                        ? "scale-110 bg-[#EEFAF8]"
                        : "group-hover:scale-105"
                    }`}
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                  </span>
                  <span className="mt-[5.9px] font-plus-jakarta text-[15px] font-bold leading-tight text-[#012226]">
                    {item.wheelTitle}
                  </span>
                  <span className="font-poppins text-[12px] font-normal leading-[1.65] text-[#51666A]">
                    {item.wheelSubtitle}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: 5 Intent Action Rows (560px in Figma) */}
          <div className="flex w-full max-w-[560px] flex-col gap-[10px]">
            {INTENTS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onMouseEnter={() => setActiveId(item.id)}
                  onMouseLeave={() => setActiveId(null)}
                  className={`group flex items-center justify-between gap-[14px] rounded-[4px] border border-[#012226] bg-white px-[18px] py-[16px] shadow-[4px_4px_0px_0px_#DDF4F2] transition-colors duration-200 ${
                    isActive ? "bg-[#EEFAF8]" : "hover:bg-[#EEFAF8]/60"
                  }`}
                >
                  <div className="flex min-w-0 items-center">
                    <Image
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />

                    <div className="min-w-0 pl-[20px]">
                      <h3 className="font-plus-jakarta text-[16px] font-bold leading-tight text-[#51666A] group-hover:text-[#0B1F22]">
                        {item.cardTitle}
                      </h3>
                      <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                        {item.cardDescription}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-poppins text-[14px] font-semibold leading-[1.65] text-[#1E6E73] transition-transform duration-200 group-hover:translate-x-0.5">
                    {item.ctaLabel} →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
