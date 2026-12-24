"use client";

import { useState } from "react";
import Image from "next/image";

type Category =
  | "All products"
  | "Infrastructure"
  | "Financial Stack"
  | "Operations"
  | "Communications"
  | "Commerce & Intelligence"
  | "Specialized";

interface PlatformItem {
  name: string;
  category: Exclude<Category, "All products">;
  image: string;
  icon: string;
}

const PLATFORMS: PlatformItem[] = [
  {
    name: "Zoiko AI",
    category: "Commerce & Intelligence",
    image: "/platform-ecosystem/cat-commerce.webp",
    icon: "/platform-ecosystem/icon-mini-commerce.svg",
  },
  {
    name: "ZoikoNex",
    category: "Infrastructure",
    image: "/platform-ecosystem/cat-infrastructure.webp",
    icon: "/platform-ecosystem/icon-mini-infra.svg",
  },
  {
    name: "ZoikoAssure",
    category: "Specialized",
    image: "/platform-ecosystem/cat-specialized.webp",
    icon: "/platform-ecosystem/icon-mini-specialized.svg",
  },
  {
    name: "ZoikoPay",
    category: "Financial Stack",
    image: "/platform-ecosystem/cat-finance.webp",
    icon: "/platform-ecosystem/icon-mini-finance.svg",
  },
  {
    name: "Zoiko Remit",
    category: "Financial Stack",
    image: "/platform-ecosystem/cat-finance.webp",
    icon: "/platform-ecosystem/icon-mini-finance.svg",
  },
  {
    name: "Zoiko Payroll",
    category: "Operations",
    image: "/platform-ecosystem/cat-operations.webp",
    icon: "/platform-ecosystem/icon-mini-ops.svg",
  },
  {
    name: "Zoiko Billing",
    category: "Financial Stack",
    image: "/platform-ecosystem/cat-finance.webp",
    icon: "/platform-ecosystem/icon-mini-finance.svg",
  },
  {
    name: "ZoikoTime",
    category: "Operations",
    image: "/platform-ecosystem/cat-operations.webp",
    icon: "/platform-ecosystem/icon-mini-ops.svg",
  },
  {
    name: "Zoiko Sema",
    category: "Communications",
    image: "/platform-ecosystem/cat-communications.webp",
    icon: "/platform-ecosystem/icon-mini-comms.svg",
  },
  {
    name: "ZoikoVertex",
    category: "Infrastructure",
    image: "/platform-ecosystem/cat-infrastructure.webp",
    icon: "/platform-ecosystem/icon-mini-infra.svg",
  },
  {
    name: "Zoiko Arc",
    category: "Operations",
    image: "/platform-ecosystem/cat-operations.webp",
    icon: "/platform-ecosystem/icon-mini-ops.svg",
  },
  {
    name: "Zoiko Local",
    category: "Commerce & Intelligence",
    image: "/platform-ecosystem/cat-commerce.webp",
    icon: "/platform-ecosystem/icon-mini-commerce.svg",
  },
];

const CATEGORY_TABS: { label: Category; count?: number }[] = [
  { label: "All products" },
  { label: "Infrastructure", count: 2 },
  { label: "Financial Stack", count: 3 },
  { label: "Operations", count: 3 },
  { label: "Communications", count: 1 },
  { label: "Commerce & Intelligence", count: 2 },
  { label: "Specialized", count: 1 },
];

const GOAL_OPTIONS = [
  "Any goal",
  "Infrastructure",
  "Financial Stack",
  "Operations",
  "Communications",
  "Commerce & Intelligence",
  "Specialized",
];

