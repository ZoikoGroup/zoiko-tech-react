"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Cpu,
  DollarSign,
  FileText,
  GitCompareArrows,
  Info,
  Scale,
  TrendingUp,
} from "lucide-react";

const COST_DRIVERS = [
  {
    id: "capacity",
    title: "Capacity",
    description: "Right-sizing compute and storage.",
    image: "/infra/11.png",
    alt: "Close-up of server processor hardware",
    icon: Cpu,
  },
  {
    id: "egress",
    title: "Egress",
    description: "Moving data out of environments.",
    image: "/infra/12.png",
    alt: "Network switch ports and patch cables",
    icon: GitCompareArrows,
  },
  {
    id: "licensing",
    title: "Licensing",
    description: "Software licences in the cloud.",
    image: "/infra/13.png",
    alt: "Engineer reviewing cloud licensing terms",
    icon: FileText,
  },
  {
    id: "ownership",
    title: "Ownership",
    description: "Who owns spend decisions.",
    image: "/infra/14.png",
    alt: "Procurement and leadership team meeting around laptops",
    icon: Scale,
  },
  {
    id: "finops",
    title: "FinOps",
    description: "Ongoing cost visibility.",
    image: "/infra/15.png",
    alt: "Cloud telemetry and spend analytics dashboard",
    icon: TrendingUp,
  },
] as const;

const TECHNICAL_RESOURCES = [
  {
    id: "api-sdk-docs",
    title: "API & SDK Docs",
    description: "References for building on Zoiko Tech.",
    cta: "Open",
    published: true,
    image: "/infra/16.png",
    alt: "Code editor open on a laptop screen",
  },
  {
    id: "integrations",
    title: "Integrations",
    description: "Patterns and verified catalog.",
    cta: "Open",
    published: true,
    image: "/infra/17.png",
    alt: "Structured network cabling inside a rack",
  },
  {
    id: "ai-safety-governance",
    title: "AI Safety & Governance",
    description: "Assurance for AI systems.",
    cta: "Not yet published",
    published: false,
    image: "/infra/18.png",
    alt: "Abstract 3D AI governance visualization",
  },
] as const;

const FAQ_ITEMS = [
  {
    id: "region",
    question: "Is this available in my region?",
    answer:
      "Availability and residency are confirmed per engagement. No regions are stated here.",
  },
  {
    id: "providers",
    question: "Which cloud providers do you use?",
    answer:
      "Provider fit is evaluated against your workloads, security boundaries and procurement rules.",
  },
  {
    id: "security-controls",
    question: "What security controls apply?",
    answer:
      "Controls are evidence-gated and scoped per contract across identity, encryption and audit.",
  },
  {
    id: "interoperability",
    question: "How do you handle interoperability?",
    answer:
      "Architecture patterns prioritize open interfaces and explicit trust boundaries.",
  },
  {
    id: "support",
    question: "What does support cover?",
    answer:
      "Support tiers and operational handoffs are defined during engagement scoping.",
  },
  {
    id: "cost",
    question: "How much will it cost?",
    answer:
      "No pricing is published; costs depend on capacity, egress, licensing and operating model.",
  },
] as const;

const DISCUSSION_TOPICS = [
  "Architecture",
  "Security",
  "Resilience",
  "Migration",
  "Cost",
] as const;

const INQUIRY_BULLETS = [
  "Pre-sales architecture discussion",
  "No secrets, keys or credentials",
  "No response time is promised",
] as const;

const RELATED_AREAS = [
  {
    id: "technology",
    eyebrow: "TECHNOLOGY",
    title: "Technology",
    description: "Technology overview.",
    image: "/infra/19.png",
    alt: "Hardware silicon board in low light",
  },
  {
    id: "technology-saas",
    eyebrow: "SOLUTIONS",
    title: "Technology & SaaS",
    description: "Software solution exploration.",
    image: "/infra/20.png",
    alt: "Source code displayed on a dark laptop",
  },
  {
    id: "security",
    eyebrow: "TRUST",
    title: "Security",
    description: "Security information.",
    image: "/infra/21.png",
    alt: "Illuminated circuit architecture",
  },
  {
    id: "ai-safety-governance",
    eyebrow: "NOT YET PUBLISHED",
    title: "AI Safety & Governance",
    description: "Assurance for AI systems.",
    image: "/infra/22.png",
    alt: "AI safety graphic backdrop",
  },
] as const;

