"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type React from "react";

const sidebarRoutes = [
  {
    title: "Self-service guides",
    subtitle: "Help & Support",
    href: "/help-support",
    icon: "/contact-support/cs-sidebar-route-1.svg",
  },
  {
    title: "Service health",
    subtitle: "System Status",
    href: "/status",
    icon: "/contact-support/cs-sidebar-route-2.svg",
  },
  {
    title: "Security vulnerabilities",
    subtitle: "Responsible Disclosure",
    href: "/responsible-disclosure",
    icon: "/contact-support/cs-sidebar-route-3.svg",
  },
  {
    title: "Privacy-rights requests",
    subtitle: "Route not yet published",
    href: "/privacy-policy",
    icon: "/contact-support/cs-sidebar-route-4.svg",
  },
] as const;

const neverIncludeItems = [
  "Passwords or one-time codes",
  "API keys or tokens",
  "Payment card details",
  "Other people’s personal data",
] as const;

const topics = [
  {
    id: "product",
    label: "Product issue",
    subtitle: "Not working as expected",
    icon: "/contact-support/cs-topic-1.svg",
    specialist: false,
  },
  {
    id: "integration",
    label: "Technical integration",
    subtitle: "API, SDK or integration",
    icon: "/contact-support/cs-topic-2.svg",
    specialist: false,
  },
  {
    id: "billing",
    label: "Billing guidance",
    subtitle: "Invoices and charges",
    icon: "/contact-support/cs-topic-3.svg",
    specialist: false,
  },
  {
    id: "general",
    label: "General inquiry",
    subtitle: "Anything else",
    icon: "/contact-support/cs-topic-4.svg",
    specialist: false,
  },
  {
    id: "outage",
    label: "Possible outage",
    subtitle: "Down for everyone?",
    icon: "/contact-support/cs-topic-5.svg",
    specialist: true,
  },
  {
    id: "security",
    label: "Security vulnerability",
    subtitle: "A possible flaw",
    icon: "/contact-support/cs-topic-6.svg",
    specialist: true,
  },
  {
    id: "privacy",
    label: "Privacy-rights request",
    subtitle: "Personal-data rights",
    icon: "/contact-support/cs-topic-7.svg",
    specialist: true,
  },
] as const;

const platforms = [
  "Zoiko AI",
  "ZoikoNex",
  "ZoikoAssure",
  "ZoikoPay",
  "Zoiko Remit",
  "Zoiko Payroll",
  "Zoiko Billing",
  "ZoikoTime",
  "Zoiko Sema",
  "ZoikoVertex",
  "Zoiko Arc",
  "Zoiko Local",
] as const;

