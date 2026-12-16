"use client";

import Image from "next/image";
import { useState } from "react";

interface Filters {
  type: string;
  period: string;
  topic: string;
  jurisdiction: string;
  language: string;
}

const initialFilters: Filters = {
  type: "all",
  period: "all",
  topic: "all",
  jurisdiction: "all",
  language: "all",
};

export function EvidenceLibrarySection() {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [showPreview, setShowPreview] = useState(false);

  const handleReset = () => {
    setFilters(initialFilters);
  };

  return (
    <section
      id="reports"
      className="w-full scroll-mt-24 bg-white px-5 py-[50px] sm:px-8 lg:px-[100px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[9px] lg:px-[32px]">
        <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
          Reports &amp; policies
        </span>

        <h2 className="max-w-[760px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[38px] lg:text-[44px]">
          The evidence library
        </h2>

        <p className="max-w-[720px] pb-[16px] pt-[3px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A] sm:text-[17px]">
          Every document shows its type, period and version. Superseded
          documents are
          <br className="hidden sm:inline" /> labelled.
        </p>

        {/* Evidence library card (#1588:8450) */}
        <div className="overflow-hidden rounded-[22px] border border-[#D5E8E6] bg-white pt-[25px]">
          {/* Filter bar (#1588:8451) */}
          <div className="grid grid-cols-1 items-end gap-[12px] border-b border-[#2FA897] bg-[#EEFAF8] px-[20px] py-[18px] sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_149px]">
            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="lib-type"
                className="font-poppins text-[12.5px] font-semibold leading-[20.63px] text-[#51666A]"
              >
                Type
              </label>
              <select
                id="lib-type"
                value={filters.type}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, type: e.target.value }))
                }
                className="h-[44px] w-full appearance-none rounded-[10px] border border-[#2FA897] bg-white pl-[14px] pr-[26px] font-poppins text-[14px] font-medium leading-[20px] text-[#808080] opacity-70 outline-none focus:opacity-100"
              >
                <option value="all">All types</option>
                <option value="report">Sustainability Report</option>
                <option value="policy">Policy</option>
                <option value="methodology">Methodology Note</option>
              </select>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="lib-period"
                className="font-poppins text-[12.5px] font-semibold leading-[20.63px] text-[#51666A]"
              >
                Period
              </label>
              <select
                id="lib-period"
                value={filters.period}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, period: e.target.value }))
                }
                className="h-[44px] w-full appearance-none rounded-[10px] border border-[#2FA897] bg-white pl-[14px] pr-[26px] font-poppins text-[14px] font-medium leading-[20px] text-[#808080] opacity-70 outline-none focus:opacity-100"
              >
                <option value="all">All periods</option>
              </select>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="lib-topic"
                className="font-poppins text-[12.5px] font-semibold leading-[20.63px] text-[#51666A]"
              >
                Topic
              </label>
              <select
                id="lib-topic"
                value={filters.topic}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, topic: e.target.value }))
                }
                className="h-[44px] w-full appearance-none rounded-[10px] border border-[#2FA897] bg-white pl-[14px] pr-[26px] font-poppins text-[14px] font-medium leading-[20px] text-[#808080] opacity-70 outline-none focus:opacity-100"
              >
                <option value="all">All topics</option>
                <option value="climate">Climate &amp; Environment</option>
                <option value="people">People &amp; Workplace</option>
                <option value="responsible">Responsible Business</option>
                <option value="community">Community &amp; Impact</option>
              </select>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="lib-jurisdiction"
                className="font-poppins text-[12.5px] font-semibold leading-[20.63px] text-[#51666A]"
              >
                Jurisdiction
              </label>
              <select
                id="lib-jurisdiction"
                value={filters.jurisdiction}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, jurisdiction: e.target.value }))
                }
                className="h-[44px] w-full appearance-none rounded-[10px] border border-[#2FA897] bg-white pl-[14px] pr-[26px] font-poppins text-[14px] font-medium leading-[20px] text-[#808080] opacity-70 outline-none focus:opacity-100"
              >
                <option value="all">All jurisdictions</option>
                <option value="global">Global</option>
                <option value="uk">United Kingdom</option>
                <option value="us">United States</option>
              </select>
            </div>

            <div className="flex flex-col gap-[5px]">
              <label
                htmlFor="lib-language"
                className="font-poppins text-[12.5px] font-semibold leading-[20.63px] text-[#51666A]"
              >
                Language
              </label>
              <select
                id="lib-language"
                value={filters.language}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, language: e.target.value }))
                }
                className="h-[44px] w-full appearance-none rounded-[10px] border border-[#2FA897] bg-white pl-[14px] pr-[26px] font-poppins text-[14px] font-medium leading-[20px] text-[#808080] opacity-70 outline-none focus:opacity-100"
              >
                <option value="all">All languages</option>
                <option value="en">English</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="flex h-[44px] cursor-pointer items-center justify-center font-poppins text-[14px] font-semibold text-[#1E6E73] underline hover:text-[#17585C]"
            >
              Reset
            </button>
          </div>

          {/* Status bar (#1588:8486) */}
          <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-[#D5E8E6] px-[20px] py-[14px]">
            <span className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
              0 documents published
            </span>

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
            <div className="border-b border-[#D5E8E6] bg-[#EEFAF8] px-[20px] py-[14px]">
              <p className="mb-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                Preview format — published document metadata
              </p>
              <div className="grid grid-cols-2 gap-3 font-poppins text-[12.5px] text-[#0B1F22] sm:grid-cols-5">
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Title
                  </span>
                  <span>Approved document name</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Type
                  </span>
                  <span>Policy / Report / Method</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Period
                  </span>
                  <span>Effective dates</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Version
                  </span>
                  <span>vX.Y + superseded label</span>
                </div>
                <div>
                  <span className="block font-semibold text-[#51666A]">
                    Status
                  </span>
                  <span>Current / Superseded</span>
                </div>
              </div>
            </div>
          )}

          {/* Empty state (#1588:8495) */}
          <div className="flex flex-col items-center gap-[3px] px-[20px] py-[40px] text-center">
            <Image
              src="/sustainability/icon-empty-reports.svg"
              alt=""
              width={36}
              height={36}
            />
            <h3 className="pt-[12px] font-plus-jakarta text-[19px] font-bold text-[#012226]">
              No reports published yet
            </h3>
            <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A]">
              Approved reports and policies will be listed here with their
              period and version.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
