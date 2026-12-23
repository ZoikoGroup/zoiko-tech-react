"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronUp } from "lucide-react";

const ASSESSMENT_TOPICS = [
  {
    topic: "Data types",
    assessment: "Which information is involved and how sensitive it is.",
    status: "ASSESSMENT TOPIC",
  },
  {
    topic: "Controller / processor roles",
    assessment: "Who decides how data is used, and who processes it.",
    status: "ASSESSMENT TOPIC",
  },
  {
    topic: "Access",
    assessment: "Who can see what \u2014 least privilege by default.",
    status: "ASSESSMENT TOPIC",
  },
  {
    topic: "Retention",
    assessment: "How long data is kept and how it's deleted.",
    status: "ASSESSMENT TOPIC",
  },
  {
    topic: "Interoperability",
    assessment:
      "Which standards and interfaces matter \u2014 verified case by case.",
    status: "ASSESSMENT TOPIC",
  },
] as const;

const READINESS_ITEMS = [
  {
    id: "clinical-review",
    title: "Clinical review",
    description: "Who will review any clinical-safety impact?",
  },
  {
    id: "procurement",
    title: "Procurement",
    description: "Which buying process applies?",
  },
  {
    id: "jurisdiction",
    title: "Jurisdiction",
    description: "Which regions and rules apply?",
  },
  {
    id: "accessibility",
    title: "Accessibility",
    description: "How will you test with older adults?",
  },
  {
    id: "privacy",
    title: "Privacy",
    description: "Who owns the privacy assessment?",
  },
  {
    id: "security",
    title: "Security",
    description: "What security review is required?",
  },
] as const;

const FAQ_ITEMS = [
  {
    id: "scope",
    question: "What is in scope?",
    answer:
      "Non-clinical coordination, inclusive digital experiences, caregiver coordination and administrative workflows \u2014 confirmed per engagement.",
  },
  {
    id: "who-for",
    question: "Who is it for?",
    answer:
      "Healthcare organizations, AgeTech providers and care operations teams \u2014 not individual patients.",
  },
  {
    id: "integrations",
    question: "Which integrations are verified?",
    answer:
      "No integrations are promised on this page; interfaces and responsibilities are reviewed per scope.",
  },
  {
    id: "privacy",
    question: "How is privacy assessed?",
    answer:
      "Data types, controller/processor roles, retention and jurisdiction are reviewed with your governance team.",
  },
  {
    id: "medical-advice",
    question: "Is this medical advice?",
    answer:
      "No. Clinical decisions stay with qualified clinicians, and no patient information should be submitted here.",
  },
] as const;

const DISCUSSION_TOPICS = [
  "Care operations",
  "Inclusive design",
  "Caregiver coordination",
  "Something else",
] as const;

const INQUIRY_BULLETS = [
  "For organizations only",
  "No patient details or health information",
  "No response time is promised",
] as const;

const RELATED_AREAS = [
  {
    id: "technology-saas",
    eyebrow: "SOLUTIONS",
    title: "Technology & SaaS",
    description: "Architecture and software evaluation.",
    image: "/health/18.png",
    alt: "Code displayed on a laptop screen",
  },
  {
    id: "business-operations",
    eyebrow: "SOLUTIONS",
    title: "Business Operations",
    description: "Enterprise workflows.",
    image: "/health/19.png",
    alt: "Team reviewing operational plans and laptops",
  },
  {
    id: "resources",
    eyebrow: "RESOURCES",
    title: "Resources",
    description: "Guides as they're published.",
    image: "/health/20.png",
    alt: "Warmly lit bookshelves in a reference library",
  },
  {
    id: "responsible-ai",
    eyebrow: "TRUST",
    title: "Responsible AI",
    description: "AI governance principles.",
    image: "/health/21.png",
    alt: "Abstract 3D AI governance graphic",
  },
] as const;

