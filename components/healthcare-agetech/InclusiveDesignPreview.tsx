"use client";

import { useState } from "react";
import { Check, Contrast, HandHelping, Lock, Type, Users } from "lucide-react";

const ADJUSTMENTS = [
  {
    id: "readable-interfaces",
    title: "Readable interfaces",
    description: "Comfortable text sizes and clear contrast.",
    icon: Type,
  },
  {
    id: "simplified-flows",
    title: "Simplified flows",
    description: "Fewer steps and one clear action at a time.",
    icon: Check,
  },
  {
    id: "assisted-journeys",
    title: "Assisted journeys",
    description: "Help from a person when it's needed.",
    icon: HandHelping,
  },
  {
    id: "caregiver-roles",
    title: "Caregiver roles",
    description: "Caregivers can help \u2014 only with consent.",
    icon: Users,
  },
  {
    id: "consent",
    title: "Consent",
    description: "People control who sees and does what.",
    icon: Lock,
  },
] as const;

export default function InclusiveDesignPreview() {
  const [largerText, setLargerText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [simplified, setSimplified] = useState(true);
  const [reminderChoice, setReminderChoice] = useState<
    "accepted" | "dismissed" | null
  >(null);

  return (
    <section
      id="inclusive-design"
      className="w-full bg-[#EEF8F7] py-16 text-[#072224] sm:py-20 lg:py-24"
      aria-label="Accessibility and aging-inclusive design"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
              ACCESSIBILITY &amp; AGING-INCLUSIVE DESIGN
            </p>
            <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
              Designed so everyone can use it
            </h2>
          </div>
          <p className="max-w-[390px] text-[13px] leading-[1.55] text-[#5D7375] lg:pb-1">
            Try the preview &mdash; these are the kinds of adjustments inclusive
            services should support.
          </p>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Sample Card */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#DCEAE8] bg-white p-6 shadow-[0_10px_28px_rgba(7,34,36,0.06)] sm:p-7 lg:col-span-6">
            <div>
              {/* Toggle Controls */}
              <div
                role="group"
                aria-label="Preview adjustments"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => setLargerText((prev) => !prev)}
                  aria-pressed={largerText}
                  className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                    largerText
                      ? "border-[#166B66] bg-[#E6F4F2] text-[#0E4A47]"
                      : "border-[#D7E4E2] bg-white text-[#1E3537] hover:border-[#8BC4BE]"
                  }`}
                >
                  <Type className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Larger text</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHighContrast((prev) => !prev)}
                  aria-pressed={highContrast}
                  className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                    highContrast
                      ? "border-[#072224] bg-[#072224] text-white"
                      : "border-[#D7E4E2] bg-white text-[#1E3537] hover:border-[#8BC4BE]"
                  }`}
                >
                  <Contrast className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>High contrast</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSimplified((prev) => !prev)}
                  aria-pressed={simplified}
                  className={`inline-flex items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                    simplified
                      ? "border-[#166B66] bg-[#F2FBFA] text-[#0E4A47]"
                      : "border-[#D7E4E2] bg-white text-[#1E3537] hover:border-[#8BC4BE]"
                  }`}
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.2} />
                  <span>Simplified</span>
                </button>
              </div>

              {/* Reminder Preview Box */}
              <div
                className={`mt-5 rounded-[16px] border border-dashed p-5 transition-colors ${
                  highContrast
                    ? "border-[#072224] bg-[#072224] text-white"
                    : "border-[#B8DDD8] bg-[#F9FCFC] text-[#072224]"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#DCEAE8] bg-[#0B292B]">
                    <img
                      src="/health/15.png"
                      alt="Care coordinator preparing an appointment reminder"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <h3
                    className={`font-bold leading-tight ${
                      largerText ? "text-[18px]" : "text-[15.5px]"
                    }`}
                  >
                    Your appointment reminder
                  </h3>
                </div>

                <p
                  className={`mt-3.5 leading-[1.55] ${
                    largerText ? "text-[15px]" : "text-[13px]"
                  } ${highContrast ? "text-[#E2F1F0]" : "text-[#4D6163]"}`}
                >
                  Your visit is on Tuesday morning. Would you like a reminder
                  the day before?
                </p>

                {!simplified && (
                  <p
                    className={`mt-2 ${
                      largerText ? "text-[13px]" : "text-[11.5px]"
                    } ${highContrast ? "text-[#9BC7C4]" : "text-[#6D8183]"}`}
                  >
                    Optional: you can also notify an approved caregiver if
                    consent is active.
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setReminderChoice("accepted")}
                    className={`rounded-[7px] px-4 py-2 text-[12px] font-semibold transition-colors ${
                      reminderChoice === "accepted"
                        ? "bg-[#0F4D49] text-[#5EEAD4] ring-2 ring-[#5EEAD4]"
                        : "bg-[#1A635E] text-white hover:bg-[#144E4A]"
                    }`}
                  >
                    Yes, remind me
                  </button>

                  <button
                    type="button"
                    onClick={() => setReminderChoice("dismissed")}
                    className={`rounded-[7px] border px-4 py-2 text-[12px] font-semibold transition-colors ${
                      highContrast
                        ? "border-white/40 bg-transparent text-white hover:bg-white/10"
                        : "border-[#9CCAC4] bg-white text-[#1A635E] hover:bg-[#F0FAF8]"
                    }`}
                  >
                    Not now
                  </button>
                </div>

                {reminderChoice && (
                  <p
                    className={`mt-3 text-[11.5px] font-medium ${
                      highContrast ? "text-[#5EEAD4]" : "text-[#166B66]"
                    }`}
                  >
                    {reminderChoice === "accepted"
                      ? "Preview: Reminder preference saved for Tuesday's visit."
                      : "Preview: No reminder scheduled."}
                  </p>
                )}
              </div>
            </div>

            <p className="mt-4 text-[10.5px] text-[#788B8C]">
              Sample interface only &mdash; no real appointments or data.
            </p>
          </div>

          {/* Right Adjustment Cards */}
          <div className="flex flex-col justify-between gap-3 lg:col-span-6">
            {ADJUSTMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="flex items-center gap-4 rounded-[14px] border border-[#E3ECEB] bg-white px-5 py-4 shadow-[0_4px_14px_rgba(7,34,36,0.03)] transition-colors hover:border-[#A8D7D1]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F4F2] text-[#16736E]">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                  </div>
                  <div>
                    <h3 className="text-[13.5px] font-bold text-[#072224]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11.5px] text-[#5D7375]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
