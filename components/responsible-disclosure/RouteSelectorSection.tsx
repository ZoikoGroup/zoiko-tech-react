"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type React from "react";

interface RouteOption {
  id: string;
  label: string;
  icon: string;
  routeTitle: string;
  routeDescription: string;
  ctaLabel: string;
  ctaHref: string;
}

const routeOptions: readonly RouteOption[] = [
  {
    id: "vulnerability",
    label: "A possible security flaw in a Zoiko Tech system",
    icon: "/responsible-disclosure/rd-route-icon-1.svg",
    routeTitle: "It sounds like a potential vulnerability",
    routeDescription:
      "Please read the guidelines below, prepare a minimal report, and use the verified reporting channel once it’s available.",
    ctaLabel: "Review reporting guidelines",
    ctaHref: "#reporting-guidelines",
  },
  {
    id: "account",
    label: "A sign-in, billing or account problem",
    icon: "/responsible-disclosure/rd-route-icon-2.svg",
    routeTitle: "Help & Support handles account questions",
    routeDescription:
      "For sign-in issues, billing inquiries, or everyday customer support, reach out through Help & Support rather than security disclosure.",
    ctaLabel: "Go to Help & Support",
    ctaHref: "/global-support",
  },
  {
    id: "outage",
    label: "A service that’s down or slow",
    icon: "/responsible-disclosure/rd-route-icon-3.svg",
    routeTitle: "Check live service availability first",
    routeDescription:
      "Service interruptions, maintenance windows, and operational incident updates are published directly on System Status.",
    ctaLabel: "Go to System Status",
    ctaHref: "/status",
  },
  {
    id: "abuse",
    label: "Phishing, spam or domain abuse",
    icon: "/responsible-disclosure/rd-route-icon-4.svg",
    routeTitle: "Report abuse or suspicious communications",
    routeDescription:
      "Phishing attempts, spam, or domain misuse can be forwarded through our general contact channels once verified.",
    ctaLabel: "Go to Contact Us",
    ctaHref: "/contact-us",
  },
  {
    id: "ai",
    label: "An AI feature behaving badly (no security flaw)",
    icon: "/responsible-disclosure/rd-route-icon-5.svg",
    routeTitle: "Responsible AI covers non-security AI behavior",
    routeDescription:
      "If an AI feature produced harmful, unfair, or inaccurate output without a security vulnerability, visit Responsible AI.",
    ctaLabel: "Go to Responsible AI",
    ctaHref: "/responsible-ai",
  },
] as const;

const examples = [
  "Authentication bypass",
  "Exposure of other users’ data",
  "Injection flaws",
  "Privilege escalation",
] as const;

export function RouteSelectorSection() {
  const [selectedId, setSelectedId] = useState<string>("vulnerability");
  const activeRoute =
    routeOptions.find((opt) => opt.id === selectedId) ?? routeOptions[0];

  return (
    <section id="route-finder" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1774:15210) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Is this a vulnerability?
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Find the right route in one step
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Choose what best describes your issue. Ordinary support, outages and
            AI concerns each have their own destination.
          </p>
        </div>

        {/* Interactive Two-Column Route Triage (#1774:15222) */}
        <div
          className="mt-[44px] grid grid-cols-1 items-start gap-[32px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "486.2px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          {/* Left Fieldset Options Card (#1774:15223) */}
          <fieldset className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[26px]">
            <legend className="float-left w-full pb-[14px] font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-[#0B1F22]">
              What are you trying to report?
            </legend>

            <div className="clear-both flex flex-col gap-[10px]">
              {routeOptions.map((option) => {
                const isSelected = option.id === selectedId;
                return (
                  <label
                    key={option.id}
                    className={`flex cursor-pointer items-center gap-3 rounded-[14px] border-[0.8px] p-[14px] transition ${
                      isSelected
                        ? "border-[#1E6E73] bg-[#EEFAF8]"
                        : "border-[#D5E8E6] bg-white hover:border-[#A8DDD6]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="disclosure-route"
                      value={option.id}
                      checked={isSelected}
                      onChange={() => setSelectedId(option.id)}
                      className="sr-only"
                    />
                    <span
                      className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border ${
                        isSelected
                          ? "border-[#1E6E73] bg-white"
                          : "border-[#767676] bg-white"
                      }`}
                    >
                      {isSelected && (
                        <span className="h-[10px] w-[10px] rounded-full bg-[#1E6E73]" />
                      )}
                    </span>

                    <Image
                      src={option.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />

                    <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                      {option.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Right Dark Status Card (#1774:15283) */}
          <div className="overflow-hidden rounded-[22px] bg-[#012226] lg:min-h-[471.68px]">
            <div
              className="relative h-[200px] w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/responsible-disclosure/rd-route-vuln.webp"
                alt="Vulnerability reporting channel preview"
                fill
                sizes="(max-width: 1024px) 100vw, 658px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start p-7">
              <div className="pt-2">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#17585C]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Your route
                  </span>
                </span>
              </div>

              <h3 className="pb-[10px] pt-2 font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[26.88px] tracking-[-0.025em] text-white">
                {activeRoute.routeTitle}
              </h3>

              <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[26.4px] text-[#C4D9D7]">
                {activeRoute.routeDescription}
              </p>

              <div className="pt-[18px]">
                <Link
                  href={activeRoute.ctaHref}
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
                >
                  <span>{activeRoute.ctaLabel}</span>
                  <Image
                    src="/responsible-disclosure/rd-arrow-right-17-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Vulnerability Examples (#1774:15305) */}
        <div className="grid grid-cols-1 gap-3 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {examples.map((example) => (
            <div
              key={example}
              className="rounded-[14px] border-[0.8px] border-[#D5E8E6] bg-white p-[14px]"
            >
              <p className="pb-[2px] font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-[#0B1F22]">
                Examples
              </p>
              <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                {example}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