export function SupportIntakeSection() {
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [platform, setPlatform] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submittedNote, setSubmittedNote] = useState(false);

  const selectedTopic = topics.find((t) => t.id === selectedTopicId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedNote(true);
  };

  return (
    <section id="support-form" className="w-full bg-[#F4FAF9] py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Left Sidebar (#1809:5224) */}
          <aside className="flex flex-col gap-4">
            {/* Dark Routes Box (#1809:5225) */}
            <div className="rounded-[22px] bg-[#012226] p-6">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                Use a different route for
              </h2>

              <ul className="flex flex-col gap-2 pt-[14px]">
                {sidebarRoutes.map((route) => (
                  <li key={route.title}>
                    <Link
                      href={route.href}
                      className="flex items-center gap-3 rounded-[12px] bg-white/[0.05] p-3 transition hover:bg-white/[0.1]"
                    >
                      <Image
                        src={route.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-white">
                          {route.title}
                        </p>
                        <p className="font-[family-name:var(--font-poppins)] text-[12px] leading-[19.8px] text-[#A9C4C2]">
                          {route.subtitle}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* White Never Include Card (#1809:5273) */}
            <div className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px]">
              <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#0B1F22]">
                Never include
              </h2>

              <ul className="flex flex-col gap-2 pt-3">
                {neverIncludeItems.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <Image
                      src="/contact-support/cs-never-icon.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="mt-[3px] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Photo Notice Card (#1809:5303) */}
            <div
              className="relative h-[225px] overflow-hidden rounded-[22px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/contact-support/cs-sidebar-photo.webp"
                alt="Support specialist at work"
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 40%, rgba(0, 20, 21, 0.85) 100%)",
                }}
              />
              <p className="absolute bottom-3 left-[14px] right-[14px] z-10 font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-white">
                No response time, live chat or phone line is promised here.
              </p>
            </div>
          </aside>

          {/* Right Multi-Step Support Form (#1809:5309) */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-[22px]">
            {/* Step 1: Choose a topic (#1809:5310) */}
            <div className="rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white p-6 sm:p-[30px]">
              <div className="flex items-center gap-4">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#012226] font-[family-name:var(--font-poppins)] text-[17px] font-bold text-[#2FE0C8]">
                  1
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                    Choose a topic
                  </h2>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    Some topics go to a specialist route instead.
                  </p>
                </div>
              </div>

              <fieldset className="pt-5">
                <legend className="sr-only">Support topic</legend>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {topics.map((topic) => {
                    const isSelected = selectedTopicId === topic.id;
                    return (
                      <label
                        key={topic.id}
                        className={`flex min-h-[171px] cursor-pointer flex-col gap-[10px] rounded-[18px] border-[0.8px] px-4 py-[18px] transition ${
                          isSelected
                            ? "border-[#1E6E73] bg-[#EEFAF8] ring-1 ring-[#1E6E73]"
                            : "border-[#D5E8E6] bg-white hover:border-[#A8DDD6]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="support-topic"
                          value={topic.id}
                          checked={isSelected}
                          onChange={() => {
                            setSelectedTopicId(topic.id);
                            setSubmittedNote(false);
                          }}
                          className="sr-only"
                        />
                        <span
                          className={`grid h-[44px] w-[44px] place-items-center rounded-[12px] ${
                            topic.specialist ? "bg-[#FDECE8]" : "bg-[#DDF4F2]"
                          }`}
                        >
                          <Image
                            src={topic.icon}
                            alt=""
                            width={20}
                            height={20}
                            aria-hidden="true"
                          />
                        </span>
                        <span className="font-[family-name:var(--font-poppins)] text-[15px] font-bold leading-[24.75px] text-[#0B1F22]">
                          {topic.label}
                        </span>
                        <span className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                          {topic.subtitle}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            {/* Step 2: About you (#1809:5396) */}
            <div className="rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white p-6 sm:p-[30px]">
              <div className="flex items-center gap-4">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#012226] font-[family-name:var(--font-poppins)] text-[17px] font-bold text-[#2FE0C8]">
                  2
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                    About you
                  </h2>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    So we can reply.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cs-full-name"
                    className="block pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Full name
                  </label>
                  <input
                    id="cs-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-[50px] w-full rounded-t-[10px] border-b-[1.6px] border-[#C9DEDB] bg-[#F4FAF9] px-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] outline-none transition focus:border-[#1E6E73]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cs-reply-email"
                    className="block pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Reply email
                  </label>
                  <input
                    id="cs-reply-email"
                    type="email"
                    value={replyEmail}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    className="h-[50px] w-full rounded-t-[10px] border-b-[1.6px] border-[#C9DEDB] bg-[#F4FAF9] px-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] outline-none transition focus:border-[#1E6E73]"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Your issue (#1809:5420) */}
            <div className="rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white p-6 sm:p-[30px]">
              <div className="flex items-center gap-4">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#012226] font-[family-name:var(--font-poppins)] text-[17px] font-bold text-[#2FE0C8]">
                  3
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                    Your issue
                  </h2>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    Required fields are marked by their labels; optional ones
                    say so.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="cs-platform"
                    className="block pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Platform
                  </label>
                  <div className="relative">
                    <select
                      id="cs-platform"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      className="h-[50px] w-full appearance-none rounded-t-[10px] border-b-[1.6px] border-[#C9DEDB] bg-[#F4FAF9] pl-[18px] pr-10 font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] outline-none transition focus:border-[#1E6E73]"
                    >
                      <option value="">Select…</option>
                      {platforms.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">
                      <Image
                        src="/contact-support/cs-select-chevron.svg"
                        alt=""
                        width={10}
                        height={6}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cs-subject"
                    className="block pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Subject
                  </label>
                  <input
                    id="cs-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="h-[50px] w-full rounded-t-[10px] border-b-[1.6px] border-[#C9DEDB] bg-[#F4FAF9] px-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] outline-none transition focus:border-[#1E6E73]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cs-description"
                    className="block pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Description
                  </label>
                  <textarea
                    id="cs-description"
                    maxLength={5000}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="h-[150px] w-full resize-y rounded-t-[10px] border-b-[1.6px] border-[#C9DEDB] bg-[#F4FAF9] p-4 font-[family-name:var(--font-poppins)] text-[15px] text-[#0B1F22] outline-none transition focus:border-[#1E6E73]"
                  />
                  <div className="flex flex-col justify-between gap-1 pt-[6px] font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    <p>
                      What you expected, what happened, and steps to reproduce.
                    </p>
                    <p>{description.length.toLocaleString()} / 5,000</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-[12px] bg-[#F4FAF9] p-[14px] sm:col-span-2">
                  <Image
                    src="/contact-support/cs-attach-info.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    Attachments aren’t enabled for this route yet.
                  </span>
                </div>
              </div>
            </div>

            {/* Step 4: Review & submit (#1809:5466) */}
            <div className="rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white p-6 sm:p-[30px]">
              <div className="flex items-center gap-4">
                <span className="grid h-[44px] w-[44px] shrink-0 place-items-center rounded-[14px] bg-[#012226] font-[family-name:var(--font-poppins)] text-[17px] font-bold text-[#2FE0C8]">
                  4
                </span>
                <div>
                  <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                    Review &amp; submit
                  </h2>
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                    A live preview of your request.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 items-start gap-6 pt-5 lg:grid-cols-[minmax(0,1fr)_280px]">
                {/* Left Submission Column */}
                <div>
                  <label className="flex cursor-pointer items-start gap-3 pt-[18px]">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 h-[15px] w-[15px] shrink-0 rounded-[2px] border border-[#767676] accent-[#1E6E73]"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                      We use the information you provide to review and respond
                      to your request. I’ve read the{" "}
                      <Link
                        href="/privacy-policy"
                        className="font-semibold text-[#1E6E73] hover:underline"
                      >
                        Privacy Notice
                      </Link>
                      .
                    </span>
                  </label>

                  <div className="pt-[18px]">
                    <button
                      type="submit"
                      className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#17585C]"
                    >
                      <span>Submit support request</span>
                      <Image
                        src="/contact-support/cs-arrow-right-17.svg"
                        alt=""
                        width={17}
                        height={17}
                        aria-hidden="true"
                      />
                    </button>

                    <p className="pt-3 font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#51666A]">
                      Marketing consent is never pre-checked or requested here.
                    </p>

                    {submittedNote && (
                      <p className="pt-3 font-[family-name:var(--font-poppins)] text-[13.5px] font-medium text-[#1E6E73]">
                        Submission is temporarily unavailable; nothing you
                        entered was sent.
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Request Preview Ticket Card (#1809:5498) */}
                <div
                  className="relative overflow-hidden rounded-[18px] px-[22px] pb-[18px] pt-[22px]"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  {/* Ticket Notches (#1809:5499, #1809:5528) */}
                  <span
                    className="pointer-events-none absolute -left-3 top-[140px] h-6 w-6 rounded-full bg-white"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute -right-3 top-[140px] h-6 w-6 rounded-full bg-white"
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7FF0DD]">
                      REQUEST PREVIEW
                    </span>
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7FF0DD]">
                      DRAFT
                    </span>
                  </div>

                  <p className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold text-white">
                    {subject.trim() || "Your subject will appear here"}
                  </p>

                  <dl className="mt-[22px] flex flex-col gap-[6px] border-t-[0.8px] border-dashed border-[#7FF0DD]/35 pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#8FB0AD]">
                        Topic
                      </dt>
                      <dd className="text-right font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-white">
                        {selectedTopic?.label || "Choose a topic"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#8FB0AD]">
                        Platform
                      </dt>
                      <dd className="text-right font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-white">
                        {platform || "—"}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#8FB0AD]">
                        Reply to
                      </dt>
                      <dd className="truncate text-right font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-white">
                        {replyEmail.trim() || "—"}
                      </dd>
                    </div>
                  </dl>

                  <p className="pt-3 font-mono text-[12px] text-[#F2C978]">
                    Reference: issued only after a request is saved
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
