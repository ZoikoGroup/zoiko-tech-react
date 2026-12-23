"use client";

import { useState } from "react";
import {
  Accessibility,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Database,
  FileText,
  Globe,
  Languages,
  Link2,
  MapPin,
  Shuffle,
  Store,
  X,
} from "lucide-react";

const EXCLUDED_ITEMS = [
  "No PCI, settlement or regulated payment claims",
  "Never share card or payment details here",
  "Transaction handoffs go to external systems",
] as const;

const BOUNDARY_ITEMS = [
  {
    id: "system-of-record",
    title: "System of record",
    description: "Customer and order records stay in the systems you own.",
    icon: Database,
  },
  {
    id: "consent",
    title: "Consent",
    description: "Messaging requires recorded consent and preferences.",
    icon: Check,
  },
  {
    id: "data-flow",
    title: "Data flow",
    description: "Only the data each step needs moves between systems.",
    icon: Shuffle,
  },
  {
    id: "integration-verification",
    title: "Integration verification",
    description: "Each touchpoint is verified before anything is promised.",
    icon: Link2,
  },
] as const;

const MARKET_ITEMS = [
  {
    id: "country",
    title: "Country",
    description: "Rules and availability differ by country.",
    icon: Globe,
  },
  {
    id: "location",
    title: "Location",
    description: "Local discovery depends on accurate location data.",
    icon: MapPin,
  },
  {
    id: "language",
    title: "Language",
    description: "Customers expect their own language.",
    icon: Languages,
  },
  {
    id: "accessibility",
    title: "Accessibility",
    description:
      "Experiences must work for everyone \u2014 with non-map alternatives.",
    icon: Accessibility,
  },
  {
    id: "business-model",
    title: "Business model",
    description: "Retail, food and services each have different needs.",
    icon: Store,
  },
] as const;

const ROADMAP_STEPS = [
  {
    id: "discovery",
    title: "Discovery",
    description: "Understand customers and channels.",
    image: "/local/19.png",
    alt: "Team discussing customer discovery notes during a workshop",
  },
  {
    id: "scope-validation",
    title: "Scope validation",
    description: "Confirm what's in and out.",
    image: "/local/20.png",
    alt: "Stakeholders reviewing project scope documents at a table",
  },
  {
    id: "security-privacy-review",
    title: "Security & privacy review",
    description: "Check data and consent.",
    image: "/local/21.png",
    alt: "Engineer inspecting privacy and security configurations",
  },
  {
    id: "pilot-planning",
    title: "Pilot planning",
    description: "Choose a small first step.",
    image: "/local/22.png",
    alt: "Retail storefront shelves prepared for a pilot launch",
  },
  {
    id: "evaluation",
    title: "Evaluation",
    description: "Measure against agreed goals.",
    image: "/local/23.png",
    alt: "Analytics dashboards showing evaluation metrics",
  },
] as const;

const FAQ_ITEMS = [
  {
    id: "supported-today",
    question: "What is supported today?",
    answer:
      "Solution pathways are conditional. Specific capabilities are confirmed during evaluation.",
  },
  {
    id: "payments",
    question: "Do you process payments?",
    answer:
      "No. This page does not process payments or handle card settlement; transaction handoffs occur in external systems.",
  },
  {
    id: "channels",
    question: "Which channels are covered?",
    answer:
      "Illustrative touchpoints span local listings, storefront engagement, order handoffs, and post-purchase support.",
  },
  {
    id: "data",
    question: "What data do you need?",
    answer:
      "Only scoped business details, consent preferences, and minimal handoff fields required for evaluation.",
  },
  {
    id: "cost",
    question: "How much does it cost?",
    answer:
      "Pricing is scoped after validating requirements, boundaries, and target markets.",
  },
  {
    id: "order-question",
    question: "I'm a customer with an order question \u2014 where do I go?",
    answer:
      "Contact the merchant or external storefront where you placed your order directly.",
  },
] as const;

const TOPIC_OPTIONS = [
  "Local presence",
  "Customer engagement",
  "Commerce coordination",
  "Something else",
] as const;

const INQUIRY_BULLETS = [
  "For businesses, not consumer orders",
  "No customer records or payment details",
  "No response time is promised",
] as const;

const RELATED_AREAS = [
  {
    id: "business-operations",
    eyebrow: "SOLUTIONS",
    title: "Business Operations",
    description: "Back-office workflows and governance.",
    image: "/local/26.png",
    alt: "Operations team reviewing workflows with laptops",
  },
  {
    id: "technology-saas",
    eyebrow: "SOLUTIONS",
    title: "Technology & SaaS",
    description: "Platforms and architecture.",
    image: "/local/27.png",
    alt: "Code editor displayed on a laptop in a dark studio",
  },
  {
    id: "workforce-productivity",
    eyebrow: "SOLUTIONS",
    title: "Workforce & Productivity",
    description: "Staff collaboration and coordination.",
    image: "/local/28.png",
    alt: "Colleagues collaborating around a wooden table",
  },
  {
    id: "resources",
    eyebrow: "RESOURCES",
    title: "Resources",
    description: "Guides and insights as published.",
    image: "/local/29.png",
    alt: "Library bookshelves illuminated by warm pendant lights",
  },
] as const;

