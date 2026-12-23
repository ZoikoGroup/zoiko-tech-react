"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const FILTER_GROUPS = ["Industry", "Solution", "Technology", "Region"] as const;

const SPECIMEN_CARDS = [
  {
    image: "/case-studies/specimen-card-1.webp",
    alt: "Specimen customer story preview 1",
  },
  {
    image: "/case-studies/specimen-card-2.webp",
    alt: "Specimen customer story preview 2",
  },
  {
    image: "/case-studies/specimen-card-3.webp",
    alt: "Specimen customer story preview 3",
  },
] as const;

const EXPLORE_PILLS = [
  { label: "Solutions", href: "/industry-specific-solutions" },
  { label: "Technology", href: "/technology-strategy" },
  { label: "Resources", href: "/guides-reports" },
] as const;

export function DirectorySection() {
  const [keyword, setKeyword] = useState("");
  const [sortBy, setSortBy] = useState("Relevance");

  return (
    <section
      id="directory"
      className="py-[50px] scroll-mt-28"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-11">
          <div>
            <p className="font-poppins text-[14px] sm:text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A] mb-2">
              Directory
            </p>
            <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              Find a relevant story
            </h2>
          </div>
          <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
            Filters appear only for categories that have published stories.
          </p>
        </div>

        {/* 2-Column Layout: 280px Sidebar + Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-7 items-start">
          {/* Sidebar Filters */}
          <aside className="rounded-[22px] border border-[#D5E8E6] bg-white p-[22px]">
            <label
              htmlFor="case-studies-keyword"
              className="block font-poppins text-[14px] font-semibold text-[#0B1F22] mb-2"
            >
              Search case studies
            </label>

            <div className="flex items-center gap-2 rounded-[12px] border border-[#C9DEDB] bg-white px-3 h-[46px] focus-within:border-[#1E6E73]">
              <Image
                src="/case-studies/icon-search.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0 opacity-75"
              />
              <input
                id="case-studies-keyword"
                type="search"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Keyword"
                className="w-full bg-transparent text-[15px] text-[#0B1F22] placeholder:text-[#757575] focus:outline-none"
              />
            </div>

            {FILTER_GROUPS.map((group) => (
              <fieldset key={group} className="pt-[18px]">
                <legend className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#51666A] mb-2">
                  {group}
                </legend>
                <div className="rounded-[10px] bg-[#F4FAF9] px-3 py-2.5">
                  <p className="font-poppins text-[13px] leading-[21.45px] text-[#51666A]">
                    No published stories yet
                  </p>
                </div>
              </fieldset>
            ))}

            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setKeyword("");
                  setSortBy("Relevance");
                }}
                className="h-[44px] inline-flex items-center font-poppins text-[14px] font-semibold text-[#1E6E73] underline underline-offset-4 hover:text-[#17585C] transition-colors"
              >
                Clear all
              </button>
            </div>
          </aside>

          {/* Main Area */}
          <div>
            {/* Status + Sort Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="font-poppins text-[14px] text-[#51666A]">
                {keyword.trim()
                  ? `Showing 0 matches for “${keyword.trim()}” across 0 published case studies.`
                  : "Showing 0 of 0 published case studies."}
              </p>

              <label className="inline-flex items-center gap-2 text-[14px] text-[#51666A]">
                <span>Sort</span>
                <span className="relative inline-block">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort case studies"
                    className="h-[42px] appearance-none rounded-[10px] border border-[#C9DEDB] bg-white pl-3.5 pr-9 text-[14px] text-[#0B1F22] focus:outline-none focus:border-[#1E6E73]"
                  >
                    <option value="Relevance">Relevance</option>
                    <option value="Newest">Newest</option>
                    <option value="Review date">Review date</option>
                  </select>
                  <Image
                    src="/case-studies/icon-sort-chevron.svg"
                    alt=""
                    width={10}
                    height={6}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                  />
                </span>
              </label>
            </div>

            {/* Empty State Card */}
            <div className="mt-4 rounded-[24px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-6 sm:p-[30px] flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-[84px] h-[84px] rounded-[22px] bg-[#DDF4F2] flex items-center justify-center shrink-0">
                <Image
                  src="/case-studies/icon-empty-stories.svg"
                  alt=""
                  width={40}
                  height={40}
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-plus-jakarta text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                  No case studies are published yet
                </h3>
                <p className="mt-1.5 font-poppins text-[16px] leading-[1.65] text-[#51666A]">
                  Customer stories appear here only once customer and editorial
                  approvals are current. In the meantime, explore our solutions
                  and resources.
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2.5">
                  {EXPLORE_PILLS.map((pill) => (
                    <Link
                      key={pill.label}
                      href={pill.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#012226] hover:bg-[#0B353A] px-3.5 py-2 text-[13.5px] font-semibold text-white transition-colors"
                    >
                      <span>{pill.label}</span>
                      <Image
                        src="/case-studies/icon-pill-arrow.svg"
                        alt=""
                        width={16}
                        height={16}
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Specimen Layout Cards */}
            <div
              aria-label="Specimen layout — not real stories"
              className="mt-[22px] grid grid-cols-1 md:grid-cols-3 gap-[18px]"
            >
              {SPECIMEN_CARDS.map((card) => (
                <article
                  key={card.image}
                  className="overflow-hidden rounded-[22px] border border-[#D5E8E6] bg-white opacity-95 flex flex-col"
                >
                  <div className="relative h-[170px] w-full bg-[#012226]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 344px"
                    />
                    <span className="absolute top-3 right-3 rounded-[6px] bg-[#FFF3DA] px-2 py-1 font-poppins text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#8A5E00]">
                      SPECIMEN LAYOUT
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-[6px] bg-[#EEFAF8] px-2 py-1 text-[11.5px] text-[#17585C]">
                        Industry
                      </span>
                      <span className="rounded-[6px] bg-[#EEFAF8] px-2 py-1 text-[11.5px] text-[#17585C]">
                        Solution
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-plus-jakarta text-[18px] font-bold leading-[1.12] tracking-[-0.025em] text-[#9AACAE]">
                      Customer story title
                    </h4>

                    <dl className="mt-3 space-y-2">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                          Problem
                        </dt>
                        <dd className="mt-1 h-[8px] w-full rounded-[4px] bg-[#E6F0EF]" />
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                          Approach
                        </dt>
                        <dd className="mt-1 h-[8px] w-4/5 rounded-[4px] bg-[#E6F0EF]" />
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                          Evidenced outcome
                        </dt>
                        <dd className="mt-1 h-[8px] w-3/5 rounded-[4px] bg-[#E6F0EF]" />
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
