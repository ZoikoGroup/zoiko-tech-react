"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type React from "react";

const heroPills = [
  {
    label: "Browse by platform",
    href: "#browse-platform",
    icon: "/help-support/hs-hero-pill-1.svg",
  },
  {
    label: "Browse by topic",
    href: "#browse-topic",
    icon: "/help-support/hs-hero-pill-2.svg",
  },
  {
    label: "View System Status",
    href: "/status",
    icon: "/help-support/hs-hero-pill-3.svg",
  },
  {
    label: "Contact Support",
    href: "/contact-us",
    icon: "/help-support/hs-hero-pill-4.svg",
  },
] as const;

export function HeroAndSearchSection() {
  const [query, setQuery] = useState("");
  const [searchedQuery, setSearchedQuery] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchedQuery(trimmed || null);
  };

  return (
    <div className="relative w-full">
      {/* Dark Hero Banner (#1809:4051) */}
      <section
        className="relative w-full overflow-hidden pt-[24px] lg:min-h-[700px]"
        style={{
          background:
            "linear-gradient(160deg, rgba(1, 34, 38, 1) 0%, rgba(6, 50, 53, 1) 50%, rgba(13, 95, 97, 1) 100%)",
        }}
      >
        {/* Warm Radial Glow (#1809:4052) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 20%, rgba(242, 226, 168, 0.18) 0%, rgba(242, 226, 168, 0) 70%)",
          }}
          aria-hidden="true"
        />

        {/* Transparent Constellation Overlay (#1809:4052, NORMAL blend) */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <Image
            src="/help-support/hs-hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Main Hero Container (#1809:4053) */}
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-9 pb-[148px] pt-6 lg:min-h-[624px] lg:grid-cols-[570px_minmax(0,1fr)] lg:pb-[120px] lg:pt-[30px]">
            {/* Left Copy Column (#1809:4068) */}
            <div className="flex flex-col items-start">
              <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                Support &amp; Portals
              </span>

              <h1 className="pt-4 font-[family-name:var(--font-plus-jakarta)] text-[48px] font-extrabold leading-[1.02] tracking-[-0.045em] text-white sm:text-[64px] lg:text-[72px] lg:leading-[73.44px]">
                Help &amp; <span className="text-[#F2E2A8]">Support</span>
              </h1>

              <p className="mt-4 max-w-[540px] font-[family-name:var(--font-poppins)] text-[16.5px] leading-[1.65] text-[#C4D9D7] sm:text-[18.5px] sm:leading-[30.52px]">
                Find the right Zoiko Tech help path, from self-service guidance
                and technical documentation to service status and support
                escalation.
              </p>

              {/* Hero Quick Path Pills (#1809:4078) */}
              <div className="flex w-full flex-wrap items-center gap-2.5 pt-6">
                {heroPills.map((pill) => (
                  <Link
                    key={pill.label}
                    href={pill.href}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border-[0.8px] border-[#7FF0DD]/30 bg-white/[0.07] px-[14px] py-[9px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#E6F2F1] transition hover:bg-white/[0.14]"
                  >
                    <Image
                      src={pill.icon}
                      alt=""
                      width={16}
                      height={16}
                      aria-hidden="true"
                    />
                    <span>{pill.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Isometric Illustration (#1812:6183) */}
            <div className="relative flex items-center justify-center lg:-mr-20 lg:h-[529px]">
              <Image
                src="/help-support/hs-hero-graphic.webp"
                alt="Zoiko Tech support navigation paths illustration"
                width={789}
                height={579}
                priority
                className="h-auto w-full max-w-[660px] object-contain lg:max-w-[789px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Search Help Card (#1809:4814) */}
      <div className="relative z-20 mx-auto -mt-[121px] w-full max-w-[1240px] px-6 sm:px-8">
        <div
          className="grid grid-cols-1 gap-6 rounded-[26px] bg-white p-6 shadow-[0_30px_70px_0_rgba(1,34,38,0.22)] sm:p-[30px] lg:gap-[30px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "760.2px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          {/* Left Search Column (#1809:4817) */}
          <div className="flex flex-col">
            <label
              htmlFor="hs-search-input"
              className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]"
            >
              Search help
            </label>

            <form
              onSubmit={handleSubmit}
              className="mt-[10px] flex items-center gap-[10px] rounded-[14px] border-[0.8px] border-[#C9DEDB] p-[6px_6px_6px_16px]"
            >
              <Image
                src="/help-support/hs-search-20.svg"
                alt=""
                width={20}
                height={20}
                className="shrink-0"
                aria-hidden="true"
              />
              <input
                id="hs-search-input"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (!e.target.value.trim()) setSearchedQuery(null);
                }}
                placeholder="Product, topic or issue"
                className="h-[48px] w-full min-w-0 bg-white font-[family-name:var(--font-poppins)] text-[16px] text-[#0B1F22] placeholder:text-[#757575] outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-[48px] shrink-0 items-center justify-center rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#17585C]"
              >
                Search
              </button>
            </form>

            <p className="pt-2 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
              Use product, topic or issue terms. Never enter passwords, payment
              data, API secrets or other sensitive information.
            </p>

            {searchedQuery && (
              <p className="pt-2 font-[family-name:var(--font-poppins)] text-[13px] text-[#1E6E73]">
                No public guides matched &ldquo;{searchedQuery}&rdquo; yet —
                browse by platform, topic, or contact support below.
              </p>
            )}
          </div>

          {/* Right Status Notice Column (#1809:4834) */}
          <div className="flex flex-col justify-center border-t-[0.8px] border-[#D5E8E6] pt-5 lg:border-l-[0.8px] lg:border-t-0 lg:pl-7 lg:pt-0">
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold text-[#0B1F22]">
              Is something down?
            </h2>
            <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
              Service health lives on System Status — we don’t copy incident
              details here.
            </p>
            <div className="pt-[10px]">
              <Link
                href="/status"
                className="inline-flex h-[43.1px] items-center gap-2 rounded-[12px] bg-[#012226] px-[14px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-white transition hover:bg-[#0b3a40]"
              >
                <Image
                  src="/help-support/hs-status-dark-20.svg"
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <span>View System Status</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
