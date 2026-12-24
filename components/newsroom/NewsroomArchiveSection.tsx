"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const FILTER_CATEGORIES = [
  "All",
  "Company updates",
  "Press releases",
  "Statements",
  "Events",
] as const;

const SPECIMEN_CARDS = [
  {
    label: "Specimen · Press release",
    image: "/newsroom/specimen-press-release.webp",
    hasRightBorder: true,
  },
  {
    label: "Specimen · Company update",
    image: "/newsroom/specimen-company-update.webp",
    hasRightBorder: true,
  },
  {
    label: "Specimen · Statement",
    image: "/newsroom/specimen-statement.webp",
    hasRightBorder: false,
  },
];

export default function NewsroomArchiveSection() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  return (
    <section id="archive" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Archive
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Search the newsroom
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Categories and years appear only once articles exist in them.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[32px] lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside
            aria-label="Search and filters"
            className="border-t-[2.4px] border-[#012226] pt-[16px]"
          >
            <label
              htmlFor="newsroom-search"
              className="block font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-[#0B1F22]"
            >
              Search news
            </label>

            <div className="mt-[8px] flex items-center gap-[8px] border-b-[1.6px] border-[#012226] py-[4px]">
              <Image
                src="/newsroom/icon-search.svg"
                alt=""
                width={20}
                height={20}
                className="h-[20px] w-[20px] shrink-0"
              />
              <input
                id="newsroom-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Headline or keyword"
                className="h-[44px] w-full bg-transparent font-[family-name:var(--font-poppins)] text-[16px] font-normal text-[#0B1F22] placeholder:text-[#757575] outline-none"
              />
            </div>

            <fieldset className="mt-[22px]">
              <legend className="pb-[10px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#51666A]">
                Category
              </legend>
              <div className="flex flex-wrap gap-[6px]">
                {FILTER_CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`inline-flex h-[38px] cursor-pointer items-center justify-center rounded-full border-[0.8px] px-[12px] font-[family-name:var(--font-poppins)] text-[13px] font-medium transition-colors ${
                        isActive
                          ? "border-[#012226] bg-[#012226] text-white"
                          : "border-[#C9D2CF] bg-white text-[#51666A] hover:border-[#012226]/50"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-[22px]">
              <legend className="pb-[10px] font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#51666A]">
                Year
              </legend>
              <div className="inline-flex h-[39.05px] items-center rounded-[6px] border-[0.8px] border-dashed border-[#C9D2CF] px-[12px] py-[8px] font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                No archive years yet
              </div>
            </fieldset>
          </aside>

          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b-[0.8px] border-[#D5E8E6] pb-[12px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
              <span>Showing 0 of 0 articles</span>
              <span>Newest first</span>
            </div>

            <div className="mt-[18px] grid grid-cols-1 items-center gap-[24px] rounded-[8px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-[28px] sm:grid-cols-[44px_minmax(0,1fr)]">
              <Image
                src="/newsroom/icon-empty-news.svg"
                alt=""
                width={44}
                height={44}
                className="h-[44px] w-[44px] shrink-0"
              />
              <div>
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[26.88px] tracking-[-0.025em] text-[#0B1F22] sm:text-[24px]">
                  No articles are published yet
                </h3>
                <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[26.4px] text-[#51666A] lg:whitespace-nowrap lg:text-[14px] xl:text-[15px]">
                  Official announcements will appear here in reverse
                  chronological order. Meanwhile, learn more{" "}
                  <Link
                    href="/company"
                    className="font-semibold text-[#1E6E73] hover:underline"
                  >
                    about the company
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div
              aria-label="Specimen layout — not real articles"
              className="mt-[26px] grid grid-cols-1 border-t-[0.8px] border-[#1F2925] sm:grid-cols-3"
            >
              {SPECIMEN_CARDS.map((card) => (
                <article
                  key={card.label}
                  className={`flex flex-col bg-white p-[20px] opacity-90 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] ${
                    card.hasRightBorder
                      ? "border-b-[0.8px] border-[#D5E8E6] sm:border-b-0 sm:border-r-[0.8px]"
                      : ""
                  }`}
                >
                  <div
                    className="relative mb-[12px] h-[150px] w-full overflow-hidden rounded-[4px]"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, 310px"
                      className="object-cover"
                    />
                  </div>

                  <p className="font-[family-name:var(--font-poppins)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A5E00]">
                    {card.label}
                  </p>

                  <h4 className="mt-[6px] font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[23.75px] tracking-[-0.025em] text-[#9AACAE]">
                    Headline appears here
                  </h4>

                  <div className="mt-[6px] h-[7px] w-full rounded-[4px] bg-[#E6ECEA]" />
                  <div className="mt-[6px] h-[7px] w-[70%] rounded-[4px] bg-[#E6ECEA]" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
