"use client";

import { useState } from "react";
import Link from "next/link";

const PLATFORMS = [
  { name: "Zoiko AI", href: "/agentic-systems" },
  { name: "ZoikoNex", href: "/zoiko-nex" },
  { name: "ZoikoAssure", href: "/zoiko-assure" },
  { name: "ZoikoPay", href: "/zoiko-pay" },
  { name: "Zoiko Remit", href: "/enterprise-financial-operations" },
  { name: "Zoiko Payroll", href: "/solution-zoiko-hr-payroll-revenue-operations" },
  { name: "Zoiko Billing", href: "/enterprise-financial-operations" },
  { name: "ZoikoTime", href: "/zoiko-time" },
  { name: "Zoiko Sema", href: "/communication-media-infrastructure" },
  { name: "ZoikoVertex", href: "/cloud-digital-infrastructure" },
  { name: "Zoiko Arc", href: "/cloud-digital-infrastructure" },
  { name: "Zoiko Local", href: "/customer-and-local-commerce" },
];

export default function BrowsePlatformSection() {
  const [showStates, setShowStates] = useState(false);

  return (
    <section
      id="browse-by-platform"
      className="scroll-mt-24 py-[56px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 250, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
              Browse by platform
            </p>

            <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
              Help for each platform
            </h2>

            <p className="mt-2 font-poppins text-[16px] leading-[1.65em] text-[#51666A]">
              Every public Zoiko Tech platform, with the current state of its
              help content.
            </p>
          </div>

          <button
            type="button"
            aria-expanded={showStates}
            onClick={() => setShowStates((prev) => !prev)}
            className="inline-flex h-[38px] items-center gap-2 rounded-full border border-dashed border-[#9CC9C2] bg-white px-4 font-poppins text-[13.5px] font-semibold text-[#1E6E73] transition-colors hover:border-[#1E6E73] hover:bg-[#EEFAF8]"
          >
            <img
              src="/help-and-support/icon-preview-states.svg"
              alt=""
              width={15}
              height={15}
            />
            <span>Preview states</span>
          </button>
        </div>

        {showStates && (
          <div className="mt-4 flex flex-wrap items-center gap-5 rounded-[14px] border border-[#D5E8E6] bg-white px-4 py-3 font-poppins text-[13px] text-[#51666A]">
            <span className="inline-flex items-center gap-2">
              <span className="h-[9px] w-[9px] rounded-full bg-[#2FE0C8]" />
              <span>Published guides available</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-[9px] w-[9px] rounded-full bg-[#F1C27D]" />
              <span>In review</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-[9px] w-[9px] rounded-full bg-[#C6D3D1]" />
              <span>No public guides yet &mdash; routes to Contact Support</span>
            </span>
          </div>
        )}

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.map((platform) => (
            <Link
              key={platform.name}
              href={platform.href}
              className="flex items-center justify-between rounded-[16px] border border-[#D5E8E6] bg-white p-[18px] transition-all hover:border-[#1E6E73]/50 hover:shadow-[0_10px_24px_rgba(1,34,38,0.06)]"
            >
              <div>
                <h3 className="font-plus-jakarta text-[16px] font-bold leading-[1.3em] text-[#012226]">
                  {platform.name}
                </h3>
                <p className="mt-1 font-poppins text-[13px] leading-[1.4em] text-[#51666A]">
                  No public guides yet
                </p>
              </div>
              <span
                title="No public guides yet"
                className="h-[9px] w-[9px] shrink-0 rounded-full bg-[#C6D3D1]"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
