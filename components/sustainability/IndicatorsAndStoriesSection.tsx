"use client";

import Image from "next/image";
import { useState } from "react";

const storyRequirements = [
  "Inputs, outputs and outcomes kept separate",
  "Consent from anyone featured",
  "An evidence note linked to the method",
  "No causal claims without a stated method",
] as const;

export function IndicatorsAndStoriesSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section
      id="indicators"
      className="w-full scroll-mt-24 bg-white px-5 py-[50px] sm:px-8 lg:px-[100px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[9px] lg:px-[32px]">
        <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
          Key indicators
        </span>

        <h2 className="max-w-[760px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[38px] lg:text-[44px]">
          Indicators, period by period
        </h2>

        <p className="max-w-[720px] pb-[16px] pt-[3px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A] sm:text-[17px]">
          When figures are approved, they appear here with period columns,
          scope,
          <br className="hidden sm:inline" /> assurance and a link to the
          methodology — never as standalone numbers.
        </p>

        {/* Indicator table card (#1588:8265) */}
        <div className="overflow-hidden rounded-[22px] border border-[#D5E8E6] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-[14px] border-b border-[#D5E8E6] bg-[#F7FBF9] px-[22px] py-[16px]">
            <p className="m-0">
              <span className="font-plus-jakarta text-[15px] font-bold text-[#012226]">
                Indicator table
              </span>
              <span className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                {" "}
                · 0 indicators published
              </span>
            </p>

            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              aria-expanded={showPreview}
              className="inline-flex h-[36.27px] cursor-pointer items-center justify-center gap-[6px] rounded-full border border-dashed border-[#9FC4BF] px-[14px] font-poppins text-[13.5px] font-semibold leading-[22.28px] text-[#51666A] transition-colors hover:bg-[#EEFAF8]"
            >
              <Image
                src="/sustainability/icon-preview-eye.svg"
                alt=""
                width={14}
                height={14}
              />
              <span>Preview states</span>
            </button>
          </div>

          {showPreview && (
            <div className="border-b border-[#D5E8E6] bg-[#EEFAF8] px-[22px] py-[14px]">
              <p className="mb-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                Preview format — published indicator columns
              </p>
              <div className="grid grid-cols-2 gap-3 font-poppins text-[12.5px] text-[#0B1F22] sm:grid-cols-6">
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Indicator
                  </span>
                  <span>e.g. Scope 1 &amp; 2</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Value
                  </span>
                  <span>Unpublished</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Unit
                  </span>
                  <span>e.g. tCO₂e</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Period
                  </span>
                  <span>Reporting year</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Scope
                  </span>
                  <span>Defined boundary</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Assurance
                  </span>
                  <span>Status per metric</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col items-center gap-[3px] px-[22px] py-[36px] text-center">
            <Image
              src="/sustainability/icon-empty-indicators.svg"
              alt=""
              width={30}
              height={30}
            />
            <h3 className="pt-[13px] font-plus-jakarta text-[19px] font-bold text-[#012226]">
              No approved indicators yet
            </h3>
            <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A]">
              We don’t show placeholder figures. Indicators appear once they
              have an approved source, period and method.
            </p>
          </div>
        </div>

        {/* Impact stories card (#1588:8284) */}
        <div className="mt-[10px] grid grid-cols-1 items-center overflow-hidden rounded-[22px] border border-dashed border-[#9CC9C2] bg-[#FBFDFC] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.10fr)]">
          <div className="relative flex min-h-[260px] items-center justify-center bg-[#EAF6F3] lg:h-[296.56px]">
            <Image
              src="/sustainability/stories-evidence-graphic.svg"
              alt="Evidence note required"
              width={560}
              height={297}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-[16px] top-[16px] rounded-full bg-white px-[10px] pb-[6px] pt-[5px] font-poppins text-[11px] font-semibold tracking-[0.14em] text-[#012226]">
              STORIES · NONE PUBLISHED
            </span>
          </div>

          <div className="flex flex-col gap-[6.8px] p-[28px]">
            <h3 className="font-plus-jakarta text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226]">
              Impact stories
            </h3>
            <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#51666A]">
              We publish a story only when it’s approved and backed by evidence.
              No
              <br className="hidden xl:inline" /> stories are published yet —
              and we won’t use placeholder photos or
              <br className="hidden xl:inline" /> invented quotes.
            </p>

            <ol className="flex flex-col gap-[8px] pt-[7.2px]">
              {storyRequirements.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/sustainability/icon-check-circle.svg"
                    alt=""
                    width={18}
                    height={20}
                    className="mt-[2px] shrink-0"
                  />
                  <span className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
