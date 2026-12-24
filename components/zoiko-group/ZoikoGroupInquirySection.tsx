"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";

const TOPICS = ["Contracting", "Partnership", "Media", "Something else"];

const BULLETS = [
  {
    text: "Routed to the right entity",
    icon: "/zoiko-group/icon-bullet-1.svg",
  },
  {
    text: "No confidential documents",
    icon: "/zoiko-group/icon-bullet-2.svg",
  },
  {
    text: "No response time is promised",
    icon: "/zoiko-group/icon-bullet-3.svg",
  },
];

const RELATED_CARDS = [
  {
    eyebrow: "Company",
    title: "Company",
    desc: "About Zoiko Tech.",
    href: "/company",
    image: "/zoiko-group/mission-values.webp",
  },
  {
    eyebrow: "Company",
    title: "Global Presence",
    desc: "Where we operate.",
    href: "/global-presence",
    image: "/zoiko-group/related-global-presence.webp",
  },
  {
    eyebrow: "Technology",
    title: "Platform Ecosystem",
    desc: "How platforms connect.",
    href: "/platform-ecosystem",
    image: "/zoiko-group/mission-engineering.webp",
  },
  {
    eyebrow: "Company",
    title: "Careers",
    desc: "Work at Zoiko Tech.",
    href: "/careers",
    image: "/zoiko-group/contact-careers.webp",
  },
];

export function ZoikoGroupInquirySection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="w-full py-20 lg:py-[96px]"
      style={{
        background: "linear-gradient(180deg, #F4FCFB 0%, #E9F8F5 100%)",
      }}
    >
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Corporate Inquiry Split Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#D5E8E6] bg-white shadow-[0_24px_60px_rgba(1,34,38,0.06)] lg:grid-cols-[549.75fr_826.25fr]">
          {/* Left Dark Info Column */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#012226] p-8 sm:p-10">
            <Image
              src="/zoiko-group/strip-group.webp"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 550px"
              className="pointer-events-none select-none object-cover opacity-20"
            />
            <div className="relative z-10">
              <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                Talk to us
              </p>
              <h2 className="mt-2.5 font-[family-name:var(--font-plus-jakarta)] text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px]">
                Corporate inquiry
              </h2>
              <p className="mt-4 max-w-[470px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#C4D9D7]">
                Not sure which entity to contact? Tell us what you need and
                we’ll route it.
              </p>

              <ul className="mt-7 space-y-2.5">
                {BULLETS.map((bullet) => (
                  <li key={bullet.text} className="flex items-center gap-3">
                    <Image
                      src={bullet.icon}
                      alt=""
                      width={17}
                      height={17}
                      className="h-[17px] w-[17px] shrink-0"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                      {bullet.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="p-8 sm:p-10">
            {submitted ? (
              <div className="flex h-full min-h-[340px] flex-col items-start justify-center">
                <span className="inline-flex rounded-full bg-[#E6F6F3] px-3 py-1 font-[family-name:var(--font-poppins)] text-[12px] font-semibold text-[#17585C]">
                  Inquiry noted
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold text-[#0B1F22]">
                  Thanks for reaching out
                </h3>
                <p className="mt-2 max-w-[480px] font-[family-name:var(--font-poppins)] text-[15px] leading-[24.75px] text-[#51666A]">
                  Your inquiry regarding{" "}
                  <strong className="font-semibold text-[#0B1F22]">
                    {selectedTopic}
                  </strong>{" "}
                  has been recorded for routing to the appropriate entity.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-[10px] border border-[#D5E8E6] px-5 py-2.5 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#1E6E73] transition hover:bg-[#F4FCFB]"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Topic Selector */}
                <div>
                  <label className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1F22]">
                    What would you like to discuss?
                  </label>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`h-[40px] rounded-full border px-[16px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal transition ${
                            active
                              ? "border-[#1E6E73] bg-[#E6F6F3] text-[#17585C]"
                              : "border-[#D5E8E6] bg-white text-[#0B1F22] hover:border-[#A8DDD6]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Name / Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="zg-name"
                      className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1F22]"
                    >
                      Name
                    </label>
                    <input
                      id="zg-name"
                      name="name"
                      type="text"
                      required
                      className="mt-1.5 h-[44px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3.5 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="zg-email"
                      className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1F22]"
                    >
                      Work email
                    </label>
                    <input
                      id="zg-email"
                      name="email"
                      type="email"
                      required
                      className="mt-1.5 h-[44px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3.5 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                    />
                  </div>
                </div>

                {/* Organization */}
                <div>
                  <label
                    htmlFor="zg-org"
                    className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1F22]"
                  >
                    Organization
                  </label>
                  <input
                    id="zg-org"
                    name="organization"
                    type="text"
                    className="mt-1.5 h-[44px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3.5 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="zg-message"
                    className="block font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#0B1F22]"
                  >
                    Message
                  </label>
                  <textarea
                    id="zg-message"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 h-[120px] w-full resize-none rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3.5 py-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                  <div className="mt-1.5 space-y-1 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[1.4] text-[#51666A]">
                    <p>Please don’t include confidential documents or personal data.</p>
                    <p>{message.length.toLocaleString()} / 2,000</p>
                  </div>
                </div>

                {/* Privacy Checkbox */}
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 h-[20px] w-[20px] shrink-0 rounded-[2px] border border-[#767676] accent-[#1E6E73]"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                    I’ve read the{" "}
                    <Link
                      href="/privacy"
                      className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
                    >
                      privacy notice
                    </Link>{" "}
                    and understand how my details would be used to respond.
                  </span>
                </label>

                {/* Submit Button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:brightness-105"
                  >
                    <span>Send inquiry</span>
                    <Image
                      src="/zoiko-group/icon-send-arrow.svg"
                      alt=""
                      width={17}
                      height={17}
                      className="h-[17px] w-[17px]"
                    />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Related Section */}
        <div className="pt-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Related
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1F22] sm:text-[42px]">
                Keep exploring
              </h2>
            </div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A] lg:pb-1">
              Company and ecosystem pages.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[44px] lg:grid-cols-4">
            {RELATED_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative h-[230px] overflow-hidden rounded-[22px] bg-[#012226]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 332px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.15) 10%, rgba(0, 20, 21, 0.92) 100%)",
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[1.2] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-poppins)] text-[13.5px] font-normal text-[#C4D9D7]">
                    {card.desc}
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
