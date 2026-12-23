"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, FormEvent } from "react";

const TOPICS = [
  "Inventory",
  "Risk classification",
  "Evaluation",
  "Oversight",
  "Something else",
] as const;

const BULLETS = [
  "Topic-based routing",
  "No sensitive uploads or model details",
  "No response time is promised",
] as const;

const RELATED_PAGES = [
  {
    eyebrow: "TRUST",
    title: "Responsible AI",
    subtitle: "Principles and oversight.",
    image: "/technology/ai-safety-governance/related-responsible-ai.webp",
    href: "/ai-governance-assurance",
  },
  {
    eyebrow: "TECHNOLOGY",
    title: "Technology",
    subtitle: "Technology overview.",
    image: "/technology/ai-safety-governance/related-technology.webp",
    href: "/technology-strategy",
  },
  {
    eyebrow: "TECHNOLOGY",
    title: "Cloud Infrastructure",
    subtitle: "Architecture evaluation.",
    image: "/technology/ai-safety-governance/related-cloud.webp",
    href: "/cloud-digital-infrastructure",
  },
  {
    eyebrow: "TRUST",
    title: "Security",
    subtitle: "Security information.",
    image: "/technology/ai-safety-governance/related-security.webp",
    href: "/cybersecurity",
  },
] as const;

