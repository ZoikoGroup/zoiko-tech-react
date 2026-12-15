"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "At a glance", href: "#at-a-glance", id: "at-a-glance" },
  {
    label: "Technology estate",
    href: "#technology-estate",
    id: "technology-estate",
  },
  { label: "How we operate", href: "#how-we-operate", id: "how-we-operate" },
  { label: "Trust", href: "#trust", id: "trust" },
  { label: "Global context", href: "#global-context", id: "global-context" },
  { label: "Zoiko ecosystem", href: "#zoiko-ecosystem", id: "zoiko-ecosystem" },
  { label: "Find your path", href: "#find-your-path", id: "find-your-path" },
  { label: "Explore company", href: "#explore-company", id: "explore-company" },
];

export default function OnThisPageNav() {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-140px 0px -60% 0px", threshold: 0.05 }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-24 z-30 w-full border-b border-[#D5E8E6] bg-white/[0.94] backdrop-blur-[8px]"
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-start gap-[4px] overflow-x-auto px-4 py-[10px] sm:px-[32px] lg:justify-center">
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-[14px] pb-[7.55px] pt-[6.45px] font-poppins text-[14px] font-medium leading-[1.65] transition-colors ${
                isActive
                  ? "bg-[#E6F7F5] text-[#0B1F22]"
                  : "text-[#51666A] hover:bg-[#F4FCFB] hover:text-[#0B1F22]"
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
