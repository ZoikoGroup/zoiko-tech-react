"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "How do the platforms work together?",
    answer:
      "The architecture model shows how the ecosystem is organized. Specific integrations between platforms are confirmed on Integrations.",
  },
  {
    question: "What do Live and Beta mean?",
    answer:
      "Live is generally available, Beta is early access. Every platform currently shows “Status not confirmed” until verified.",
  },
  {
    question: "Which integrations are available?",
    answer: "See Integrations for verified listings.",
  },
  {
    question: "How much does a platform cost?",
    answer: "Pricing isn’t published on this page.",
  },
  {
    question: "Can I get a demo?",
    answer:
      "Talk to an expert using the form below; no demo availability is promised.",
  },
];

const TOPICS = [
  "Financial Stack",
  "Operations",
  "Communications",
  "Infrastructure",
  "Something else",
] as const;

const BULLETS = [
  "Platform or goal context",
  "No credentials or confidential data",
  "No response time is promised",
];

const RELATED_CARDS = [
  {
    eyebrow: "Technology",
    title: "Technology",
    description: "Technology overview.",
    href: "/technology",
    image: "/platform-ecosystem/related-technology.webp",
  },
  {
    eyebrow: "Solutions",
    title: "Solutions",
    description: "Five solution areas.",
    href: "/solutions",
    image: "/platform-ecosystem/related-solutions.webp",
  },
  {
    eyebrow: "Developers",
    title: "Integrations",
    description: "Verified catalog.",
    href: "/integrations",
    image: "/platform-ecosystem/related-integrations.webp",
  },
  {
    eyebrow: "Company",
    title: "Zoiko Group",
    description: "Corporate context.",
    href: "/company",
    image: "/platform-ecosystem/related-zoiko-group.webp",
  },
];

export default function EcosystemFaqTalkRelatedSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [topic, setTopic] = useState<string>("Financial Stack");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitted(true);
  };

  return (
    <>
      <section id="faq" className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                FAQ
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                Ecosystem questions
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Clear answers, including what isn’t confirmed.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] xl:grid-cols-[564.40px_763.60px] xl:gap-[48px]">
            <div className="relative h-[420px] w-full overflow-hidden rounded-[24px] bg-[#012226] lg:h-[705.5px]">
              <Image
                src="/platform-ecosystem/faq-photo.webp"
                alt="One ecosystem, clearly mapped"
                fill
                sizes="(max-width: 1024px) 100vw, 565px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.85) 100%)",
                }}
              />
              <div className="absolute bottom-[22px] left-[22px] right-[22px]">
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-semibold leading-[26.6px] text-white">
                  One ecosystem, clearly mapped.
                </p>
                <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-medium text-[#C4D9D7]">
                  Platforms, layers and honest labels.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[12px]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`rounded-[16px] border-[0.8px] bg-white transition-all ${
                      isOpen
                        ? "border-[#A8DDD6] shadow-[0_18px_40px_0_rgba(1,34,38,0.08)]"
                        : "border-[#D5E8E6]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-[22px] py-[20px] text-left"
                    >
                      <span className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-semibold text-[#0B1F22]">
                        {item.question}
                      </span>
                      <Image
                        src="/platform-ecosystem/icon-chevron-down.svg"
                        alt=""
                        width={20}
                        height={20}
                        className={`h-[20px] w-[20px] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-[22px] pb-[20px]">
                        <p className="font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#51666A]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="discuss"
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.08)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:grid-cols-[549.75px_824.65px]">
            <div className="relative min-h-[320px] overflow-hidden bg-[#012226] p-8 sm:p-[40px] lg:min-h-[656.75px]">
              <Image
                src="/platform-ecosystem/talk-bg.webp"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 550px"
                className="object-cover opacity-20"
              />
              <div className="relative z-10 flex flex-col items-start">
                <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                  Talk to us
                </p>
                <h2 className="mt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[35.84px] tracking-[-0.025em] text-white">
                  Talk to an expert
                </h2>
                <p className="mt-[12px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#C4D9D7]">
                  Tell us which platforms or goals you’re exploring. We’ll route
                  your inquiry.
                </p>

                <ul className="mt-[20px] flex flex-col gap-[10px]">
                  {BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-[10px]">
                      <span className="pt-[3px]">
                        <Image
                          src="/platform-ecosystem/icon-talk-bullet.svg"
                          alt=""
                          width={17}
                          height={17}
                          className="h-[17px] w-[17px] shrink-0"
                        />
                      </span>
                      <span className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col p-7 sm:p-[36px]"
            >
              <fieldset>
                <legend className="pb-[8px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]">
                  What would you like to discuss?
                </legend>
                <div className="flex flex-wrap gap-[8px]">
                  {TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`inline-flex h-[40px] cursor-pointer items-center rounded-full border-[0.8px] px-[14px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal transition-colors ${
                          active
                            ? "border-[#1E6E73] bg-[#EEFAF8] font-medium text-[#1E6E73]"
                            : "border-[#D5E8E6] bg-white text-[#0B1F22] hover:border-[#A8DDD6]"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-[18px] grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                <div className="flex flex-col">
                  <label
                    htmlFor="pe-name"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Name
                  </label>
                  <input
                    id="pe-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="pe-email"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Work email
                  </label>
                  <input
                    id="pe-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                </div>

                <div className="flex flex-col sm:col-span-2">
                  <label
                    htmlFor="pe-org"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Organization
                  </label>
                  <input
                    id="pe-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className="h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                </div>

                <div className="flex flex-col sm:col-span-2">
                  <label
                    htmlFor="pe-msg"
                    className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                  >
                    Message
                  </label>
                  <textarea
                    id="pe-msg"
                    required
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="h-[120px] w-full resize-none rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white p-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                  />
                  <div className="mt-[6px] flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    <span>
                      Don’t include passwords, keys or confidential data.
                    </span>
                    <span>{message.length.toLocaleString()} / 2,000</span>
                  </div>
                </div>
              </div>

              <label className="mt-[14px] flex cursor-pointer items-start gap-[12px]">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-[2px] h-[20px] w-[20px] shrink-0 rounded-[2px] border border-[#767676] accent-[#1E6E73]"
                />
                <span className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#0B1F22]">
                  I’ve read the{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-[#1E6E73] hover:underline"
                  >
                    privacy notice
                  </Link>{" "}
                  and understand how my details would be used to respond.
                </span>
              </label>

              <div className="mt-[16px] flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex h-[50px] cursor-pointer items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
                >
                  <span>Send inquiry</span>
                  <Image
                    src="/platform-ecosystem/icon-arrow-white.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="h-[17px] w-[17px]"
                  />
                </button>

                {submitted && (
                  <p className="font-[family-name:var(--font-poppins)] text-[14px] font-medium text-[#1E6E73]">
                    Inquiry prepared ({topic}). Thank you for reaching out.
                  </p>
                )}
              </div>
            </form>
          </div>

          <div className="pt-[56px]">
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                  Related
                </p>
                <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                  Keep exploring
                </h2>
              </div>

              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
                Technology and company pages.
              </p>
            </div>

            <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
              {RELATED_CARDS.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group relative flex h-[230px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 332px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.9) 100%)",
                    }}
                  />
                  <div className="relative z-10 p-[20px]">
                    <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7FF0DD]">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-[6px] font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7]">
                      {card.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