export default function HealthAgeSuite() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openFaqId, setOpenFaqId] = useState<string>("scope");
  const [selectedTopic, setSelectedTopic] = useState<string>("Care operations");
  const [name, setName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);

  const toggleReadiness = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <>
      {/* 1. Data & Interoperability */}
      <section
        id="data"
        className="w-full bg-white py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                DATA &amp; INTEROPERABILITY
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Assessment topics, not promises
              </h2>
            </div>
            <p className="max-w-[440px] text-[13px] leading-[1.55] text-[#5D7375] lg:pb-1">
              No FHIR, HL7 or other integration is promised. These are the
              questions every evaluation answers first.
            </p>
          </div>

          <div className="overflow-hidden rounded-[18px] border border-[#E3ECEB] bg-white shadow-[0_8px_24px_rgba(7,34,36,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E3ECEB] bg-[#EEF8F7] text-[10px] font-bold uppercase tracking-[0.14em] text-[#2A4C4E]">
                    <th className="px-6 py-4">TOPIC</th>
                    <th className="px-6 py-4">WHAT WE&apos;D ASSESS</th>
                    <th className="px-6 py-4 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDF3F2] text-[13px]">
                  {ASSESSMENT_TOPICS.map((row) => (
                    <tr key={row.topic} className="bg-white">
                      <td className="px-6 py-4 font-bold text-[#072224]">
                        {row.topic}
                      </td>
                      <td className="px-6 py-4 text-[#4A5E60]">
                        {row.assessment}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF4DC] px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#8E6219]">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#C98A22]"
                            aria-hidden="true"
                          />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Implementation Readiness */}
      <section
        id="readiness"
        className="w-full bg-[#EEF8F7] py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                IMPLEMENTATION READINESS
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Are you ready to evaluate?
              </h2>
            </div>
            <p className="max-w-[440px] text-[13px] leading-[1.55] text-[#5D7375] lg:pb-1">
              An on-page checklist. Approved case studies will appear here only
              when dated and permissioned.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {READINESS_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3.5 rounded-[14px] border bg-white p-5 shadow-[0_4px_14px_rgba(7,34,36,0.03)] transition-colors ${
                    checked
                      ? "border-[#16736E] ring-1 ring-[#16736E]/20"
                      : "border-[#DCEAE8] hover:border-[#9FD3CD]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleReadiness(item.id)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#C3D5D4] text-[#16736E]"
                  />
                  <div>
                    <p className="text-[13.5px] font-bold text-[#072224]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[#5D7375]">
                      {item.description}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>

          <p className="mt-4 text-[11.5px] text-[#6D8082]">
            {checkedIds.length} of {READINESS_ITEMS.length} readiness areas
            considered. Nothing is saved or sent.
          </p>
        </div>
      </section>

      {/* 3. FAQ */}
      <section
        id="faq"
        className="w-full bg-white py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                FAQ
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Healthcare &amp; AgeTech questions
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Careful answers with clear boundaries.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="relative min-h-[420px] overflow-hidden rounded-[22px] bg-[#072224] shadow-[0_10px_28px_rgba(7,34,36,0.1)] lg:col-span-5">
              <img
                src="/health/16.png"
                alt="Clinician typing on a laptop with a stethoscope on the desk"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041416]/90 via-[#041416]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[16px] font-semibold">
                  Care, coordinated respectfully.
                </p>
                <p className="mt-1 text-[12px] text-[#C8DDDD]">
                  Inclusive, private, non-clinical.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-7">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[12px] border bg-white shadow-[0_3px_12px_rgba(7,34,36,0.03)] transition-colors ${
                      isOpen ? "border-[#99D6CE]" : "border-[#DCE8E6]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13.5px] font-semibold text-[#072224]"
                    >
                      <span>{item.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#16736E]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#16736E]" />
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

      {/* 4. Talk to Us */}
      <section
        id="talk-to-us"
        className="w-full bg-[#EEF8F7] py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#DCEAE8] bg-white shadow-[0_12px_32px_rgba(7,34,36,0.06)] lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#072123] p-8 text-white sm:p-10 lg:col-span-5">
              <img
                src="/health/17.png"
                alt="Caregiver holding hands with an older adult"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061D1F]/85 via-[#061D1F]/68 to-[#051618]/92"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5EEAD4]">
                  TALK TO US
                </p>
                <h2 className="mt-3 text-[30px] font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-[34px]">
                  Request a discussion
                </h2>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#C8DDDD]">
                  Tell us about your organization and goals. We&apos;ll route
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

            <form
              onSubmit={(e) => e.preventDefault()}
              className="p-7 sm:p-9 lg:col-span-7 lg:p-11"
            >
              <fieldset>
                <legend className="text-[12.5px] font-semibold text-[#072224]">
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
                            ? "border-[#16736E] bg-[#F0FDFA] text-[#16736E]"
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
                    htmlFor="health-name"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Name
                  </label>
                  <input
                    id="health-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none focus:border-[#16736E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="health-email"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Work email
                  </label>
                  <input
                    id="health-email"
                    type="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none focus:border-[#16736E]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="health-org"
                  className="block text-[12px] font-semibold text-[#072224]"
                >
                  Organization
                </label>
                <input
                  id="health-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none focus:border-[#16736E]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="health-message"
                  className="block text-[12px] font-semibold text-[#072224]"
                >
                  Message
                </label>
                <textarea
                  id="health-message"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none focus:border-[#16736E]"
                />
                <p className="mt-1.5 text-[11px] text-[#6D8082]">
                  Do not include patient details, health information or other
                  sensitive personal data.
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
                  className="h-4 w-4 rounded border-[#CBD7D7] text-[#16736E]"
                />
                <span>
                  I&apos;ve read the{" "}
                  <a
                    href="#"
                    className="font-semibold text-[#16736E] underline underline-offset-2"
                  >
                    privacy notice
                  </a>{" "}
                  and understand how my details would be used to respond.
                </span>
              </label>

              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[#166B66] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#115551]"
              >
                <span>Send inquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 5. Related Areas */}
      <section
        id="related-areas"
        className="w-full bg-white py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                RELATED
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Explore related areas
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Neighbouring solutions and resources.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_AREAS.map((area) => (
              <a
                key={area.id}
                href="#"
                className="group relative h-[185px] overflow-hidden rounded-[18px] bg-[#062022] shadow-[0_8px_22px_rgba(7,34,36,0.08)]"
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
