"use client";

import { useState } from "react";
import Link from "next/link";

const ANCHOR_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Use cases", href: "#use-cases" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Evidence", href: "#evidence" },
  { label: "FAQ", href: "#faq" },
  { label: "Talk to us", href: "#discuss" },
];

export default function TechSaasAnchorBar() {
  const [activeHref, setActiveHref] = useState("#overview");

  return (
    <nav
      aria-label="On this page"
      className="sticky top-0 z-30 w-full border-b-[0.8px] border-[#D5E8E6] bg-white/95 backdrop-blur-[8px]"
    >
      <div className="mx-auto flex h-[58px] w-full max-w-[1536px] items-center gap-[4px] overflow-x-auto px-6 py-[10px] sm:px-8 xl:px-[80px]">
        {ANCHOR_ITEMS.map((item) => {
          const isActive = activeHref === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setActiveHref(item.href)}
              className={`inline-flex h-[38px] shrink-0 items-center rounded-full px-[16px] font-[family-name:var(--font-poppins)] text-[14px] font-medium leading-[23.1px] whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-[#EEFAF8] text-[#1E6E73]"
                  : "text-[#51666A] hover:bg-[#F4FCFB] hover:text-[#0B1F22]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
