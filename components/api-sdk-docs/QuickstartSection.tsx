"use client";

import Image from "next/image";
import { useState } from "react";

const quickstartSteps = [
  {
    title: "Check prerequisites",
    description: "An approved account and access to the relevant product.",
    icon: "/api-sdk-docs/icon-step-1.svg",
  },
  {
    title: "Understand authentication",
    description:
      "How credentials are issued, stored and rotated — kept server-side.",
    icon: "/api-sdk-docs/icon-step-2.svg",
  },
  {
    title: "Make a first call",
    description: "A minimal request against a published version.",
    icon: "/api-sdk-docs/icon-step-3.svg",
  },
  {
    title: "Go further",
    description: "Pagination, errors, webhooks and SDK guidance.",
    icon: "/api-sdk-docs/icon-step-4.svg",
  },
] as const;

type TabKey = "cURL" | "JavaScript" | "Python";

const codeSamples: Record<TabKey, string> = {
  cURL: `# ILLUSTRATIVE — placeholder host, not a real endpoint
curl https://api.example.invalid/v<n>/resources \\
  -H "Authorization: Bearer $API_KEY"`,
  JavaScript: `// ILLUSTRATIVE — placeholder host, not a real endpoint
const response = await fetch("https://api.example.invalid/v<n>/resources", {
  headers: { Authorization: \`Bearer \${process.env.API_KEY}\` },
});`,
  Python: `# ILLUSTRATIVE — placeholder host, not a real endpoint
import os, requests

response = requests.get(
    "https://api.example.invalid/v<n>/resources",
    headers={"Authorization": f"Bearer {os.environ['API_KEY']}"},
)`,
};

export function QuickstartSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("cURL");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(codeSamples[activeTab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="quickstart"
      className="relative w-full scroll-mt-24 overflow-hidden bg-[#001415] py-[50px]"
    >
      {/* Textured Dark Pattern Background (#1724:8642) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/api-sdk-docs/process-pattern-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:8645) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              QUICKSTART
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              How a first call would work
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#A9C4C2] lg:self-end">
            The shape of a typical quickstart. Steps and examples become real
            only for a verified, published API version.
          </p>
        </div>

        {/* Steps + Code Window Grid (#1724:8654) */}
        <div className="mt-[44px] grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[507.6px_minmax(0,1fr)]">
          {/* Left Four Step Cards (#1724:8655) */}
          <div className="flex flex-col gap-[14px]">
            {quickstartSteps.map((step) => (
              <div
                key={step.title}
                className="grid grid-cols-[52px_minmax(0,1fr)] gap-[14px] rounded-[16px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.03] p-[18px]"
              >
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-[#2FE0C8]/[0.12]">
                  <img
                    src={step.icon}
                    alt=""
                    width={52}
                    height={52}
                    className="h-[52px] w-[52px]"
                  />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-white">
                    {step.title}
                  </h3>
                  <p className="pt-1 font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#A9C4C2]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Illustrative Code Window (#1724:8690) */}
          <div className="overflow-hidden rounded-[18px] border-[0.8px] border-[#2FE0C8]/25 bg-[#011417]">
            {/* Tab Bar (#1724:8691) */}
            <div className="flex items-center justify-between border-b-[0.8px] border-[#2FE0C8]/15 bg-[#022024] p-2">
              <div className="flex items-center gap-1" role="tablist">
                {(["cURL", "JavaScript", "Python"] as const).map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab)}
                      className={`cursor-pointer rounded-[8px] px-3 py-2 font-mono text-[13px] transition-colors ${
                        isActive
                          ? "bg-[#03292C] text-white"
                          : "text-[#7FA6A2] hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-[6px] rounded-[8px] border-[0.8px] border-[#2FE0C8]/30 px-[10px] py-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] font-medium text-[#2FE0C8] transition-colors hover:bg-[#2FE0C8]/10"
              >
                <img
                  src="/api-sdk-docs/icon-copy-mint.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="h-[14px] w-[14px]"
                />
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Code Panel (#1724:8706) */}
            <div className="overflow-x-auto p-5">
              {activeTab === "cURL" ? (
                <pre className="font-mono text-[13.5px] leading-[22.95px] text-[#E6F2F1]">
                  <span className="text-[#5E8A86]">
                    # ILLUSTRATIVE — placeholder host, not a real endpoint
                  </span>
                  {"\n"}
                  {"curl https://api.example.invalid/v<n>/resources \\\n"}
                  {"  -H "}
                  <span className="text-[#F2C978]">
                    &quot;Authorization: Bearer $API_KEY&quot;
                  </span>
                </pre>
              ) : (
                <pre className="font-mono text-[13.5px] leading-[22.95px] text-[#E6F2F1]">
                  {codeSamples[activeTab]}
                </pre>
              )}
            </div>

            {/* Amber Notice Bar (#1724:8710) */}
            <div className="flex items-center gap-[10px] border-t-[0.8px] border-[#2FE0C8]/15 bg-[#F2C978]/[0.06] px-4 py-3">
              <img
                src="/api-sdk-docs/icon-banner-amber-sm.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 shrink-0"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#F2DDAE]">
                Examples are illustrative until marked tested and published;
                never paste production secrets.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
