"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FUNCTIONS = [
  "All functions",
  "Engineering",
  "AI & Research",
  "Product & Design",
  "Security & Governance",
  "Operations",
];

const LOCATIONS = [
  "All locations",
  "Sacramento, CA",
  "London, UK",
  "Remote (Eligible regions)",
];

const ARRANGEMENTS = ["All arrangements", "On-site", "Hybrid", "Remote"];

const TYPES = ["All types", "Full-time", "Contract"];

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const [fnFilter, setFnFilter] = useState("All functions");
  const [locFilter, setLocFilter] = useState("All locations");
  const [arrFilter, setArrFilter] = useState("All arrangements");
  const [typeFilter, setTypeFilter] = useState("All types");
  const [previewInfoOpen, setPreviewInfoOpen] = useState(false);

  const handleReset = () => {
    setQuery("");
    setFnFilter("All functions");
    setLocFilter("All locations");
    setArrFilter("All arrangements");
    setTypeFilter("All types");
  };

  return (
    <section className="relative w-full overflow-hidden bg-white pb-[64px]">
      {/* Full-bleed top-centered radial mint glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 550px 350px at 50% 4%, rgba(47, 224, 200, 0.22) 0%, rgba(47, 224, 200, 0) 100%)",
        }}
      />

      {/* Topographic background contour pattern */}
      <Image
        src="/careers/hero-pattern-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />

      {/* Outer positioning container for decorative avatar rings */}
      <div className="relative z-10 mx-auto max-w-[1440px]">
        {/* Top-left floating photo badge */}
        <div
          className="pointer-events-none hidden xl:block absolute left-[43.19px] top-[120px] h-[120px] w-[120px] overflow-hidden rounded-full border-4 border-white shadow-[0px_20px_40px_0px_rgba(1,34,38,0.18),0px_0px_0px_2px_rgba(47,224,200,1)]"
          style={{
            background:
              "linear-gradient(150deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
          }}
        >
          <Image
            src="/careers/avatar-1.webp"
            alt="Engineer collaborating at workstation"
            fill
            sizes="120px"
            className="object-cover"
          />
        </div>

        {/* Mid-left floating photo badge */}
        <div
          className="pointer-events-none hidden xl:block absolute left-[172.8px] top-[300px] h-[86px] w-[86px] overflow-hidden rounded-full border-4 border-white shadow-[0px_20px_40px_0px_rgba(1,34,38,0.18),0px_0px_0px_2px_rgba(47,224,200,1)]"
          style={{
            background:
              "linear-gradient(150deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
          }}
        >
          <Image
            src="/careers/avatar-2.webp"
            alt="Team discussion over laptops"
            fill
            sizes="86px"
            className="object-cover"
          />
        </div>

        {/* Top-right floating photo badge */}
        <div
          className="pointer-events-none hidden xl:block absolute right-[43.19px] top-[100px] h-[130px] w-[130px] overflow-hidden rounded-full border-4 border-white shadow-[0px_20px_40px_0px_rgba(1,34,38,0.18),0px_0px_0px_2px_rgba(47,224,200,1)]"
          style={{
            background:
              "linear-gradient(150deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
          }}
        >
          <Image
            src="/careers/avatar-3.webp"
            alt="Collaborative engineering session"
            fill
            sizes="130px"
            className="object-cover"
          />
        </div>

        {/* Mid-right floating photo badge */}
        <div
          className="pointer-events-none hidden xl:block absolute right-[187.19px] top-[290px] h-[84px] w-[84px] overflow-hidden rounded-full border-4 border-white shadow-[0px_20px_40px_0px_rgba(1,34,38,0.18),0px_0px_0px_2px_rgba(47,224,200,1)]"
          style={{
            background:
              "linear-gradient(150deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
          }}
        >
          <Image
            src="/careers/avatar-4.webp"
            alt="Software code on display"
            fill
            sizes="84px"
            className="object-cover"
          />
        </div>

        {/* Main centered hero content */}
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-[18px] px-6 pt-[26px] sm:px-[32px]">
          <div className="flex max-w-[880px] flex-col items-center gap-[17.18px] pt-[26px] text-center">
            <div className="flex w-full flex-col items-center gap-[21.18px] pt-[11px]">
              <div className="inline-flex items-center justify-center rounded-full border border-[#A8DDD6] bg-[#DDF4F2] px-[14px] pt-[6px] pb-[7px]">
                <span className="font-poppins text-[11.5px] font-semibold uppercase leading-none tracking-[0.16em] text-[#17585C]">
                  Careers at Zoiko Tech
                </span>
              </div>

              <h1 className="font-plus-jakarta text-[40px] font-bold leading-[1.02] tracking-[-0.04em] text-[#012226] sm:text-[54px] lg:text-[68px]">
                <span className="lg:whitespace-nowrap">
                  Build technology that works
                </span>
                <br />
                in the{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(30, 110, 115, 1) 0%, rgba(47, 168, 151, 1) 100%)",
                  }}
                >
                  real world.
                </span>
              </h1>
            </div>

            <p className="max-w-[640px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A] sm:text-[18px]">
              <span className="lg:whitespace-nowrap">
                Zoiko Tech builds AI, digital infrastructure, enterprise
                software,
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                communications, financial systems and industry platforms — on
              </span>
              <br className="hidden lg:block" /> shared foundations, governed with
              care.
            </p>
          </div>

          {/* Interactive Search & Filter Card */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="w-full max-w-[880px] rounded-[28px] border border-[#D5E8E6] bg-white px-[12px] pt-[28px] pb-[12px] shadow-[0px_30px_70px_0px_rgba(1,34,38,0.14)]"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-[10px]">
              <div className="flex flex-1 items-center gap-[10px] pl-[14px]">
                <img
                  src="/careers/icon-search.svg"
                  alt=""
                  width={22}
                  height={22}
                  className="shrink-0"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to build? e.g. engineer, design, security"
                  aria-label="Search open roles"
                  className="h-[48px] sm:h-[60px] w-full bg-transparent font-poppins text-[16px] font-medium text-[#0B1F22] placeholder:text-[#8A9A9C] focus:outline-none sm:text-[18px]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center rounded-[18px] bg-[#1E6E73] px-[26px] py-[16.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                Search roles
              </button>
            </div>

            <div className="mt-[10px] grid grid-cols-1 gap-[8px] border-t border-[#D5E8E6] px-[4px] pt-[10px] pb-[4px] sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-end">
              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="careers-function"
                  className="font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.06em] text-[#51666A]"
                >
                  Function
                </label>
                <select
                  id="careers-function"
                  value={fnFilter}
                  onChange={(e) => setFnFilter(e.target.value)}
                  className="h-[44px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-[#EEFAF8] px-[14px] font-poppins text-[14px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                >
                  {FUNCTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="careers-location"
                  className="font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.06em] text-[#51666A]"
                >
                  Location
                </label>
                <select
                  id="careers-location"
                  value={locFilter}
                  onChange={(e) => setLocFilter(e.target.value)}
                  className="h-[44px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-[#EEFAF8] px-[14px] font-poppins text-[14px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                >
                  {LOCATIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="careers-arrangement"
                  className="font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.06em] text-[#51666A]"
                >
                  Arrangement
                </label>
                <select
                  id="careers-arrangement"
                  value={arrFilter}
                  onChange={(e) => setArrFilter(e.target.value)}
                  className="h-[44px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-[#EEFAF8] px-[14px] font-poppins text-[14px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                >
                  {ARRANGEMENTS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="careers-type"
                  className="font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.06em] text-[#51666A]"
                >
                  Type
                </label>
                <select
                  id="careers-type"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="h-[44px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-[#EEFAF8] px-[14px] font-poppins text-[14px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                >
                  {TYPES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="h-[44px] px-[8px] font-poppins text-[14px] font-semibold text-[#1E6E73] underline underline-offset-4 hover:opacity-80"
              >
                Reset
              </button>
            </div>
          </form>

          {/* Status row */}
          <div className="flex w-full max-w-[880px] flex-wrap items-center justify-between gap-[12px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[10px] w-[10px] rounded-full bg-[#B9C8D6] shadow-[0px_0px_0px_4px_rgba(185,200,214,0.25)]" />
              <p className="font-poppins text-[14.5px] leading-[23.93px] text-[#0B1F22]">
                <span className="font-bold">No open roles</span>{" "}
                <span className="font-normal text-[#51666A]">right now</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPreviewInfoOpen((prev) => !prev)}
              aria-expanded={previewInfoOpen}
              className="inline-flex items-center gap-[6px] rounded-full border border-dashed border-[#9FC4BF] px-[13px] py-[8px] font-poppins text-[14px] font-semibold text-[#51666A] transition-colors hover:border-[#1E6E73] hover:text-[#1E6E73]"
            >
              <img
                src="/careers/icon-preview-states.svg"
                alt=""
                width={15}
                height={15}
                className="shrink-0"
              />
              <span>Preview states</span>
            </button>
          </div>

          {previewInfoOpen && (
            <div className="w-full max-w-[880px] rounded-[14px] border border-[#D5E8E6] bg-[#EEFAF8] px-[18px] py-[12px] font-poppins text-[13.5px] text-[#51666A]">
              Only approved, open roles appear here. When no approved roles match
              or no roles are active, the page displays the published empty state
              below.
            </div>
          )}

          {/* Dark empty-state card */}
          <div className="flex w-full max-w-[880px] flex-col items-start gap-[20px] rounded-[20px] bg-[#012226] px-[26px] pt-[27px] pb-[24px] sm:flex-row sm:items-center">
            <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] bg-[#2FE0C8]/[0.14]">
              <img
                src="/careers/icon-empty-roles.svg"
                alt=""
                width={26}
                height={26}
                className="shrink-0"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[3px]">
              <h2 className="font-plus-jakarta text-[20px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                There are no open roles right now.
              </h2>
              <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#A9C4C2]">
                We only list approved, open positions and don’t collect
                speculative applications.
              </p>

              <div className="flex flex-wrap items-center gap-[14px] pt-[9px]">
                <Link
                  href="/about-zoiko-tech"
                  className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5ce8d4]"
                >
                  <span>Explore Zoiko Tech</span>
                  <img
                    src="/careers/icon-arrow-right-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                  />
                </Link>

                <Link
                  href="/technology-strategy"
                  className="inline-flex items-center gap-[8px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#2FE0C8] transition-opacity hover:opacity-80"
                >
                  <span>Our technology</span>
                  <img
                    src="/careers/icon-arrow-right-mint.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
