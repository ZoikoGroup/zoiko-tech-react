"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";

const relatedPages = [
  {
    label: "Leadership & Governance",
    href: "/leadership-and-governance",
    icon: "/sustainability/icon-nav-governance.svg",
  },
  {
    label: "Technology Strategy",
    href: "/technology-strategy",
    icon: "/sustainability/icon-nav-strategy.svg",
  },
  {
    label: "Careers",
    href: "/careers",
    icon: "/sustainability/icon-nav-careers.svg",
  },
  {
    label: "Partners",
    href: "/partners",
    icon: "/sustainability/icon-nav-partners.svg",
  },
  {
    label: "Trust Center",
    href: "/trust-center",
    icon: "/sustainability/icon-nav-trust.svg",
  },
  {
    label: "Newsroom",
    href: "/media-center",
    icon: "/sustainability/icon-nav-newsroom.svg",
  },
] as const;

export function QuestionsAndCtaSection() {
  const [topic, setTopic] = useState("");
  const [question, setQuestion] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [updatesOptIn, setUpdatesOptIn] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!topic || !question.trim() || !name.trim() || !email.trim()) {
      setErrorMsg("Please choose a topic and complete your question, name, and email.");
      return;
    }
    setErrorMsg("");
    setSubmitted(true);
  };

  return (
    <>
      {/* Questions section (#1588:8502) */}
      <section
        id="questions"
        className="w-full scroll-mt-24 bg-[#EEFAF8] px-5 py-[50px] sm:px-8 lg:px-[100px]"
      >
        <div className="mx-auto flex max-w-[1240px] flex-col gap-[9px] lg:px-[32px]">
          <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
            Questions
          </span>

          <h2 className="max-w-[760px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[38px] lg:text-[44px]">
            Route your question to the right place
          </h2>

          <div className="grid grid-cols-1 items-start gap-8 pt-[25px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[40px]">
            {/* Left routing cards */}
            <div className="flex flex-col gap-[14px]">
              <Link
                href="/media-center"
                className="flex min-h-[207px] flex-col gap-[9px] rounded-[18px] border border-[#D5E8E6] bg-white p-[22px] transition-colors hover:border-[#2FA897]"
              >
                <Image
                  src="/sustainability/icon-question-media.svg"
                  alt=""
                  width={28}
                  height={28}
                />
                <h3 className="font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
                  Media
                </h3>
                <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                  Press and announcements.
                </p>
                <span className="mt-auto pt-[18px] font-poppins text-[14px] font-semibold leading-[1.65] text-[#1E6E73]">
                  Newsroom →
                </span>
              </Link>

              <Link
                href="/trust-center"
                className="flex min-h-[208px] flex-col gap-[9px] rounded-[18px] border border-[#D5E8E6] bg-white p-[22px] transition-colors hover:border-[#2FA897]"
              >
                <Image
                  src="/sustainability/icon-question-ethics.svg"
                  alt=""
                  width={28}
                  height={28}
                />
                <h3 className="font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
                  Ethics concerns
                </h3>
                <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                  Use the confidential channel listed in the Trust Center — not
                  <br className="hidden sm:inline" /> this form.
                </p>
                <span className="mt-auto pt-[8px] font-poppins text-[14px] font-semibold leading-[1.65] text-[#1E6E73]">
                  Trust Center →
                </span>
              </Link>

              <Link
                href="/contact-us"
                className="flex min-h-[207px] flex-col gap-[9px] rounded-[18px] border border-[#D5E8E6] bg-white p-[22px] transition-colors hover:border-[#2FA897]"
              >
                <Image
                  src="/sustainability/icon-question-sales.svg"
                  alt=""
                  width={28}
                  height={28}
                />
                <h3 className="font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
                  Sales
                </h3>
                <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                  Products and solutions.
                </p>
                <span className="mt-auto pt-[18px] font-poppins text-[14px] font-semibold leading-[1.65] text-[#1E6E73]">
                  Contact Sales →
                </span>
              </Link>
            </div>

            {/* Right sustainability enquiry form (#1588:8543) */}
            <form
              onSubmit={handleSubmit}
              className="flex flex-col rounded-[26px] border border-[#D5E8E6] bg-white p-[24px] shadow-[0px_30px_70px_0px_rgba(1,34,38,0.1)] sm:p-[34px]"
              noValidate
            >
              <h3 className="font-plus-jakarta text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226]">
                Sustainability enquiry
              </h3>
              <p className="pt-[5px] font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                Questions about this page, our approach or a published document.
                We collect only
                <br className="hidden sm:inline" /> what we need to reply.
              </p>

              {/* Topic */}
              <div className="flex flex-col gap-[6px] pt-[17px]">
                <label
                  htmlFor="sustainability-topic"
                  className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                >
                  Topic
                </label>
                <select
                  id="sustainability-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-[46px] w-full appearance-none rounded-[12px] border border-[#D5E8E6] bg-white pl-[18px] pr-[30px] font-poppins text-[15px] font-medium leading-[21px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                >
                  <option value="">Choose a topic</option>
                  <option value="approach">Governance &amp; Approach</option>
                  <option value="climate">Climate &amp; Environment</option>
                  <option value="people">People &amp; Workplace</option>
                  <option value="methodology">
                    Methodology &amp; Indicators
                  </option>
                  <option value="reports">Reports &amp; Policies</option>
                </select>
              </div>

              {/* Question */}
              <div className="flex flex-col gap-[6px] pt-[13px]">
                <label
                  htmlFor="sustainability-question"
                  className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                >
                  Your question
                </label>
                <textarea
                  id="sustainability-question"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  rows={4}
                  className="h-[100px] w-full resize-y rounded-[12px] border border-[#D5E8E6] bg-white px-[18px] py-[12px] font-poppins text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                />
                <p className="pt-[2px] font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                  Please don’t include personal or confidential information.
                </p>
              </div>

              {/* Name & Email */}
              <div className="grid grid-cols-1 gap-[14px] pt-[14px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="sustainability-name"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Name
                  </label>
                  <input
                    id="sustainability-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[16px] font-poppins text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="sustainability-email"
                    className="font-poppins text-[14px] font-semibold leading-[1.65] text-[#0B1F22]"
                  >
                    Email
                  </label>
                  <input
                    id="sustainability-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-[48px] w-full rounded-[12px] border border-[#D5E8E6] bg-white px-[16px] font-poppins text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                </div>
              </div>

              {/* Opt-in checkbox */}
              <label className="flex cursor-pointer items-start gap-[12px] py-[12px]">
                <input
                  type="checkbox"
                  checked={updatesOptIn}
                  onChange={(e) => setUpdatesOptIn(e.target.checked)}
                  className="mt-[2px] h-[20px] w-[18.25px] shrink-0 rounded-[2.5px] border border-[#767676] accent-[#1E6E73]"
                />
                <span className="font-poppins text-[14.5px] font-semibold leading-[23.93px] text-[#0B1F22]">
                  Send me occasional sustainability updates (optional — not
                  needed to get
                  <br className="hidden sm:inline" /> a reply).
                </span>
              </label>

              {errorMsg && (
                <p className="pb-2 font-poppins text-[13px] font-medium text-[#8A5A07]">
                  {errorMsg}
                </p>
              )}

              {submitted && (
                <div className="mb-3 rounded-[12px] border border-[#2FA897] bg-[#EEFAF8] px-[16px] py-[12px] font-poppins text-[13.5px] text-[#012226]">
                  Thank you — your sustainability enquiry has been recorded. We
                  will reply to {email}.
                </div>
              )}

              {/* Submit + Privacy */}
              <div className="flex flex-wrap items-center gap-[14px] pt-[6px]">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
                >
                  <span>Send question</span>
                  <Image
                    src="/sustainability/icon-send-white.svg"
                    alt=""
                    width={17}
                    height={17}
                  />
                </button>

                <p className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                  Read our{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-[#1E6E73] hover:underline"
                  >
                    privacy notice
                  </Link>
                  .
                </p>
              </div>
            </form>
          </div>

          {/* Related pages pills (#1588:8586) */}
          <nav
            aria-label="Related pages"
            className="flex flex-wrap items-center gap-[10px] pt-[19px]"
          >
            {relatedPages.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex h-[43px] items-center gap-[8px] rounded-full bg-[#012226] pl-[16px] pr-[18px] font-poppins text-[14px] font-medium leading-[1.65] text-white transition-colors hover:bg-[#063235]"
              >
                <Image src={item.icon} alt="" width={15} height={15} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Closing CTA section (#1588:8623) */}
      <section className="relative flex min-h-[276px] w-full items-center overflow-hidden bg-[#03201F] px-5 py-[50px] sm:px-8 lg:px-[100px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/sustainability/cta-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0, 20, 21, 0.6) 0%, rgba(0, 20, 21, 0.9) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center gap-[14px] text-center lg:px-[32px]">
          <h2 className="max-w-[820px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[50px]">
            Evidence first. Every time.
          </h2>
          <p className="max-w-[560px] font-poppins text-[16px] font-normal leading-[28px] text-[#C4D9D7] sm:text-[17px]">
            Check back for approved reports, or ask us about our approach.
          </p>

          <div className="flex flex-wrap items-stretch justify-center gap-[14px] pt-[14px]">
            <a
              href="#how-we-measure"
              className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#49ebd4]"
            >
              <span>How we measure</span>
              <Image
                src="/sustainability/icon-arrow-down-dark.svg"
                alt=""
                width={17}
                height={17}
              />
            </a>

            <Link
              href="/contact-us"
              className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-white/80 px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
