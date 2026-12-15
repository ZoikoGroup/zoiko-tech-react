"use client";

import { useState } from "react";

const NAV_ITEMS = [
  { id: "estate-map", label: "Estate map" },
  { id: "shared-foundations", label: "Shared foundations" },
  { id: "operating-model", label: "Build · Integrate · Govern" },
  { id: "maturity-model", label: "Maturity model" },
  { id: "trust", label: "Trust" },
  { id: "developers", label: "Developers" },
  { id: "research", label: "Research" },
];

export default function OnThisPageNav() {
  const [activeId, setActiveId] = useState("estate-map");

  return (
    <nav
      aria-label="On this page"
      className="sticky top-24 z-30 w-full border-b border-[#D5E8E6] bg-white/[0.94] backdrop-blur-[8px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <ul className="flex items-center gap-[4px] overflow-x-auto py-[10px] no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`inline-flex items-center rounded-full px-[14px] pt-[6.46px] pb-[7.54px] font-poppins text-[14px] font-medium leading-[1.65] transition-colors ${
                    isActive
                      ? "bg-[#EEFAF8] text-[#1E6E73]"
                      : "text-[#51666A] hover:bg-[#EEFAF8]/60 hover:text-[#1E6E73]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