export function ContactAndRelatedSection() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Inventory",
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
    <section
      id="talk-to-us"
      className="py-[56px] scroll-mt-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Top Split Card */}
        <div className="rounded-[28px] border border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.08)] overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(0,550fr)_minmax(0,825fr)]">
          {/* Left Dark Info Panel */}
          <div className="bg-[#012226] relative p-8 sm:p-10 overflow-hidden flex flex-col justify-between">
            <Image
              src="/technology/ai-safety-governance/strip-accountable.webp"
              alt=""
              fill
              className="object-cover object-center opacity-20 pointer-events-none"
              sizes="(max-width: 1024px) 100vw, 550px"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(1,34,38,0.72) 0%, rgba(1,34,38,0.92) 100%)",
              }}
            />

            <div className="relative z-10">
              <p
                className="text-[12px] font-bold tracking-[1.4px] uppercase text-[#2FE0C8] mb-3"
                style={{ color: "#2FE0C8" }}
              >
                TALK TO US
              </p>
              <h2 className="text-white font-bold text-[32px] leading-[1.15] tracking-[-0.5px] mb-4">
                Discuss AI governance
              </h2>
              <p
                className="text-[15px] leading-[1.65] text-[#C4D9D7] mb-8"
                style={{ color: "#C4D9D7" }}
              >
                Tell us where you are on the journey. We’ll route your inquiry
                to the right team.
              </p>

              <ul className="space-y-4">
                {BULLETS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Image
                      src="/technology/ai-safety-governance/icon-talk-bullet.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    <span
                      className="text-[14px] text-[#E2F0EF]"
                      style={{ color: "#E2F0EF" }}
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
                    src="/technology/ai-safety-governance/icon-scope-check.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </div>
                <h3 className="text-[24px] font-bold text-[#012226] mb-2">
                  Inquiry recorded
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#456063] max-w-[480px] mb-6">
                  Thank you, {name}. Your governance inquiry has been prepared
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
                  className="inline-flex items-center gap-2 rounded-[10px] border border-[#C6DFDC] px-5 py-2.5 text-[14px] font-semibold text-[#012226] hover:bg-[#F4FCFB] transition-colors"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Topic selector */}
                <div>
                  <label className="block text-[14px] font-semibold text-[#012226] mb-2.5">
                    What would you like to discuss?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleTopic(topic)}
                          className={`rounded-full px-4 py-2 text-[13px] font-medium border transition-colors ${
                            active
                              ? "bg-[#1E6E73] border-[#1E6E73] text-white"
                              : "bg-[#F4FCFB] border-[#D5E8E6] text-[#29474A] hover:border-[#9FD4CD]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name & Work Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="gov-name"
                      className="block text-[13px] font-semibold text-[#012226] mb-1.5"
                    >
                      Name <span className="text-[#0F848A]">*</span>
                    </label>
                    <input
                      id="gov-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-[10px] border border-[#CFE4E2] bg-[#FAFDFD] px-3.5 py-2.5 text-[14px] text-[#012226] placeholder:text-[#7E989A] focus:outline-none focus:border-[#1E6E73]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gov-email"
                      className="block text-[13px] font-semibold text-[#012226] mb-1.5"
                    >
                      Work email <span className="text-[#0F848A]">*</span>
                    </label>
                    <input
                      id="gov-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-[10px] border border-[#CFE4E2] bg-[#FAFDFD] px-3.5 py-2.5 text-[14px] text-[#012226] placeholder:text-[#7E989A] focus:outline-none focus:border-[#1E6E73]"
                    />
                  </div>
                </div>

                {/* Organization */}
                <div>
                  <label
                    htmlFor="gov-org"
                    className="block text-[13px] font-semibold text-[#012226] mb-1.5"
                  >
                    Organization{" "}
                    <span className="font-normal text-[#6C8689]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="gov-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or team name"
                    className="w-full rounded-[10px] border border-[#CFE4E2] bg-[#FAFDFD] px-3.5 py-2.5 text-[14px] text-[#012226] placeholder:text-[#7E989A] focus:outline-none focus:border-[#1E6E73]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="gov-message"
                    className="block text-[13px] font-semibold text-[#012226] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="gov-message"
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your AI governance context or question..."
                    className="w-full rounded-[10px] border border-[#CFE4E2] bg-[#FAFDFD] px-3.5 py-2.5 text-[14px] text-[#012226] placeholder:text-[#7E989A] focus:outline-none focus:border-[#1E6E73] resize-y"
                  />
                  <div className="flex items-center justify-between gap-4 mt-1.5 text-[12px] text-[#637F82]">
                    <span>
                      Don’t include confidential model details, credentials or
                      personal data.
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {message.length.toLocaleString()} / 2,000
                    </span>
                  </div>
                </div>

                {/* Privacy Agreement */}
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#B7D6D3] text-[#1E6E73] focus:ring-[#1E6E73]"
                  />
                  <span className="text-[13px] leading-[1.55] text-[#456063]">
                    I’ve read the{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-[#0F848A] underline underline-offset-2"
                    >
                      privacy notice
                    </Link>{" "}
                    and understand how my details would be used to respond.
                  </span>
                </label>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-[12px] bg-[#1E6E73] hover:bg-[#17585C] text-white font-semibold text-[15px] px-6 py-3 transition-colors"
                >
                  <span>Send inquiry</span>
                  <Image
                    src="/technology/ai-safety-governance/icon-send-white.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Related Block */}
        <div className="mt-14">
          <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-8">
            <div>
              <p className="font-poppins text-[14px] sm:text-[17px] font-semibold tracking-[0.18em] uppercase text-[#51666A] mb-1.5">
                Related
              </p>
              <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                Explore related pages
              </h2>
            </div>
            <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
              Responsible AI, technology and security.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group relative h-[230px] rounded-[20px] overflow-hidden bg-[#012226] p-6 flex flex-col justify-end"
              >
                <Image
                  src={page.image}
                  alt={page.title}
                  fill
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,20,21,0.18) 0%, rgba(0,20,21,0.88) 100%)",
                  }}
                />
                <div className="relative z-10">
                  <p
                    className="text-[11px] font-bold tracking-[1.2px] uppercase text-[#2FE0C8] mb-1.5"
                    style={{ color: "#2FE0C8" }}
                  >
                    {page.eyebrow}
                  </p>
                  <h3 className="text-white text-[20px] font-bold leading-[1.2] mb-1">
                    {page.title}
                  </h3>
                  <p
                    className="text-[13px] text-[#C4D9D7]"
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