export default function EcosystemCatalogSection() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] =
    useState<Category>("All products");
  const [goal, setGoal] = useState("Any goal");

  const handleGoalChange = (value: string) => {
    setGoal(value);
    setActiveCategory(
      value === "Any goal" ? "All products" : (value as Category),
    );
  };

  const normalizedQuery = query.trim().toLowerCase();
  const visiblePlatforms = PLATFORMS.filter((item) => {
    const matchesCat =
      activeCategory === "All products" || item.category === activeCategory;
    const matchesQuery =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
    return matchesCat && matchesQuery;
  });

  return (
    <section
      id="catalog"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Platform catalog
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Find a platform
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Search by name or category, or start from a business goal. Category
            assignments are provisional until confirmed in the CMS.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 items-end gap-[16px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:grid-cols-[816px_544px]">
          <div>
            <label
              htmlFor="eco-search"
              className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
            >
              Search platforms
            </label>
            <div className="mt-[8px] flex h-[54px] items-center gap-[10px] rounded-[14px] border-[0.8px] border-[#C9DEDB] bg-white px-[14px]">
              <Image
                src="/platform-ecosystem/icon-search.svg"
                alt=""
                width={20}
                height={20}
                className="h-[20px] w-[20px] shrink-0"
              />
              <input
                id="eco-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Platform name or category"
                className="h-full w-full bg-transparent font-[family-name:var(--font-poppins)] text-[15.5px] text-[#0B1F22] placeholder:text-[#757575] outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="eco-goal"
              className="block pb-[8px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
            >
              Find by business goal
            </label>
            <div className="relative flex h-[54px] items-center rounded-[14px] border-[0.8px] border-[#C9DEDB] bg-white">
              <select
                id="eco-goal"
                value={goal}
                onChange={(e) => handleGoalChange(e.target.value)}
                className="h-full w-full appearance-none rounded-[14px] bg-transparent pl-[16.8px] pr-[40px] font-[family-name:var(--font-poppins)] text-[15px] text-black outline-none"
              >
                {GOAL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <Image
                src="/platform-ecosystem/icon-select-chevron.svg"
                alt=""
                width={10}
                height={6}
                className="pointer-events-none absolute right-[18px] h-[6px] w-[10px]"
              />
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Category"
          className="mt-[18px] flex flex-wrap items-center gap-[8px]"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.label;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => {
                  setActiveCategory(tab.label);
                  setGoal(tab.label === "All products" ? "Any goal" : tab.label);
                }}
                className={`inline-flex h-[42px] cursor-pointer items-center gap-[6px] rounded-full border-[0.8px] px-[16px] font-[family-name:var(--font-poppins)] text-[13.5px] font-semibold transition-colors ${
                  isActive
                    ? "border-[#012226] bg-[#012226] text-white"
                    : "border-[#D5E8E6] bg-white text-[#51666A] hover:border-[#012226]/40"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === "number" && (
                  <span
                    className={`text-[11.25px] font-medium ${
                      isActive ? "text-white/75" : "text-[#51666A]/70"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="mt-[14px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
          Showing {visiblePlatforms.length} of {PLATFORMS.length} platforms
        </p>

        <div className="mt-[16px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {visiblePlatforms.map((platform) => (
            <article
              key={platform.name}
              className="flex flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              <div
                className="relative h-[120px] w-full"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={platform.image}
                  alt={platform.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 332px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0.2) 0%, rgba(1, 34, 38, 0.8) 100%)",
                  }}
                />
                <h3 className="absolute bottom-[12px] left-[16px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-extrabold leading-[1.2] text-white">
                  {platform.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col gap-[8px] p-[16px]">
                <div className="flex items-center gap-[6px]">
                  <Image
                    src={platform.icon}
                    alt=""
                    width={14}
                    height={14}
                    className="h-[14px] w-[14px] shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold tracking-[0.06em] text-[#17585C]">
                    {platform.category}
                  </span>
                </div>

                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                  Description pending product-team approval.
                </p>

                <div className="mt-auto flex items-center justify-between border-t-[0.8px] border-dashed border-[#D5E8E6] pt-[10px]">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#51666A]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] text-[#51666A]">
                      Status not confirmed
                    </span>
                  </span>
                  <span className="font-[family-name:var(--font-poppins)] text-[12.5px] font-normal text-[#51666A]">
                    Page soon
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
