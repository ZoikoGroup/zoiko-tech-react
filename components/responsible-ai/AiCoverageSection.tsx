"use client";

import Image from "next/image";
import { useState } from "react";
import type React from "react";

const productOptions = [
  "Zoiko Axis",
  "Zoiko Nex",
  "Zoiko Pay",
  "Zoiko Shield",
  "Zoiko Pal",
  "Zoiko Agora",
  "Zoiko Time",
  "Zoiko Suite",
] as const;

const coverageRows = [
  { label: "AI coverage", value: "—" },
  { label: "Role of AI", value: "—" },
  { label: "User controls", value: "—" },
  { label: "Known limitations", value: "—" },
  { label: "Last reviewed", value: "—" },
] as const;

export function AiCoverageSection() {
  const [selectedProduct, setSelectedProduct] = useState<string>("");

  return (
    <section
      id="ai-coverage"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13429) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              AI use &amp; coverage
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Where AI is used
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Choose a product to see its AI coverage record. Records appear only
            once verified — none are published yet.
          </p>
        </div>

        {/* Interactive Selector + Status Panel (#1746:13438) */}
        <div
          className="mt-[44px] grid grid-cols-1 items-start gap-[28px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "516.6px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          {/* Left Selector Card (#1746:13439) */}
          <div className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[26px]">
            <label
              htmlFor="rai-product-select"
              className="block pb-2 font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
            >
              Product
            </label>

            <div className="relative">
              <select
                id="rai-product-select"
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="h-[48px] w-full appearance-none rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white pl-4 pr-10 font-[family-name:var(--font-poppins)] text-[15px] text-black outline-none transition focus:border-[#1E6E73]"
              >
                <option value="">Select a product</option>
                {productOptions.map((product) => (
                  <option key={product} value={product}>
                    {product}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                <Image
                  src="/responsible-ai/rai-select-chevron.svg"
                  alt=""
                  width={10}
                  height={6}
                  aria-hidden="true"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedProduct("")}
              className="mt-2 inline-flex h-[44px] items-center font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#1E6E73] underline underline-offset-4 transition hover:text-[#0F4248]"
            >
              Clear selection
            </button>

            <div className="mt-3 flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
              <Image
                src="/responsible-ai/rai-warning-18.svg"
                alt=""
                width={18}
                height={18}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#6B5216]">
                Unverified products show no AI claims — we won’t describe
                features, controls or limitations until they’re confirmed.
              </p>
            </div>
          </div>

          {/* Right Status Panel (#1746:13464) */}
          <div className="overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white">
            <div className="flex items-center justify-between gap-4 bg-[#012226] px-6 py-5">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-white">
                {selectedProduct || "Select a product"}
              </span>

              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                <span className="h-[6px] w-[6px] rounded-[3px] bg-[#51666A]" />
                <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                  No record
                </span>
              </span>
            </div>

            <dl className="px-6 pb-5 pt-2">
              {coverageRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[150px_minmax(0,1fr)] gap-3 border-b-[0.8px] border-dashed border-[#D5E8E6] py-3"
                >
                  <dt className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
                    {row.label}
                  </dt>
                  <dd className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
