"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, ChevronUp } from "lucide-react";

const REQUEST_BULLETS = [
  "For journalists and media creators",
  "No response time is promised",
  "Customer support requests go to Contact Support",
] as const;

const PURPOSE_OPTIONS = [
  "Interview request",
  "Fact check / correction",
  "Press kit & assets",
  "Background briefing",
] as const;

const REPLY_CHANNELS = ["Email", "Phone", "Video call"] as const;

const MEDIA_FAQS = [
  {
    id: "announcements",
    question: "Where can I find official announcements?",
    answer:
      "In the Newsroom, where every article is dated and corrections are noted.",
  },
  {
    id: "logo-usage",
    question: "Can I use the Zoiko Tech logo?",
    answer:
      "Logo files and usage rights are pending publication; do not alter or crop approved marks once released.",
  },
  {
    id: "response-time",
    question: "How quickly will you respond?",
    answer:
      "No response time is promised. Requests are triaged by topic and publication deadline where possible.",
  },
  {
    id: "other-coverage",
    question: "Is there coverage of Zoiko Tech elsewhere?",
    answer:
      "Only dated, verified references approved for public citation are linked from our press materials.",
  },
  {
    id: "report-error",
    question: "How do I report an error in your facts?",
    answer:
      "Submit the URL, quoted line and source context through the media request form above.",
  },
] as const;

export default function PressKitMediaSuite() {
  const [name, setName] = useState<string>("");
  const [replyEmail, setReplyEmail] = useState<string>("");
  const [outlet, setOutlet] = useState<string>("");
  const [purpose, setPurpose] = useState<string>("");
  const [deadline, setDeadline] = useState<string>("");
  const [replyChannel, setReplyChannel] = useState<string>("Email");
  const [requestDetails, setRequestDetails] = useState<string>("");
  const [privacyConsent, setPrivacyConsent] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [openFaqId, setOpenFaqId] = useState<string>("announcements");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Section 1: Media Request */}
      <section
        id="interview"
        className="w-full bg-[#EEF8F7] py-16 text-[#072224] sm:py-20 lg:py-24"
        aria-label="Request an interview"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[24px] border border-[#DCEAE8] bg-white shadow-[0_14px_36px_rgba(7,34,36,0.06)] lg:grid-cols-12">
            {/* Left Editorial Panel */}
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#061F21] p-8 text-white sm:p-10 lg:col-span-4">
              <img
                src="/prs/15.png"
                alt="Broadcast microphone at a media briefing"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041618]/85 via-[#041618]/60 to-[#031113]/92"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#5EEAD4]">
                  MEDIA REQUEST
                </p>
                <h2 className="mt-3 text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px]">
                  Request an interview
                </h2>
                <p className="mt-3.5 text-[13.5px] leading-[1.6] text-[#C8DDDD]">
                  Share the essentials and we&apos;ll route your request.
                </p>

                <ul className="mt-7 space-y-3 text-[12px] text-[#DCEAEA]">
                  {REQUEST_BULLETS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5EEAD4]"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Request Form */}
            <form
              onSubmit={handleSubmit}
              className="bg-white p-7 sm:p-9 lg:col-span-8 lg:p-11"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="press-name"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Name
                  </label>
                  <input
                    id="press-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="press-email"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Reply email
                  </label>
                  <input
                    id="press-email"
                    type="email"
                    value={replyEmail}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="press-outlet"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Publication or outlet
                  </label>
                  <input
                    id="press-outlet"
                    type="text"
                    value={outlet}
                    onChange={(e) => setOutlet(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="press-purpose"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Purpose
                  </label>
                  <select
                    id="press-purpose"
                    value={purpose}
                    onChange={(e) => setPurpose(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                  >
                    <option value="">Select..</option>
                    {PURPOSE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="press-deadline"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Deadline{" "}
                    <span className="font-normal text-[#7B8E90]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="press-deadline"
                    type="text"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="press-channel"
                    className="block text-[12px] font-semibold text-[#072224]"
                  >
                    Preferred reply channel{" "}
                    <span className="font-normal text-[#7B8E90]">
                      (optional)
                    </span>
                  </label>
                  <select
                    id="press-channel"
                    value={replyChannel}
                    onChange={(e) => setReplyChannel(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                  >
                    {REPLY_CHANNELS.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="press-request"
                  className="block text-[12px] font-semibold text-[#072224]"
                >
                  Your request
                </label>
                <textarea
                  id="press-request"
                  rows={4}
                  value={requestDetails}
                  onChange={(e) => setRequestDetails(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D8E3E2] bg-white px-3.5 py-2.5 text-[13px] text-[#072224] outline-none transition-colors focus:border-[#16736E]"
                />
              </div>

              <label className="mt-4 flex items-center gap-2.5 text-[12px] text-[#4A5E60]">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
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
                  and consent to my details being used to respond to this
                  request.
                </span>
              </label>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#166B66] px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#115551]"
                >
                  <span>Send request</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>

                {submitted && (
                  <p className="text-[12px] font-medium text-[#166B66]">
                    Request captured locally. No response time is promised.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Section 2: Media FAQ */}
      <section
        id="faq"
        className="w-full bg-white py-16 text-[#072224] sm:py-20 lg:py-24"
        aria-label="Media FAQ"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                MEDIA FAQ
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Questions from journalists
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Factual answers with links to dated sources.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch">
            {/* Left Vertical Photo Card */}
            <div className="relative min-h-[380px] overflow-hidden rounded-[22px] bg-[#061F21] shadow-[0_12px_30px_rgba(7,34,36,0.1)] lg:col-span-5 lg:min-h-[430px]">
              <img
                src="/prs/15.png"
                alt="Press microphone during an official briefing"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#031214]/92 via-[#031214]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                <p className="text-[16px] font-semibold leading-snug">
                  Media resources, done properly.
                </p>
                <p className="mt-1 text-[11.5px] text-[#B8CECD]">
                  Approved, dated and attributed.
                </p>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-7">
              {MEDIA_FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[12px] border bg-white shadow-[0_4px_14px_rgba(7,34,36,0.03)] transition-colors ${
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
                        <ChevronUp
                          className="h-4 w-4 shrink-0 text-[#16736E]"
                          strokeWidth={2}
                        />
                      ) : (
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[#16736E]"
                          strokeWidth={2}
                        />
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
    </>
  );
}
