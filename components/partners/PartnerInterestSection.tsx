"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PARTNER_PATHS, type PartnerPathId } from "./pathsData";

interface PartnerInterestSectionProps {
  selectedPath: PartnerPathId | "";
  onSelectPath: (id: PartnerPathId) => void;
}

const CHECK_ITEMS = [
  {
    icon: "/partners/icon-check.svg",
    text: "Business details only — nothing sensitive",
  },
  {
    icon: "/partners/icon-x.svg",
    text: "No document uploads or credentials",
  },
  {
    icon: "/partners/icon-info-dark.svg",
    text: "Submitting doesn’t make you a partner",
  },
];

const READINESS_OPTIONS = [
  "Exploring / early concept",
  "Active technical architecture",
  "Production-ready platform or team",
  "Live integration / deployment ready",
];

export default function PartnerInterestSection({
  selectedPath,
  onSelectPath,
}: PartnerInterestSectionProps) {
  const [orgName, setOrgName] = useState("");
  const [website, setWebsite] = useState("");
  const [pathValue, setPathValue] = useState<string>("");
  const [markets, setMarkets] = useState("");
  const [summary, setSummary] = useState("");
  const [readiness, setReadiness] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [updatesOptIn, setUpdatesOptIn] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedPath) {
      const matched = PARTNER_PATHS.find((p) => p.id === selectedPath);
      if (matched) {
        setPathValue(matched.id);
      }
    }
  }, [selectedPath]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreedPrivacy || !orgName.trim() || !contactName.trim() || !email.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <section
      id="partner-interest"
      className="w-full bg-[#EEFAF8] py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[28px] px-6 sm:px-[32px]">
        {/* Top 2-column grid */}
        <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(0,0.80fr)_minmax(0,1.20fr)]">
          {/* Left column */}
          <div className="flex flex-col gap-[8.9px]">
            <span className="pb-[1px] font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
              Partner interest
            </span>

            <h2 className="pb-[0.7px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
              Tell us about your
              <br />
              organization
            </h2>

            <p className="pt-[2.3px] pb-[0.58px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A]">
              Share a short overview. We use your business contact
              <br className="hidden lg:block" /> details only to evaluate the
              partnership and follow up.
            </p>

            <ul className="flex flex-col gap-[12px] pt-[13.1px]">
              {CHECK_ITEMS.map((item) => (
                <li key={item.text} className="flex items-start gap-[10px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[3px] shrink-0"
                  />
                  <span className="font-poppins text-[15px] font-normal leading-[1.65] text-[#0B1F22]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div
              className="relative mt-[10px] h-[260px] w-full overflow-hidden rounded-[22px] sm:h-[357.5px]"
              style={{
                background:
                  "linear-gradient(157deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/partners/partner-team.webp"
                alt="Colleagues collaborating at a table"
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column: White form card */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-[26px] rounded-[26px] border border-[#D5E8E6] bg-white p-[24px] shadow-[0px_30px_70px_0px_rgba(1,34,38,0.10)] sm:p-[34px]"
          >
            {/* 1 ORGANIZATION */}
            <fieldset className="flex flex-col gap-[14px]">
              <legend className="mb-[14px] flex items-center gap-[10px]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[12px] bg-[#012226] font-poppins text-[12px] font-bold text-[#2FE0C8]">
                  1
                </span>
                <span className="font-poppins text-[13px] font-bold uppercase tracking-[0.16em] text-[#1E6E73]">
                  Organization
                </span>
              </legend>

              <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="partner-org-name"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Organization name
                  </label>
                  <input
                    id="partner-org-name"
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[14px] font-poppins text-[15px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="partner-website"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Website
                  </label>
                  <input
                    id="partner-website"
                    type="url"
                    placeholder="https://"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[14px] font-poppins text-[15px] font-medium text-[#0B1F22] placeholder:text-[#757575] focus:border-[#1E6E73] focus:outline-none"
                  />
                </div>
              </div>
            </fieldset>

            {/* 2 PARTNERSHIP */}
            <fieldset className="flex flex-col gap-[15px] pb-[6px]">
              <legend className="mb-[15px] flex items-center gap-[10px]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[12px] bg-[#012226] font-poppins text-[12px] font-bold text-[#2FE0C8]">
                  2
                </span>
                <span className="font-poppins text-[13px] font-bold uppercase tracking-[0.16em] text-[#1E6E73]">
                  Partnership
                </span>
              </legend>

              <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="partner-path-select"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Partnership path
                  </label>
                  <select
                    id="partner-path-select"
                    value={pathValue}
                    onChange={(e) => {
                      const val = e.target.value as PartnerPathId | "";
                      setPathValue(val);
                      if (val) onSelectPath(val);
                    }}
                    className="h-[48px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-white px-[18px] font-poppins text-[15px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                  >
                    <option value="">Choose a path</option>
                    {PARTNER_PATHS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-[4px]">
                  <label
                    htmlFor="partner-markets"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Markets of interest{" "}
                    <span className="text-[11.7px] font-normal text-[#51666A]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="partner-markets"
                    type="text"
                    placeholder="e.g. United States, United Kingdom"
                    value={markets}
                    onChange={(e) => setMarkets(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[14px] font-poppins text-[15px] font-medium text-[#0B1F22] placeholder:text-[#757575] focus:border-[#1E6E73] focus:outline-none"
                  />
                  <span className="font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                    Not an authorization to operate in a market.
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="partner-summary"
                  className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                >
                  Capability summary
                </label>
                <textarea
                  id="partner-summary"
                  maxLength={500}
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="h-[100px] w-full resize-y rounded-[12px] border border-[#D5E8E6] bg-white px-[14px] py-[12px] font-poppins text-[15px] font-normal text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                />
                <span className="font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                  {summary.length}/500 characters
                </span>
              </div>

              <div className="flex flex-col gap-[4px]">
                <label
                  htmlFor="partner-readiness"
                  className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                >
                  Technical readiness{" "}
                  <span className="text-[11.7px] font-normal text-[#51666A]">
                    (optional)
                  </span>
                </label>
                <select
                  id="partner-readiness"
                  value={readiness}
                  onChange={(e) => setReadiness(e.target.value)}
                  className="h-[48px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-white px-[18px] font-poppins text-[15px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                >
                  <option value="">Select</option>
                  {READINESS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <span className="font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                  High-level only — never share credentials or secrets.
                </span>
              </div>
            </fieldset>

            {/* 3 CONTACT */}
            <fieldset className="flex flex-col">
              <legend className="mb-[14px] flex items-center gap-[10px]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-[12px] bg-[#012226] font-poppins text-[12px] font-bold text-[#2FE0C8]">
                  3
                </span>
                <span className="font-poppins text-[13px] font-bold uppercase tracking-[0.16em] text-[#1E6E73]">
                  Contact
                </span>
              </legend>

              <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="partner-contact-name"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Your name
                  </label>
                  <input
                    id="partner-contact-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[14px] font-poppins text-[15px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="partner-email"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Business email
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[14px] font-poppins text-[15px] font-medium text-[#0B1F22] focus:border-[#1E6E73] focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-[12px] flex cursor-pointer items-start gap-[12px] py-[12px]">
                <input
                  type="checkbox"
                  required
                  checked={agreedPrivacy}
                  onChange={(e) => setAgreedPrivacy(e.target.checked)}
                  className="mt-[2px] h-[20px] w-[20px] shrink-0 rounded-[2.5px] border border-[#767676] accent-[#1E6E73]"
                />
                <span className="font-poppins text-[14.5px] font-semibold leading-[23.93px] text-[#0B1F22]">
                  I’ve read the{" "}
                  <Link
                    href="/privacy-policy"
                    className="text-[#1E6E73] underline underline-offset-2 hover:opacity-80"
                  >
                    partner privacy notice
                  </Link>
                  .
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-[12px] pt-[6px] pb-[12px]">
                <input
                  type="checkbox"
                  checked={updatesOptIn}
                  onChange={(e) => setUpdatesOptIn(e.target.checked)}
                  className="mt-[2px] h-[20px] w-[20px] shrink-0 rounded-[2.5px] border border-[#767676] accent-[#1E6E73]"
                />
                <span className="font-poppins text-[14.5px] font-semibold leading-[23.93px] text-[#0B1F22]">
                  Send me occasional partner updates (optional).
                </span>
              </label>
            </fieldset>

            {/* Submit row */}
            <div className="flex flex-wrap items-center gap-[14px]">
              <button
                type="submit"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Submit interest</span>
                <Image
                  src="/partners/icon-arrow-right-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </button>

              <p className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                Submitting doesn’t create a partnership or partner status.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="rounded-[12px] border border-[#A8DDD6] bg-[#EEFAF8] px-[16px] py-[12px] font-poppins text-[14px] text-[#0B1F22]"
              >
                Thank you. Your partnership interest overview has been recorded
                for review.
              </div>
            )}
          </form>
        </div>

        {/* Bottom Already a partner banner */}
        <div className="flex flex-wrap items-center justify-between gap-[20px] rounded-[18px] border border-[#D5E8E6] bg-[#7FD0D9] px-[26px] py-[22px]">
          <div className="max-w-[465px]">
            <h3 className="font-poppins text-[15px] font-bold leading-[1.65] text-[#0B1F22]">
              Already a partner?
            </h3>
            <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
              Use your existing partner contact, or reach us through Contact Us.
            </p>
          </div>

          <Link
            href="/contact-us"
            className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
