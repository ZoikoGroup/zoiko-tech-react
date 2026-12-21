"use client";

import Image from "next/image";
import { FormEvent } from "react";

export const PRODUCT_OPTIONS = [
  "All products",
  "Zoiko AI",
  "ZoikoNex",
  "ZoikoAssure",
  "ZoikoPay",
  "Zoiko Remit",
  "Zoiko Payroll",
  "Zoiko Billing",
  "ZoikoTime",
  "Zoiko Sema",
  "ZoikoVertex",
  "Zoiko Arc",
  "Zoiko Local",
] as const;

const jumpLinks = [
  { label: "Quickstart", href: "#quickstart" },
  { label: "Authentication", href: "#quickstart" },
  { label: "Versions", href: "#versions" },
  { label: "Errors", href: "#errors" },
  { label: "SDKs", href: "#sdks" },
] as const;

const heroCards = [
  {
    title: "API reference",
    description: "Endpoints, schemas and responses",
    href: "#api-reference",
    icon: "/api-sdk-docs/icon-card-api.svg",
  },
  {
    title: "SDK guides",
    description: "Install, initialize and use",
    href: "#sdks",
    icon: "/api-sdk-docs/icon-card-sdk.svg",
  },
  {
    title: "Versions & changes",
    description: "Lifecycle and migration",
    href: "#versions",
    icon: "/api-sdk-docs/icon-card-versions.svg",
  },
] as const;

const onThisPageLinks = [
  {
    label: "Catalog",
    href: "#catalog",
    icon: "/api-sdk-docs/icon-sub-catalog.svg",
  },
  {
    label: "Quickstart",
    href: "#quickstart",
    icon: "/api-sdk-docs/icon-sub-quickstart.svg",
  },
  {
    label: "API reference",
    href: "#api-reference",
    icon: "/api-sdk-docs/icon-sub-api.svg",
  },
  { label: "SDKs", href: "#sdks", icon: "/api-sdk-docs/icon-sub-sdks.svg" },
  {
    label: "Versions",
    href: "#versions",
    icon: "/api-sdk-docs/icon-sub-versions.svg",
  },
  {
    label: "Errors",
    href: "#errors",
    icon: "/api-sdk-docs/icon-sub-errors.svg",
  },
  {
    label: "Security",
    href: "#security",
    icon: "/api-sdk-docs/icon-sub-security.svg",
  },
  { label: "Help", href: "#help", icon: "/api-sdk-docs/icon-sub-help.svg" },
] as const;

type HeroSectionProps = {
  selectedProduct: string;
  searchQuery: string;
  onProductChange: (product: string) => void;
  onQueryChange: (query: string) => void;
  onSearchSubmit: () => void;
};

