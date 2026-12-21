"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Germany",
  "France",
  "India",
  "Singapore",
  "Australia",
  "United Arab Emirates",
  "Other",
];

const interestTypes = [
  "Co-selling or joint go-to-market",
  "Technology or solution integration",
  "Resellers & Channels inquiry",
  "Supplier & Procurement inquiry",
  "Strategic or regional collaboration",
  "Other partnership inquiry",
];

const collectItems = [
  "Only the fields in this form",
  "Used to respond to your inquiry",
  "Marketing updates only if you opt in",
  "No file uploads, ever",
];

const goodToKnowItems = [
  "An inquiry isn’t an application or agreement",
  "No response time is promised",
  "Existing partners: use the Partner Portal",
];

export function InquiryFormSection() {
  const [orgName, setOrgName] = useState("");
  const [yourName, setYourName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [website, setWebsite] = useState("");
  const [interest, setInterest] = useState("");
  const [summary, setSummary] = useState("");
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  function handleCheckInquiry(e: FormEvent) {
    e.preventDefault();
    const missing: string[] = [];
    if (!orgName.trim()) missing.push("Organization name");
    if (!yourName.trim()) missing.push("Your name");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      missing.push("valid Business email");
    }
    if (!country) missing.push("Country or region");
    if (!interest) missing.push("Partnership interest");
    if (!privacyAccepted) missing.push("privacy notice acknowledgement");

    if (missing.length > 0) {
      setCheckResult({
        ok: false,
        message: `Please complete: ${missing.join(", ")}.`,
      });
      return;
    }

    setCheckResult({
      ok: true,
      message:
        "Entries look complete in your browser preview. Because intake is not connected here, nothing was sent or stored.",
    });
  }

  const inputBase =
    "h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-[14px] font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] placeholder:text-[#757575] outline-none transition-colors focus:border-[#1E6E73]";

  return (
    <section
      id="inquiry-form"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1722:6530) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              GENERAL PARTNERSHIP INQUIRY
            </p>
            <h2 className="mt-[3px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Tell us about your idea
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Essential fields only. Please don’t include confidential, regulated
            or customer data.
          </p>
        </div>

        {/* Form + Sidebar Grid (#1722:6539) */}
        <div className="mt-[44px] grid grid-cols-1 items-start gap-[32px] lg:grid-cols-[762.66px_minmax(0,1fr)]">
          {/* Left Form Card (#1722:6540) */}
          <div className="rounded-[26px] border-[0.8px] border-[#D5E8E6] bg-white p-6 shadow-[0_30px_60px_0_rgba(1,34,38,0.08)] sm:p-[36px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[26.88px] tracking-[-0.025em] text-[#0B1F22]">
                Partnership inquiry
              </h3>
              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                <span className="h-[6px] w-[6px] rounded-[3px] bg-[#9E5B08]" />
                <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#9E5B08]">
                  PREVIEW · INTAKE NOT CONNECTED
                </span>
              </span>
            </div>

            {/* Preview Disclaimer Banner (#1722:6549) */}
            <div className="mt-[16px] flex items-start gap-[10px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[14px] py-3">
              <img
                src="/partners/icon-preview-amber.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] h-[18px] w-[18px] shrink-0"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#6B5216]">
                This form is a preview. It checks your entries in your browser
                but doesn’t send them anywhere — no inquiry is created and
                nothing is stored.
              </p>
            </div>

            {/* Preview Form (#1722:6555) */}
            <form onSubmit={handleCheckInquiry} noValidate className="mt-[22px]">
              <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
                {/* Organization name */}
                <div className="flex flex-col">
                  <label
                    htmlFor="partner-org-name"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Organization name
                  </label>
                  <input
                    id="partner-org-name"
                    type="text"
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    className={inputBase}
                  />
                </div>

                {/* Your name */}
                <div className="flex flex-col">
                  <label
                    htmlFor="partner-your-name"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Your name
                  </label>
                  <input
                    id="partner-your-name"
                    type="text"
                    value={yourName}
                    onChange={(e) => setYourName(e.target.value)}
                    className={inputBase}
                  />
                </div>

                {/* Business email */}
                <div className="flex flex-col">
                  <label
                    htmlFor="partner-email"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Business email
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputBase}
                  />
                </div>

                {/* Country or region */}
                <div className="flex flex-col">
                  <label
                    htmlFor="partner-country"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Country or region
                  </label>
                  <div className="relative">
                    <select
                      id="partner-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className={`${inputBase} appearance-none pr-10`}
                    >
                      <option value="">Select…</option>
                      {countries.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <img
                      src="/partners/icon-select-chevron.svg"
                      alt=""
                      width={10}
                      height={6}
                      className="pointer-events-none absolute right-[14px] top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                    />
                  </div>
                </div>

                {/* Organization website (optional) */}
                <div className="flex flex-col">
                  <label
                    htmlFor="partner-website"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Organization website{" "}
                    <span className="font-normal">(optional)</span>
                  </label>
                  <input
                    id="partner-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://"
                    className={inputBase}
                  />
                </div>

                {/* Partnership interest */}
                <div className="flex flex-col">
                  <label
                    htmlFor="partner-interest"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Partnership interest
                  </label>
                  <div className="relative">
                    <select
                      id="partner-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className={`${inputBase} appearance-none pr-10`}
                    >
                      <option value="">Select…</option>
                      {interestTypes.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <img
                      src="/partners/icon-select-chevron.svg"
                      alt=""
                      width={10}
                      height={6}
                      className="pointer-events-none absolute right-[14px] top-1/2 h-[6px] w-[10px] -translate-y-1/2"
                    />
                  </div>
                </div>

                {/* Short summary (optional) */}
                <div className="flex flex-col sm:col-span-2">
                  <label
                    htmlFor="partner-summary"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Short summary{" "}
                    <span className="font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="partner-summary"
                    maxLength={1000}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="h-[120px] w-full resize-none rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white p-[14px] font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] outline-none transition-colors focus:border-[#1E6E73]"
                  />
                  <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    A few sentences about your idea. No passwords, financial,
                    customer or confidential information.
                  </p>
                  <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    {summary.length} / 1,000 characters
                  </p>
                </div>

                {/* Checkboxes (#1722:6619) */}
                <div className="flex flex-col sm:col-span-2">
                  <label className="flex cursor-pointer items-start gap-3 py-3">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-[2px] h-5 w-5 shrink-0 rounded-[2px] border border-[#767676] accent-[#1E6E73]"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                      I’ve read the{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-semibold text-[#1E6E73] hover:underline"
                      >
                        privacy notice
                      </Link>{" "}
                      and understand how my details would be used to respond to
                      this inquiry.
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-start gap-3 py-[18px]">
                    <input
                      type="checkbox"
                      checked={marketingOptIn}
                      onChange={(e) => setMarketingOptIn(e.target.checked)}
                      className="mt-[2px] h-5 w-5 shrink-0 rounded-[2px] border border-[#767676] accent-[#1E6E73]"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                      Optional: I’d like to receive occasional updates from Zoiko
                      Tech. (Separate from your inquiry; off by default.)
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button Row (#1722:6644) */}
              <div className="pt-[10px]">
                <button
                  type="submit"
                  className="inline-flex h-[50px] cursor-pointer items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-[#17595d]"
                >
                  <span>Check my inquiry</span>
                  <img
                    src="/partners/icon-arrow-white.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="h-[17px] w-[17px] shrink-0"
                  />
                </button>
              </div>

              {checkResult && (
                <div
                  role="status"
                  className={`mt-4 rounded-[10px] border px-4 py-3 font-[family-name:var(--font-poppins)] text-[13.5px] leading-[21px] ${
                    checkResult.ok
                      ? "border-[#A8DDD6] bg-[#EEFAF8] text-[#0B1F22]"
                      : "border-[#F1DDAE] bg-[#FFF8E8] text-[#6B5216]"
                  }`}
                >
                  {checkResult.message}
                </div>
              )}
            </form>
          </div>

          {/* Right Sidebar (#1722:6647) */}
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
            {/* Sidebar Photo Card */}
            <div
              className="relative h-[285.99px] w-full overflow-hidden rounded-[22px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/partners/sidebar-review.webp"
                alt="Partnership manager reviewing an inquiry"
                fill
                sizes="(max-width: 1024px) 100vw, 381px"
                className="object-cover"
              />
            </div>

            {/* Dark Card: What we collect */}
            <div className="rounded-[20px] bg-[#012226] p-[22px]">
              <div className="flex items-center gap-[10px]">
                <img
                  src="/partners/icon-collect-header.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                />
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-white">
                  What we collect
                </h3>
              </div>
              <ul className="pt-[10px] flex flex-col gap-2">
                {collectItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <img
                      src="/partners/icon-collect-item.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="mt-[4px] h-[15px] w-[15px] shrink-0"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* White Bordered Card: Good to know */}
            <div className="rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px]">
              <div className="flex items-center gap-[10px]">
                <img
                  src="/partners/icon-good-header.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0"
                />
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#0B1F22]">
                  Good to know
                </h3>
              </div>
              <ul className="pt-[10px] flex flex-col gap-2">
                {goodToKnowItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <img
                      src="/partners/icon-good-item.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="mt-[4px] h-[15px] w-[15px] shrink-0"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