export default function CommerceSections() {
  const [openFaqId, setOpenFaqId] = useState<string>("supported-today");
  const [selectedTopic, setSelectedTopic] = useState<string>("Local presence");
  const [name, setName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);

  return (
    <>
      {/* 1. Integration & Data Boundaries */}
      <section
        id="data-boundaries"
        className="w-full bg-[#031214] py-16 text-white sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D9B9B]">
                INTEGRATION &amp; DATA BOUNDARIES
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-[42px]">
                <span className="block">
                  Who owns what &mdash; and what&apos;s
                </span>
                <span className="block">excluded</span>
              </h2>
            </div>
            <p className="max-w-[430px] text-[13.5px] leading-[1.55] text-[#9BB0B0]">
              Integration touchpoints are illustrative. No connectors to
              point-of-sale or marketplace systems are promised.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Exclusion Card */}
            <div className="rounded-[20px] border border-[#E6C5B8] bg-[#FFF5F0] p-7 text-[#4D1E14] sm:p-8 lg:col-span-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#B44A35] text-white">
                <CreditCard className="h-5 w-5" strokeWidth={1.85} />
              </div>

              <h3 className="mt-6 text-[20px] font-bold text-[#471B12]">
                Payments are excluded
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#7A3B2D]">
                This page doesn&apos;t describe or offer payment processing,
                settlement or card handling.
              </p>

              <ul className="mt-5 space-y-3 text-[13px] text-[#7A3B2D]">
                {EXCLUDED_ITEMS.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5">
                    <X
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B44A35]"
                      strokeWidth={2}
                    />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Boundary Rows */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-7">
              {BOUNDARY_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-[14px] border border-[#143335] bg-[#082022] px-5 py-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#194647] bg-[#0C2F30] text-[#34D399]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                    </div>
                    <div>
                      <h3 className="text-[14.5px] font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] text-[#9FB5B5]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Local Market Considerations */}
      <section
        id="local-markets"
        className="w-full bg-white py-16 text-[#0B2326] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C7274]">
                LOCAL MARKET CONSIDERATIONS
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#082022] sm:text-[36px]">
                What varies by location
              </h2>
            </div>
            <p className="max-w-[400px] text-[13px] leading-[1.55] text-[#5C7274]">
              Market availability is shown only from a maintained source. None
              is claimed here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {MARKET_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="rounded-[14px] border border-[#F5E4D8] bg-[#FFFDFB] p-5 shadow-[0_4px_16px_rgba(11,35,38,0.03)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#FFE7D8] text-[#D9774C]">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-4 text-[14.5px] font-bold text-[#082022]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[1.5] text-[#5C7274]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Evidence */}
      <section
        id="evidence"
        className="w-full bg-[#F1F9F8] py-14 text-[#0B2326] sm:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#E1ECEB] bg-white shadow-[0_10px_28px_rgba(11,35,38,0.04)] lg:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0D9488]">
                EVIDENCE
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#082022] sm:text-[34px]">
                Proof, honestly
              </h2>

              <div className="mt-6 flex items-start gap-3.5 rounded-[12px] border border-dashed border-[#A7DDD6] bg-[#F2FAF8] p-4">
                <FileText
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
                  strokeWidth={1.85}
                />
                <p className="text-[12.5px] leading-[1.55] text-[#284443]">
                  No approved case studies or metrics are published yet.
                  We&apos;ll show source and last-reviewed date when they are.
                </p>
              </div>
            </div>

            <div className="relative min-h-[260px] w-full lg:min-h-[340px]">
              <img
                src="/local/18.png"
                alt="Store associate assisting a customer with mobile checkout"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Implementation Roadmap */}
      <section
        id="roadmap"
        className="w-full bg-white py-16 text-[#0B2326] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C7274]">
                IMPLEMENTATION ROADMAP
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#082022] sm:text-[36px]">
                How an evaluation could unfold
              </h2>
            </div>
            <p className="text-[13px] text-[#5C7274]">
              Conditional stages &mdash; not a delivery commitment.
            </p>
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#E6ECEC] bg-white shadow-[0_8px_24px_rgba(11,35,38,0.04)] sm:grid-cols-2 lg:grid-cols-5">
            {ROADMAP_STEPS.map((step, index) => (
              <article
                key={step.id}
                className={`flex flex-col justify-between p-5 ${
                  index < ROADMAP_STEPS.length - 1
                    ? "border-b border-[#E6ECEC] lg:border-b-0 lg:border-r"
                    : ""
                }`}
              >
                <div>
                  <h3 className="text-[14.5px] font-bold text-[#082022]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[1.5] text-[#5C7274]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 h-[96px] w-full overflow-hidden rounded-[10px] bg-[#0B2326]">
                  <img
                    src={step.image}
                    alt={step.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ */}
      <section
        id="faq"
        className="w-full bg-[#F1F9F8] py-16 text-[#0B2326] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C7274]">
                FAQ
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#082022] sm:text-[36px]">
                Commerce questions
              </h2>
            </div>
            <p className="text-[13px] text-[#5C7274]">
              Straight answers, including what we don&apos;t do.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            {/* Left Image Card */}
            <div className="relative min-h-[380px] overflow-hidden rounded-[20px] bg-[#082022] shadow-[0_10px_26px_rgba(11,35,38,0.08)] lg:col-span-5">
              <img
                src="/local/24.png"
                alt="Curated local retail shop shelves and lighting"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#051517]/90 via-[#051517]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[16px] font-semibold">
                  Local commerce, connected.
                </p>
                <p className="mt-1 text-[12px] text-[#C5D8D8]">
                  Customer-first, privacy-aware.
                </p>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="flex flex-col gap-3 lg:col-span-7">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[12px] border bg-white transition-colors ${
                      isOpen ? "border-[#99D6CE]" : "border-[#DCE8E6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13.5px] font-semibold text-[#082022]"
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-[12.5px] leading-[1.55] text-[#5C7274]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Talk to Us */}
      <section
        id="talk-to-us"
        className="w-full bg-white py-16 text-[#0B2326] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#E5ECEC] bg-white shadow-[0_12px_32px_rgba(11,35,38,0.06)] lg:grid-cols-12">
            {/* Left Dark Photo Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#072123] p-8 text-white sm:p-10 lg:col-span-5">
              <img
                src="/local/25.png"
                alt="Store team assisting a customer at a point-of-sale counter"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061D1F]/85 via-[#061D1F]/70 to-[#051618]/90"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
                  TALK TO US
                </p>
                <h2 className="mt-3 text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[34px]">
                  Discuss your commerce needs
                </h2>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#C8DDDD]">
                  Tell us about your business and customers. We&apos;ll route
                  your inquiry to the right team.
                </p>

                <ul className="mt-7 space-y-3 text-[12.5px] text-[#D7E7E7]">
                  {INQUIRY_BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#5EEAD4]"
                        strokeWidth={2}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Form Panel */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="p-7 sm:p-9 lg:col-span-7 lg:p-11"
            >
              <fieldset>
                <legend className="text-[12.5px] font-semibold text-[#082022]">
                  What would you like to discuss?
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TOPIC_OPTIONS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`rounded-[8px] border px-3.5 py-2 text-[12px] font-medium transition-colors ${
                          active
                            ? "border-[#0F766E] bg-[#F0FDFA] text-[#0F766E]"
                            : "border-[#DCE6E6] bg-white text-[#4A5E60] hover:border-[#B5C9C9]"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="commerce-name"
                    className="block text-[12px] font-semibold text-[#082022]"
                  >
                    Name
                  </label>
                  <input
                    id="commerce-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#082022] outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="commerce-email"
                    className="block text-[12px] font-semibold text-[#082022]"
                  >
                    Work email
                  </label>
                  <input
                    id="commerce-email"
                    type="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#082022] outline-none focus:border-[#0F766E]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="commerce-org"
                  className="block text-[12px] font-semibold text-[#082022]"
                >
                  Organization
                </label>
                <input
                  id="commerce-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#082022] outline-none focus:border-[#0F766E]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="commerce-message"
                  className="block text-[12px] font-semibold text-[#082022]"
                >
                  Message
                </label>
                <textarea
                  id="commerce-message"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#082022] outline-none focus:border-[#0F766E]"
                />
                <p className="mt-1.5 text-[11px] text-[#6D8082]">
                  Do not include customer records, payment or card details, or
                  other sensitive personal information.
                </p>
                <p className="mt-0.5 text-[11px] text-[#6D8082]">
                  {message.length} / 2,000
                </p>
              </div>

              <label className="mt-4 flex items-center gap-2.5 text-[12px] text-[#4A5E60]">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD7D7] text-[#0F766E]"
                />
                <span>
                  I&apos;ve read the{" "}
                  <a
                    href="#"
                    className="font-semibold text-[#0F766E] underline underline-offset-2"
                  >
                    privacy notice
                  </a>{" "}
                  and understand how my details would be used to respond.
                </span>
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[#1D6B68] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#155452]"
              >
                <span>Send inquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 7. Related Areas */}
      <section
        id="related-areas"
        className="w-full bg-[#F8FBFB] py-16 text-[#0B2326] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C7274]">
                RELATED
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#082022] sm:text-[36px]">
                Explore related areas
              </h2>
            </div>
            <p className="text-[13px] text-[#5C7274]">
              Neighbouring solutions and resources.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_AREAS.map((area) => (
              <a
                key={area.id}
                href="#"
                className="group relative h-[200px] overflow-hidden rounded-[16px] bg-[#082022] shadow-[0_8px_22px_rgba(11,35,38,0.08)]"
              >
                <img
                  src={area.image}
                  alt={area.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#041315]/92 via-[#041315]/40 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                    {area.eyebrow}
                  </p>
                  <h3 className="mt-1 text-[16px] font-bold leading-[1.25]">
                    {area.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-[#C8DDDD]">
                    {area.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
