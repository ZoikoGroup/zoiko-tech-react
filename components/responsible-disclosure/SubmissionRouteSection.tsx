"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const channelRows = [
  { label: "Secure reporting portal", status: "Not yet available" },
  { label: "Approved security email", status: "Not published" },
  { label: "Encryption key", status: "Not published" },
  { label: "Alternative route", status: "Not configured" },
] as const;

const templateText = `# What to include — no secrets or personal data
Affected asset:     product / URL / version
Summary:            one or two sentences
Potential impact:   what could an attacker do?
Steps to reproduce: minimal, numbered steps
Evidence:           redacted screenshots or logs
Contact (optional): how we can reach you`;

const templateFields = [
  { key: "Affected asset:", value: "     product / URL / version" },
  { key: "Summary:", value: "            one or two sentences" },
  { key: "Potential impact:", value: "   what could an attacker do?" },
  { key: "Steps to reproduce:", value: " minimal, numbered steps" },
  { key: "Evidence:", value: "           redacted screenshots or logs" },
  { key: "Contact (optional):", value: " how we can reach you" },
] as const;

export function SubmissionRouteSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(templateText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="submission-route"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1774:15493) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Submission route
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Where reports go
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            A secure portal or approved address will appear here once
            configured. We won’t publish an unverified contact.
          </p>
        </div>

        {/* Two-Column Channel + Template Block (#1774:15502) */}
        <div className="mt-[44px] grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {/* Left Reporting Channel Status Card (#1774:15503) */}
          <div className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-7">
            <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[21px] font-bold leading-[23.52px] tracking-[-0.025em] text-[#0B1F22]">
              Reporting channel
            </h3>

            <div className="pt-[6px]">
              {channelRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-center justify-between gap-2 border-b-[0.8px] border-dashed border-[#D5E8E6] py-[14px]"
                >
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {row.label}
                  </span>
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#51666A]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                      {row.status}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-5">
              <Link
                href="#route-finder"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#17585C]"
              >
                <span>Report a vulnerability</span>
                <Image
                  src="/responsible-disclosure/rd-arrow-right-17.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Dark Report Template Block (#1774:15538) */}
          <div className="overflow-hidden rounded-[22px] border-[0.8px] border-[#2FE0C8]/25 bg-[#011417]">
            <div className="flex items-center justify-between bg-[#022024] px-4 py-3">
              <span className="font-mono text-[13px] text-[#C4D9D7]">
                report-template.txt
              </span>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-[6px] rounded-[8px] border-[0.8px] border-[#2FE0C8]/30 px-[10px] py-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] font-medium text-[#2FE0C8] transition hover:bg-[#2FE0C8]/10"
              >
                <Image
                  src="/responsible-disclosure/rd-copy-14.svg"
                  alt=""
                  width={14}
                  height={14}
                  aria-hidden="true"
                />
                <span>{copied ? "Copied" : "Copy template"}</span>
              </button>
            </div>

            <div className="overflow-x-auto p-5 pb-8">
              <pre className="font-mono text-[13px] leading-[22.75px]">
                <span className="text-[#5E8A86]">
                  # What to include — no secrets or personal data
                </span>
                {templateFields.map((field) => (
                  <span key={field.key} className="block">
                    <span className="text-[#2FE0C8]">{field.key}</span>
                    <span className="text-[#E6F2F1]">{field.value}</span>
                  </span>
                ))}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
