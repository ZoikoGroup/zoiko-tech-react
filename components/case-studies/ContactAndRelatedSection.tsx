"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, FormEvent } from "react";

const TOPICS = [
  "A similar challenge",
  "Being featured",
  "Something else",
] as const;

const BULLETS = [
  "Challenge-led conversation",
  "No confidential data",
  "No response time is promised",
] as const;

const RELATED_PAGES = [
  {
    eyebrow: "SOLUTIONS",
    title: "Technology & SaaS",
    subtitle: "Software solutions.",
    image: "/case-studies/related-saas.webp",
    href: "/technology-saas",
  },
  {
    eyebrow: "SOLUTIONS",
    title: "Business Operations",
    subtitle: "Workflows and governance.",
    image: "/case-studies/related-operations.webp",
    href: "/business-operations",
  },
  {
    eyebrow: "SOLUTIONS",
    title: "Customer & Local Commerce",
    subtitle: "Local journeys.",
    image: "/case-studies/hero-specimen-top.webp",
    href: "/customer-and-local-commerce",
  },
  {
    eyebrow: "RESOURCES",
    title: "Resources",
    subtitle: "Guides and insights.",
    image: "/case-studies/related-resources.webp",
    href: "/guides-reports",
  },
] as const;

export function ContactAndRelatedSection() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "A similar challenge",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !agreed) return;
    setSubmitted(true);
  };

  return (
    <section id="talk-to-us" className="bg-white py-[50px] scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Top Split Card */}
        <div className="rounded-[28px] border border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,550fr)_minmax(0,825fr)]">
          {/* Left Dark Info Panel */}
          <div className="bg-[#012226] relative p-8 sm:p-10 overflow-hidden flex flex-col justify-between">
            <Image
              src="/case-studies/talk-bg.webp"
              alt=""
              fill
              className="object-cover object-center opacity-20 pointer-events-none"
              sizes="(max-width: 1024px) 100vw, 550px"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(1,34,38,0.72) 0%, rgba(1,34,38,0.92) 100%)",
              }}
            />

            <div className="relative z-10">
              <p
                className="font-poppins text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#2FE0C8] mb-3"
                style={{ color: "#2FE0C8" }}
              >
                Talk to us
              </p>
              <h2 className="font-plus-jakarta text-white font-bold text-[32px] leading-[1.12] tracking-[-0.025em] mb-4">
                Discuss a similar challenge
              </h2>
              <p
                className="font-poppins text-[16px] leading-[1.65] text-[#C4D9D7] mb-7"
                style={{ color: "#C4D9D7" }}
              >
                Tell us what you’re working on. We’ll route your inquiry to the
                right team — without promising equivalent outcomes.
              </p>

              <ul className="space-y-2.5">
                {BULLETS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Image
                      src="/case-studies/icon-talk-check.svg"
                      alt=""
                      width={17}
                      height={17}
                      className="shrink-0"
                    />
                    <span
                      className="font-poppins text-[14px] leading-[1.65] text-[#C4D9D7]"
                      style={{ color: "#C4D9D7" }}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-7 sm:p-9 bg-white">
            {submitted ? (
              <div className="h-full min-h-[420px] flex flex-col items-start justify-center">
                <div className="w-11 h-11 rounded-full bg-[#E6F7F5] border border-[#BDE5DF] flex items-center justify-center mb-4">
                  <Image
                    src="/case-studies/icon-outcome-check.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </div>
                <h3 className="font-plus-jakarta text-[24px] font-bold text-[#012226] mb-2">
                  Inquiry recorded
                </h3>
                <p className="font-poppins text-[15px] leading-[1.65] text-[#51666A] max-w-[480px] mb-6">
                  Thank you, {name}. Your case study inquiry has been prepared
                  for routing ({selectedTopics.join(", ") || "General"}). No
                  response time is promised.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setOrganization("");
                    setMessage("");
                    setAgreed(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#C9DEDB] px-5 py-2.5 text-[14px] font-semibold text-[#0B1F22] hover:bg-[#F4FCFB] transition-colors"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Topic Pills */}
                <fieldset>
                  <legend className="font-poppins text-[14px] font-semibold text-[#0B1F22] mb-2">
                    What would you like to discuss?
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleTopic(topic)}
                          className={`h-[40px] rounded-full px-3.5 text-[13.5px] border transition-colors ${
                            active
                              ? "bg-[#1E6E73] border-[#1E6E73] text-white font-semibold"
                              : "bg-white border-[#D5E8E6] text-[#0B1F22] hover:border-[#9FD4CD]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Name & Work Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <div>
                    <label
                      htmlFor="cs-name"
                      className="block font-poppins text-[14px] font-semibold text-[#0B1F22] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="cs-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-[48px] rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 text-[14px] text-[#0B1F22] focus:outline-none focus:border-[#1E6E73]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cs-email"
                      className="block font-poppins text-[14px] font-semibold text-[#0B1F22] mb-1.5"
                    >
                      Work email
                    </label>
                    <input
                      id="cs-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-[48px] rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 text-[14px] text-[#0B1F22] focus:outline-none focus:border-[#1E6E73]"
                    />
                  </div>
                </div>

                {/* Organization */}
                <div>
                  <label
                    htmlFor="cs-org"
                    className="block font-poppins text-[14px] font-semibold text-[#0B1F22] mb-1.5"
                  >
                    Organization
                  </label>
                  <input
                    id="cs-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="w-full h-[48px] rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 text-[14px] text-[#0B1F22] focus:outline-none focus:border-[#1E6E73]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="cs-message"
                    className="block font-poppins text-[14px] font-semibold text-[#0B1F22] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="cs-message"
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full h-[120px] rounded-[10px] border border-[#C9DEDB] bg-white px-3.5 py-2.5 text-[14px] text-[#0B1F22] focus:outline-none focus:border-[#1E6E73] resize-y"
                  />
                  <div className="mt-1.5 flex items-center justify-between gap-4 font-poppins text-[12.5px] text-[#51666A]">
                    <span>
                      Do not include confidential business, customer or personal
                      data.
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {message.length.toLocaleString()} / 2,000
                    </span>
                  </div>
                </div>

                {/* Privacy Agreement */}
                <label className="flex items-start gap-3 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 h-5 w-5 rounded-[2px] border-[#767676] text-[#1E6E73] focus:ring-[#1E6E73]"
                  />
                  <span className="font-poppins text-[14px] leading-[1.65] text-[#0B1F22]">
                    I’ve read the{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-[#1E6E73] underline underline-offset-2"
                    >
                      privacy notice
                    </Link>{" "}
                    and understand how my details would be used to respond.
                  </span>
                </label>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] bg-[#1E6E73] hover:bg-[#17585C] px-6 font-poppins text-[15px] font-semibold text-white transition-colors"
                  >
                    <span>Send inquiry</span>
                    <Image
                      src="/case-studies/icon-send-white.svg"
                      alt=""
                      width={17}
                      height={17}
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Related Block */}
        <div className="mt-14">
          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-10">
            <div>
              <p className="font-poppins text-[14px] sm:text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A] mb-2">
                Related
              </p>
              <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                Explore solutions and technology
              </h2>
            </div>
            <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
              Where published stories will connect.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group relative h-[230px] rounded-[22px] overflow-hidden bg-[#012226] p-5 flex flex-col justify-end"
              >
                <Image
                  src={page.image}
                  alt={page.title}
                  fill
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.9) 100%)",
                  }}
                />
                <div className="relative z-10">
                  <p
                    className="font-poppins text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#7FF0DD] mb-1.5"
                    style={{ color: "#7FF0DD" }}
                  >
                    {page.eyebrow}
                  </p>
                  <h3 className="font-plus-jakarta text-white text-[19px] font-bold leading-[1.12] tracking-[-0.025em]">
                    {page.title}
                  </h3>
                  <p
                    className="mt-1 font-poppins text-[13.5px] leading-[1.65] text-[#C4D9D7]"
                    style={{ color: "#C4D9D7" }}
                  >
                    {page.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
