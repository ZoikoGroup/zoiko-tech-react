"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const HERO_TILES = [
  {
    label: "Solutions",
    href: "/solutions",
    image: "/resources/res-tile-solutions.webp",
    icon: "/resources/res-tile-solutions-icon.svg",
  },
  {
    label: "Technology",
    href: "/technology",
    image: "/resources/res-tile-tech.webp",
    icon: "/resources/res-tile-tech-icon.svg",
  },
  {
    label: "Support",
    href: "/help-support",
    image: "/resources/res-tile-support.webp",
    icon: "/resources/res-tile-support-icon.svg",
  },
] as const;

const FLOATING_CARDS = [
  {
    badge: "GUIDE",
    badgeIcon: "/resources/res-type-guides-mint.svg",
    title: "Getting started guides",
    image: "/resources/res-cat-guides.webp",
    className:
      "left-[0%] top-[12%] w-[41%] -rotate-[5deg] z-10",
  },
  {
    badge: "REPORT",
    badgeIcon: "/resources/res-type-reports-mint.svg",
    title: "Research & analysis",
    image: "/resources/res-cat-reports.webp",
    className:
      "left-[28.5%] top-[1%] w-[37%] rotate-[2deg] z-20",
  },
  {
    badge: "VIDEO",
    badgeIcon: "/resources/res-type-videos-mint.svg",
    title: "Watch-and-learn sessions",
    image: "/resources/res-cat-videos.webp",
    className:
      "left-[57%] top-[7.5%] w-[41%] rotate-[5deg] z-10",
  },
  {
    badge: "ARTICLE",
    badgeIcon: "/resources/res-type-articles-mint.svg",
    title: "Insights & explainers",
    image: "/resources/res-cat-articles.webp",
    className:
      "left-[14%] top-[47%] w-[39%] -rotate-[4deg] z-20",
  },
  {
    badge: "WEBINAR",
    badgeIcon: "/resources/res-badge-webinar.svg",
    title: "Live sessions",
    image: "/resources/res-hero-webinar.webp",
    className:
      "left-[52%] top-[44.5%] w-[39.5%] rotate-[4deg] z-20",
  },
] as const;

const CONTENT_TYPES = [
  {
    label: "Guides",
    subtitle: "Practical how-tos",
    icon: "/resources/res-type-guides-mint.svg",
  },
  {
    label: "Reports",
    subtitle: "Research and analysis",
    icon: "/resources/res-type-reports-mint.svg",
  },
  {
    label: "Videos",
    subtitle: "Watch and learn",
    icon: "/resources/res-type-videos-mint.svg",
  },
  {
    label: "Articles",
    subtitle: "Insights and explainers",
    icon: "/resources/res-type-articles-mint.svg",
  },
] as const;