export function HeroSection({
  selectedProduct,
  searchQuery,
  onProductChange,
  onQueryChange,
  onSearchSubmit,
}: HeroSectionProps) {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSearchSubmit();
  }

  return (
    <section className="relative flex w-full flex-col justify-between overflow-hidden bg-[#00181A] lg:h-[837px]">
      {/* Background Image + Gradient Scrim + Radial Glow (#1724:8095-8098) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0, 24, 26, 0.82) 0%, rgba(0, 24, 26, 0.92) 55%, rgba(0, 24, 26, 1) 100%)",
          }}
        />
        <div
          className="absolute inset-0 bg-[#1E6E73]/[0.59]"
          style={{ opacity: 0.32 }}
        >
          <Image
            src="/api-sdk-docs/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          className="absolute left-1/2 top-[113.71px] h-[520px] w-[900px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(47, 224, 200, 0.22) 0%, rgba(47, 224, 200, 0) 100%)",
          }}
        />
      </div>

      {/* Main Centered Hero Container (#1724:8099) */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="mx-auto flex max-w-[820px] flex-col items-center pb-[12px] pt-[36px] text-center">
          <span className="inline-flex h-[30.4px] items-center justify-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[15.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
            FOR DEVELOPERS
          </span>

          <h1 className="mt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[44px] font-bold leading-[1.12] tracking-[-0.045em] text-white sm:text-[60px] lg:text-[72px] lg:leading-[80.64px]">
            <span className="mr-[2px]">API &amp; SDK</span>
            <span className="bg-gradient-to-r from-[#2FE0C8] to-[#7FF0DD] bg-clip-text text-transparent">
              Docs
            </span>
          </h1>

          <p className="mt-4 max-w-[640px] font-[family-name:var(--font-poppins)] text-[16px] leading-[1.65] text-[#C4D9D7] sm:text-[19px] sm:leading-[31.35px]">
            Explore verified Zoiko Tech API references, SDK guidance, supported
            versions, and integration resources.
          </p>

          {/* Search Block (#1724:8125) */}
          <form
            onSubmit={handleSubmit}
            className="mt-[30px] w-full max-w-[720px] text-left"
          >
            <label
              htmlFor="api-docs-search"
              className="block pb-2 font-[family-name:var(--font-poppins)] text-[13.5px] font-semibold leading-[22.27px] text-white"
            >
              Search API and SDK references
            </label>

            <div className="flex h-[58px] items-stretch gap-2 rounded-[14px] bg-white p-[6px] shadow-[0_20px_50px_0_rgba(0,0,0,0.35)]">
              <div className="relative hidden shrink-0 sm:block sm:w-[144px]">
                <select
                  aria-label="Scope by product"
                  value={selectedProduct}
                  onChange={(e) => onProductChange(e.target.value)}
                  className="h-full w-full cursor-pointer appearance-none rounded-[10px] bg-[#EEFAF8] pl-4 pr-7 font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#0B1F22] outline-none"
                >
                  {PRODUCT_OPTIONS.map((prod) => (
                    <option key={prod} value={prod}>
                      {prod}
                    </option>
                  ))}
                </select>
                <img
                  src="/api-sdk-docs/icon-select-chevron.svg"
                  alt=""
                  width={10}
                  height={6}
                  className="pointer-events-none absolute right-[12px] top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                />
              </div>

              <input
                id="api-docs-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Endpoint, SDK or concept"
                className="min-w-0 flex-1 bg-white px-[10px] font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] placeholder:text-[#757575] outline-none"
              />

              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[10px] bg-[#1E6E73] px-[18px] font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <img
                  src="/api-sdk-docs/icon-search-white.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                />
                <span>Search</span>
              </button>
            </div>

            <p className="pt-2 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#8FB0AD]">
              Never paste API keys, tokens or other secrets into search.
            </p>
          </form>

          {/* Popular Topics Jump Links (#1724:8150) */}
          <nav
            aria-label="Popular topics"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            <span className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#8FB0AD]">
              Jump to:
            </span>
            {jumpLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full border-[0.8px] border-[#2FE0C8]/25 bg-[#2FE0C8]/10 px-3 py-[7px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#E6F2F1] transition-colors hover:bg-[#2FE0C8]/20"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Diagram + Floating Badges (#1724:8168) */}
        <div className="relative mx-auto max-w-[1100px] lg:h-[146px]">
          {/* Left Floating Circular Badge (#1724:8211) */}
          <figure
            className="hidden xl:block absolute -left-[70px] -top-[190px] h-[120px] w-[120px] overflow-hidden rounded-full border-[2.4px] border-[#7FF0DD]/70 shadow-[0_20px_40px_0_rgba(0,0,0,0.5)]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/api-sdk-docs/hero-badge-build.webp"
              alt="Developer at a workstation"
              fill
              sizes="120px"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.9) 100%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-[10px] text-center font-[family-name:var(--font-poppins)] text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white">
              BUILD
            </figcaption>
          </figure>

          {/* Right Floating Circular Badge (#1724:8216) */}
          <figure
            className="hidden xl:block absolute -right-[70px] -top-[210px] h-[100px] w-[100px] overflow-hidden rounded-full border-[2.4px] border-[#7FF0DD]/70 shadow-[0_20px_40px_0_rgba(0,0,0,0.5)]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/api-sdk-docs/hero-badge-reference.webp"
              alt="Code on a monitor"
              fill
              sizes="100px"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.9) 100%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-[9px] text-center font-[family-name:var(--font-poppins)] text-[9px] font-semibold uppercase tracking-[0.12em] text-white">
              REFERENCE
            </figcaption>
          </figure>

          <div className="mx-auto w-full overflow-x-auto lg:-mt-[10px] lg:overflow-visible">
            <img
              src="/api-sdk-docs/hero-flow-diagram.svg"
              alt="Illustrative request path: Your app, SDK, Zoiko API, Response"
              width={1100}
              height={210}
              className="mx-auto h-auto w-full min-w-[680px] max-w-[1100px]"
            />
          </div>
        </div>

        {/* Three Glassmorphic Route Cards (#1724:8220) */}
        <div className="grid grid-cols-1 gap-4 pb-[24px] pt-[26px] md:grid-cols-3">
          {heroCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group flex min-h-[84px] items-center gap-[14px] rounded-[18px] border-[0.8px] border-[#2FE0C8]/25 bg-white/[0.05] px-5 py-[18px] backdrop-blur-[6px] transition-colors hover:bg-white/[0.09]"
            >
              <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[12px] bg-[#2FE0C8]">
                <img
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold text-white">
                  {card.title}
                </span>
                <span className="font-[family-name:var(--font-poppins)] text-[13px] leading-[22px] text-[#A9C4C2]">
                  {card.description}
                </span>
              </div>
              <img
                src="/api-sdk-docs/icon-arrow-mint.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Sticky/Pinned On-This-Page Bar (#1724:8265) */}
      <div className="relative z-10 w-full border-t-[0.8px] border-[#2FE0C8]/15 bg-[#001415]/70">
        <nav
          aria-label="On this page"
          className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-[6px] px-6 py-[14px] sm:px-8"
        >
          {onThisPageLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="inline-flex h-[39px] items-center gap-2 rounded-full border-[0.8px] border-[#2FE0C8]/25 px-[14px] py-2 font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#C4D9D7] transition-colors hover:border-[#2FE0C8]/50 hover:text-white"
            >
              <img
                src={link.icon}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
              <span>{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
