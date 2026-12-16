"use client";

import { useState } from "react";

const navItems = [
  { label: "Approach", href: "#approach" },
  { label: "Climate & Environment", href: "#climate-and-environment" },
  { label: "People", href: "#people" },
  { label: "Responsible Business", href: "#responsible-business" },
  { label: "Impact", href: "#impact" },
  { label: "Indicators", href: "#indicators" },
  { label: "How we measure", href: "#how-we-measure" },
  { label: "Reports", href: "#reports" },
  { label: "Questions", href: "#questions" },
] as const;

export function OnThisPageNav() {
  const [activeHref, setActiveHref] = useState<string>("");

  return (
    <nav
      aria-label="On this page"
      className="w-full border-b border-[#D5E8E6] bg-white px-5 sm:px-8 lg:px-[132px]"
    >
      <ul className="mx-auto flex max-w-[1176px] items-stretch gap-[28px] overflow-x-auto">
        {navItems.map((item) => {
          const isActive = activeHref === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`block whitespace-nowrap border-b-[3px] pb-[16px] pt-[18px] font-poppins text-[14.5px] font-medium leading-[23.93px] transition-colors ${
                  isActive
                    ? "border-[#1E6E73] text-[#1E6E73]"
                    : "border-transparent text-[#51666A] hover:text-[#1E6E73]"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