export function ResourcesHeroSection() {
  const [query, setQuery] = useState("");
  const [searchedQuery, setSearchedQuery] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchedQuery(trimmed || null);
    const libraryEl = document.getElementById("resources-library");
    if (libraryEl) {
      libraryEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#011A1C]">
      {/* Dark Backdrop, Image Texture & Blurred Orbs (#1828:8376..8384) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(1, 26, 28, 0.97) 0%, rgba(1, 26, 28, 0.86) 45%, rgba(1, 26, 28, 0.5) 100%)",
          }}
        />
        <Image
          src="/resources/res-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.30]"
        />
        <img
          src="/resources/res-hero-pattern.svg"
          alt=""
          className="h-full w-full object-cover opacity-80"
        />
        <div
          className="absolute left-[66%] top-[3%] h-[440px] w-[440px] rounded-full bg-[#1E6E73]/50 blur-[63px]"
        />
        <div
          className="absolute left-[50%] top-[72%] h-[300px] w-[300px] rounded-full bg-[#B07F16]/35 blur-[60px]"
        />
        <div
          className="absolute -left-[4%] top-[32%] h-[260px] w-[260px] rounded-full bg-[#0D5F61]/50 blur-[60px]"
        />
      </div>

      {/* Main Content Container (#1828:8446) */}
      <div className="relative z-10 mx-auto w-full max-w-[1350px] px-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-10 pb-[60px] pt-[30px] lg:flex-row lg:items-center">
          {/* Left Copy & Search Column (#1828:8457) */}
          <div className="flex w-full max-w-[580px] flex-col items-start">
            <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#F2C978]/40 bg-[#F2C978]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#F2DDAE]">
              Learn &amp; explore
            </span>

            <h1 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[44px] font-bold leading-[1.02] tracking-[-0.045em] text-white sm:text-[60px] lg:text-[70px] lg:leading-[71.4px]">
              Resources <span className="text-[#C4D9D7]">to learn,</span>
              <br />
              <span className="text-[#C4D9D7]">build </span>
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(242, 201, 120, 1) 0%, rgba(127, 240, 221, 1) 100%)",
                }}
              >
                &amp; grow
              </span>
            </h1>

            <p className="mt-[18px] max-w-[520px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[19px] sm:leading-[31.35px]">
              Explore guides, insights, and practical resources across Zoiko
              Tech solutions and technologies.
            </p>

            {/* Search Resources Form (#1828:8469) */}
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[560px] pt-[26px]"
            >
              <label
                htmlFor="resources-search"
                className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-white"
              >
                Search resources
              </label>

              <div className="mt-[8px] flex h-[58px] items-center gap-[8px] rounded-full border-[0.8px] border-[#7FF0DD]/35 bg-white/10 p-[6px] pl-[18px] shadow-[0_20px_40px_0_rgba(0,0,0,0.3)] backdrop-blur-[12px]">
                <Image
                  src="/resources/res-search-20.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="shrink-0"
                  aria-hidden="true"
                />
                <input
                  id="resources-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search topics, guides, and resources"
                  className="h-full min-w-0 flex-1 bg-transparent font-[family-name:var(--font-poppins)] text-[15.5px] font-normal text-white placeholder:text-[#A9C4C2] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-full shrink-0 items-center justify-center rounded-full bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
                >
                  Search
                </button>
              </div>

              <p className="pt-[8px] pl-[18px] font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#8FB0AD]">
                {searchedQuery
                  ? `Showing 0 of 0 resources for "${searchedQuery}" — library is in preparation.`
                  : "Search resources by topic or keyword."}
              </p>
            </form>

            {/* 3 Quick Category Tiles (#1828:8488) */}
            <div className="grid w-full max-w-[560px] grid-cols-1 gap-[10px] pt-[22px] sm:grid-cols-3">
              {HERO_TILES.map((tile) => (
                <Link
                  key={tile.label}
                  href={tile.href}
                  className="group relative flex h-[74px] items-end overflow-hidden rounded-[14px] border-[0.8px] border-[#7FF0DD]/25"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={tile.image}
                    alt={tile.label}
                    fill
                    priority
                    sizes="180px"
                    className="object-cover opacity-50 transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(1, 26, 28, 0) 0%, rgba(1, 26, 28, 0.9) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex items-center gap-[8px] px-[12px] py-[10px]">
                    <Image
                      src={tile.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[13.5px] font-bold leading-[22.27px] text-white">
                      {tile.label}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Collage of Floating Preview Cards (#1828:8525) */}
          <div className="relative hidden h-[520px] w-full max-w-[587px] shrink-0 lg:block">
            {FLOATING_CARDS.map((card) => (
              <div
                key={card.badge}
                className={`absolute rounded-[18px] bg-white p-[10px] pb-[14px] shadow-[0_30px_60px_0_rgba(0,0,0,0.45)] ${card.className}`}
              >
                <div
                  className="relative h-[130px] w-full overflow-hidden rounded-[12px]"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="250px"
                    className="object-cover"
                  />
                  <span className="absolute left-[10px] top-[12px] inline-flex items-center gap-[6px] rounded-[8px] bg-[#011A1C]/85 px-[8px] py-[5px]">
                    <Image
                      src={card.badgeIcon}
                      alt=""
                      width={14}
                      height={14}
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[10px] font-bold tracking-[0.14em] text-[#7FF0DD]">
                      {card.badge}
                    </span>
                  </span>
                </div>

                <p className="px-[4px] pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[14.5px] font-bold leading-snug text-[#0B1F22]">
                  {card.title}
                </p>

                {/* Skeleton Lines */}
                <div className="mt-[8px] h-[10px] w-full rounded-[4px] bg-[#DDEFEC]" />
                <div className="mt-[6px] h-[10px] w-[55%] rounded-[4px] bg-[#DDEFEC]" />

                <div className="mt-[10px] inline-flex rounded-[6px] bg-[#FFF3DA] px-[8px] py-[4px]">
                  <span className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                    Coming soon
                  </span>
                </div>
              </div>
            ))}

            {/* Center Rotating Emblem (#1828:8621) */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
              <Image
                src="/resources/res-hero-center-badge.svg"
                alt=""
                width={153}
                height={153}
                aria-hidden="true"
              />
            </div>

            <p className="absolute bottom-0 right-[14px] font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6E9693]">
              Illustrative · library in preparation
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Frosted Content-Types Bar (#1828:8627) */}
      <div className="relative z-10 w-full border-t-[0.8px] border-[#7FF0DD]/15 bg-[#011A1C]/70">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap items-center justify-between gap-6 px-6 py-[18px] sm:px-8">
          <div className="flex flex-wrap items-center gap-6 sm:gap-[32px]">
            {CONTENT_TYPES.map((item) => (
              <div key={item.label} className="flex items-center gap-[10px]">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  className="shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-white">
                    {item.label}
                  </p>
                  <p className="font-[family-name:var(--font-poppins)] text-[12px] leading-[19.8px] text-[#8FB0AD]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#8FB0AD]">
            Content types shown as they’re published
          </p>
        </div>
      </div>
    </section>
  );
}
