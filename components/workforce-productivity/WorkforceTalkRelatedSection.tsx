"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

const TOPICS = [
  "Coordination",
  "Automation",
  "Collaboration",
  "Something else",
] as const;

const BULLETS = [
  "Focused on coordination and productivity",
  "No employee records or sensitive personal data",
  "No response time is promised",
];

const RELATED_CARDS = [
  {
    eyebrow: "Solutions",
    title: "Technology & SaaS",
    description: "Software and cloud-aligned solutions.",
    href: "/technology-saas-solutions",
    image: "/workforce-productivity/related-tech-saas.webp",
    eyebrowColor: "text-[#7FF0DD]",
    disabled: false,
  },
  {
    eyebrow: "Not yet published",
    title: "Business Operations",
    description: "Operational process and enablement.",
    href: null,
    image: "/workforce-productivity/related-biz-ops.webp",
    eyebrowColor: "text-[#F2C978]",
    disabled: true,
  },
  {
    eyebrow: "Solutions",
    title: "Solutions overview",
    description: "All five solution areas.",
    href: "/solutions",
    image: "/workforce-productivity/related-solutions.webp",
    eyebrowColor: "text-[#7FF0DD]",
    disabled: false,
  },
  {
    eyebrow: "Technology",
    title: "Technology",
    description: "Architecture and governance.",
    href: "/technology",
    image: "/workforce-productivity/related-technology.webp",
    eyebrowColor: "text-[#7FF0DD]",
    disabled: false,
  },
];

export default function WorkforceTalkRelatedSection() {
  const [topic, setTopic] = useState<string>("Coordination");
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
    <section
      id="discuss"
      className="w-full py-[96px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.08)] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:grid-cols-[549.75px_824.65px]">
          <div className="relative min-h-[320px] overflow-hidden bg-[#012226] p-8 sm:p-[40px] lg:min-h-[656.75px]">
            <Image
              src="/workforce-productivity/strip-coordinate.webp"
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
                Discuss your workforce priorities
              </h2>
              <p className="mt-[12px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#C4D9D7]">
                Tell us which challenges matter most. We’ll route your inquiry to the
                right team.
              </p>

              <ul className="mt-[20px] flex flex-col gap-[10px]">
                {BULLETS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-[10px]">
                    <span className="pt-[3px]">
                      <Image
                        src="/workforce-productivity/icon-talk-bullet.svg"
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
                  htmlFor="wp-name"
                  className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                >
                  Name
                </label>
                <input
                  id="wp-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="wp-email"
                  className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                >
                  Work email
                </label>
                <input
                  id="wp-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                />
              </div>

              <div className="flex flex-col sm:col-span-2">
                <label
                  htmlFor="wp-org"
                  className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                >
                  Organization
                </label>
                <input
                  id="wp-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="h-[48px] w-full rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white px-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                />
              </div>

              <div className="flex flex-col sm:col-span-2">
                <label
                  htmlFor="wp-msg"
                  className="pb-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#0B1F22]"
                >
                  Message
                </label>
                <textarea
                  id="wp-msg"
                  required
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="h-[120px] w-full resize-none rounded-[10px] border-[0.8px] border-[#C9DEDB] bg-white p-3 font-[family-name:var(--font-poppins)] text-[14px] text-[#0B1F22] outline-none focus:border-[#1E6E73]"
                />
                <div className="mt-[6px] flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                  <span>
                    Do not include employee records or sensitive personal information
                    in your message.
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
                  src="/workforce-productivity/icon-arrow-white.svg"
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

        <div id="related" className="pt-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Related solutions
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                Explore related areas
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Neighbouring solution areas and the technology behind them.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_CARDS.map((card) => {
              const cardContent = (
                <>
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 332px"
                    className={`object-cover ${
                      card.disabled
                        ? ""
                        : "transition-transform duration-300 group-hover:scale-105"
                    }`}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.9) 100%)",
                    }}
                  />
                  <div className="relative z-10 p-[20px]">
                    <p
                      className={`font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] ${card.eyebrowColor}`}
                    >
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-[6px] font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7]">
                      {card.description}
                    </p>
                  </div>
                </>
              );

              if (card.href) {
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="group relative flex h-[230px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
                  >
                    {cardContent}
                  </Link>
                );
              }

              return (
                <div
                  key={card.title}
                  className="relative flex h-[230px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226] opacity-85"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