const INFRA_STRIP = [
  {
    id: "compute",
    eyebrow: "COMPUTE",
    title: "Foundations that scale",
    image: "/infra/23.png",
    alt: "Data center rack cabling",
  },
  {
    id: "network",
    eyebrow: "NETWORK",
    title: "Connected securely",
    image: "/infra/24.png",
    alt: "Ethernet patch panel cables",
  },
  {
    id: "identity",
    eyebrow: "IDENTITY",
    title: "Access, governed",
    image: "/infra/25.png",
    alt: "Engineer inspecting identity access controls",
  },
  {
    id: "observe",
    eyebrow: "OBSERVE",
    title: "Health in view",
    image: "/infra/26.png",
    alt: "System performance charts on a dark monitor",
  },
] as const;

export default function CloudInfraSuite() {
  const [openFaqId, setOpenFaqId] = useState<string>("region");
  const [selectedTopic, setSelectedTopic] = useState<string>("Architecture");
  const [name, setName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);

  return (
    <>
      {/* 1. Cost & Governance */}
      <section
        id="cost"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                COST &amp; GOVERNANCE
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                What drives cloud cost
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Considerations for procurement and FinOps &mdash; no pricing is
              published.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {COST_DRIVERS.map((driver) => {
              const Icon = driver.icon;
              return (
                <article
                  key={driver.id}
                  className="group relative flex h-[230px] flex-col justify-end overflow-hidden rounded-[18px] bg-[#062022] p-5 text-white shadow-[0_8px_22px_rgba(7,32,34,0.08)]"
                >
                  <img
                    src={driver.image}
                    alt={driver.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#041416]/95 via-[#041416]/55 to-[#041416]/15"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#F5C563] text-[#072022] shadow-sm">
                      <Icon
                        className="h-4 w-4"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[15px] font-bold leading-[1.25] text-white">
                      {driver.title}
                    </h3>
                    <p className="mt-1 text-[11.5px] leading-[1.45] text-[#D2E0E0]">
                      {driver.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Integration & Developer Routes */}
      <section
        id="developer-routes"
        className="w-full bg-[#F1F9F8] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                INTEGRATION &amp; DEVELOPER ROUTES
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Technical resources
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Only published resources are linked.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TECHNICAL_RESOURCES.map((res) => (
              <article
                key={res.id}
                className="group relative flex h-[175px] flex-col justify-end overflow-hidden rounded-[18px] bg-[#04181A] p-6 text-white shadow-[0_8px_24px_rgba(7,32,34,0.08)]"
              >
                <img
                  src={res.image}
                  alt={res.alt}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-[#041416]/92 via-[#041416]/68 to-[#041416]/35"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <h3 className="text-[17px] font-bold text-white">
                    {res.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#C8DDDD]">
                    {res.description}
                  </p>
                  {res.published ? (
                    <a
                      href="#"
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#2DD4BF] transition-colors hover:text-[#5EEAD4]"
                    >
                      <span>{res.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </a>
                  ) : (
                    <span className="mt-3 inline-block text-[12px] font-medium text-[#E5B85C]">
                      {res.cta}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-[12px] border border-[#F5E2B8] bg-[#FFF9EB] px-5 py-3.5 text-[12.5px] text-[#6E4D1B]">
            <Info
              className="h-4 w-4 shrink-0 text-[#C88A2B]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold">Proof and evidence:</strong> no
              case studies or certifications are published yet, so none are
              shown.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FAQ */}
      <section
        id="faq"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                FAQ
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Cloud infrastructure questions
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Answers without guarantees we can&apos;t back up.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="relative min-h-[420px] overflow-hidden rounded-[20px] bg-[#061C1E] shadow-[0_10px_28px_rgba(7,32,34,0.1)] lg:col-span-5">
              <img
                src="/infra/11.png"
                alt="Server cabinet cabling in an infrastructure hall"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041315]/92 via-[#041315]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[16px] font-semibold">
                  Architecture, evaluated honestly.
                </p>
                <p className="mt-1 text-[12px] text-[#C5D8D8]">
                  Patterns first, promises never.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-7">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[12px] border bg-white shadow-[0_3px_12px_rgba(7,32,34,0.03)] transition-colors ${
                      isOpen ? "border-[#99D6CE]" : "border-[#DCE8E6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13.5px] font-semibold text-[#072022]"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#0F766E]" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-[12.5px] leading-[1.55] text-[#5D7375]">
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

      {/* 4. Talk to Us + Related Areas */}
      <section
        id="talk-to-us"
        className="w-full bg-[#F1F9F8] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#DCEAE8] bg-white shadow-[0_12px_32px_rgba(7,32,34,0.06)] lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#072123] p-8 text-white sm:p-10 lg:col-span-5">
              <img
                src="/infra/12.png"
                alt="Infrastructure engineer checking systems with a laptop"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061D1F]/85 via-[#061D1F]/70 to-[#051618]/92"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
                  TALK TO US
                </p>
                <h2 className="mt-3 text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[34px]">
                  Request an architecture discussion
                </h2>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#C8DDDD]">
                  Tell us about your workloads and goals. We&apos;ll route your
                  inquiry to an architect.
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

            <form
              onSubmit={(e) => e.preventDefault()}
              className="p-7 sm:p-9 lg:col-span-7 lg:p-11"
            >
              <fieldset>
                <legend className="text-[12.5px] font-semibold text-[#072022]">
                  What would you like to discuss?
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {DISCUSSION_TOPICS.map((topic) => {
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
                    htmlFor="infra-name"
                    className="block text-[12px] font-semibold text-[#072022]"
                  >
                    Name
                  </label>
                  <input
                    id="infra-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="infra-email"
                    className="block text-[12px] font-semibold text-[#072022]"
                  >
                    Work email
                  </label>
                  <input
                    id="infra-email"
                    type="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="infra-org"
                  className="block text-[12px] font-semibold text-[#072022]"
                >
                  Organization
                </label>
                <input
                  id="infra-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="infra-message"
                  className="block text-[12px] font-semibold text-[#072022]"
                >
                  Message
                </label>
                <textarea
                  id="infra-message"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                />
                <p className="mt-1.5 text-[11px] text-[#6D8082]">
                  Never include passwords, keys, credentials or confidential
                  system details.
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

          {/* Related Areas */}
          <div id="related-areas" className="mt-14">
            <div className="mb-7 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                  RELATED
                </p>
                <h2 className="mt-2 text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[36px]">
                  Explore related areas
                </h2>
              </div>
              <p className="text-[13px] text-[#5D7375] lg:pb-1">
                Related technology and solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {RELATED_AREAS.map((area) => (
                <a
                  key={area.id}
                  href="#"
                  className="group relative h-[185px] overflow-hidden rounded-[16px] bg-[#062022] shadow-[0_8px_22px_rgba(7,32,34,0.08)]"
                >
                  <img
                    src={area.image}
                    alt={area.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#041315]/92 via-[#041315]/45 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                        area.eyebrow === "NOT YET PUBLISHED"
                          ? "text-[#E5B85C]"
                          : "text-[#5EEAD4]"
                      }`}
                    >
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
        </div>
      </section>

      {/* 5. Full-Width Infrastructure Strip */}
      <section
        className="w-full bg-[#041415]"
        aria-label="Infrastructure pillars"
      >
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {INFRA_STRIP.map((item) => (
            <article
              key={item.id}
              className="group relative h-[210px] w-full overflow-hidden bg-[#041415] sm:h-[230px]"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#031112]/92 via-[#031112]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1 text-[16px] font-semibold text-white">
                  {item.title}
                </h3>
                <span className="sr-only">
                  <DollarSign />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
