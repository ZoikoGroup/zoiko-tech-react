"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  FileText,
  Gauge,
  GitMerge,
  Layers,
  Lock,
  Repeat,
  Shield,
  Timer,
  UserCheck,
  Workflow,
} from "lucide-react";

const CAPABILITIES = [
  {
    id: "workflow-orchestration",
    title: "Workflow orchestration",
    status: "PENDING",
    icon: Workflow,
    benefit: "Fewer dropped tasks",
    prerequisite: "Task and owner lists",
    ownership: "Your teams",
    assumption: "Read access to task sources",
  },
  {
    id: "approval-routing",
    title: "Approval routing",
    status: "PENDING",
    icon: UserCheck,
    benefit: "Consistent decisions with a trail",
    prerequisite: "Approval policies",
    ownership: "Risk / finance",
    assumption: "Identity and roles available",
  },
  {
    id: "operational-dashboards",
    title: "Operational dashboards",
    status: "PENDING",
    icon: Gauge,
    benefit: "Timely visibility",
    prerequisite: "Agreed metric definitions",
    ownership: "Operations",
    assumption: "Reporting access to source systems",
  },
  {
    id: "process-templates",
    title: "Process templates",
    status: "PENDING",
    icon: Layers,
    benefit: "Repeatable ways of working",
    prerequisite: "Current process notes",
    ownership: "Process owners",
    assumption: "None beyond documentation",
  },
  {
    id: "handoff-tracking",
    title: "Handoff tracking",
    status: "PENDING",
    icon: Repeat,
    benefit: "Faster, cleaner handoffs",
    prerequisite: "Handoff criteria",
    ownership: "Each team",
    assumption: "Notifications between systems",
  },
  {
    id: "data-consolidation",
    title: "Data consolidation",
    status: "PENDING",
    icon: GitMerge,
    benefit: "One view across sites",
    prerequisite: "Data inventory",
    ownership: "IT / data owners",
    assumption: "Governed integration, discovery only",
  },
] as const;

const SOURCE_SYSTEMS = ["CRM", "ERP", "Spreadsheets"] as const;
const GOVERNED_INTEGRATION = ["Minimum data", "Access rules"] as const;
const WORKFLOWS_REPORTING = ["Approvals", "Dashboards"] as const;

const GOVERNANCE_ITEMS = [
  {
    id: "data-owners",
    title: "Data owners",
    description: "Your teams remain owners of their systems and data.",
    icon: UserCheck,
  },
  {
    id: "minimization",
    title: "Minimization",
    description: "Only the data needed for a workflow is used.",
    icon: Lock,
  },
  {
    id: "security",
    title: "Security",
    description: "Practices per product \u2014 see Security.",
    icon: Shield,
  },
  {
    id: "retention",
    title: "Retention",
    description: "Retention rules are agreed per engagement.",
    icon: Clock,
  },
] as const;

const MEASUREMENT_ROWS = [
  {
    id: "cycle-time",
    measure: "Cycle time",
    baseline: "Current average time per process",
    plan: "Compare like-for-like periods",
    status: "No result claimed",
    icon: Clock,
  },
  {
    id: "handoff-delays",
    measure: "Handoff delays",
    baseline: "Time work waits between teams",
    plan: "Track wait time at each handoff",
    status: "No result claimed",
    icon: Repeat,
  },
  {
    id: "approval-turnaround",
    measure: "Approval turnaround",
    baseline: "Current approval duration",
    plan: "Measure from request to decision",
    status: "No result claimed",
    icon: Timer,
  },
  {
    id: "rework-rate",
    measure: "Rework rate",
    baseline: "How often work is redone",
    plan: "Sample and review regularly",
    status: "No result claimed",
    icon: AlertTriangle,
  },
] as const;

const FIT_GROUPS = [
  {
    id: "area",
    question: "Which area matters most?",
    options: ["Coordination", "Approvals", "Reporting", "Handoffs"] as const,
  },
  {
    id: "teams",
    question: "How many teams are involved?",
    options: ["1\u20132", "3\u20135", "6+", "Not sure"] as const,
  },
  {
    id: "work-location",
    question: "Where does the work live today?",
    options: ["Spreadsheets", "Business apps", "Mixed", "Not sure"] as const,
  },
  {
    id: "constraints",
    question: "Any key constraints?",
    options: ["Regulatory", "Budget", "Timeline", "None known"] as const,
  },
  {
    id: "start",
    question: "When are you looking to start?",
    options: ["Exploring", "This quarter", "Later", "Not sure"] as const,
  },
] as const;

const FAQ_ITEMS = [
  {
    id: "evaluate",
    question: "How do you evaluate existing workflows?",
    answer:
      "Start with process mapping, owners, systems and constraints; confirm the actual engagement scope before promising deliverables.",
  },
  {
    id: "difference",
    question: "How is this different from Workforce & Productivity?",
    answer:
      "Business Operations focuses on workflows, approvals and governance; Workforce & Productivity centers on team collaboration tools.",
  },
  {
    id: "integrate",
    question: "Which systems can you integrate with?",
    answer:
      "Integration scope is validated during discovery based on your existing CRM, ERP, ticketing and reporting boundaries.",
  },
  {
    id: "data-protected",
    question: "How is our data protected?",
    answer:
      "Your teams retain system ownership, with data minimization, access rules and retention terms agreed per engagement.",
  },
  {
    id: "how-long",
    question: "How long does it take?",
    answer:
      "Timelines depend on workflow complexity, stakeholder availability and governance reviews rather than fixed templates.",
  },
] as const;

const TOPIC_OPTIONS = [
  "Process assessment",
  "Approvals & controls",
  "Reporting",
  "Something else",
] as const;

const INQUIRY_BULLETS = [
  "High-level business context only",
  "No confidential operational records",
  "No response time is promised",
] as const;

const RELATED_AREAS = [
  {
    id: "workforce-productivity",
    eyebrow: "SOLUTIONS",
    title: "Workforce & Productivity",
    description: "Team collaboration and productivity.",
    image: "/soln/15.png",
    alt: "Team collaborating around a table with laptops",
  },
  {
    id: "technology-saas",
    eyebrow: "SOLUTIONS",
    title: "Technology & SaaS",
    description: "Platforms and architecture.",
    image: "/soln/16.png",
    alt: "Software code displayed on a laptop screen",
  },
  {
    id: "customer-local-commerce",
    eyebrow: "SOLUTIONS",
    title: "Customer & Local Commerce",
    description: "Customer journeys and local commerce.",
    image: "/soln/17.png",
    alt: "Store staff assisting a customer at a point-of-sale counter",
  },
  {
    id: "resources",
    eyebrow: "RESOURCES",
    title: "Resources",
    description: "Guides and insights as published.",
    image: "/soln/18.png",
    alt: "Bookshelves illuminated by warm lights",
  },
] as const;

export default function OperationsSuite() {
  const [fitSelections, setFitSelections] = useState<Record<string, string>>(
    {},
  );
  const [summaryCopied, setSummaryCopied] = useState<boolean>(false);
  const [openFaqId, setOpenFaqId] = useState<string>("evaluate");
  const [selectedTopic, setSelectedTopic] =
    useState<string>("Process assessment");
  const [name, setName] = useState<string>("");
  const [workEmail, setWorkEmail] = useState<string>("");
  const [organization, setOrganization] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);

  const selectedCount = Object.values(fitSelections).filter(Boolean).length;

  function handleSelectFit(groupId: string, option: string) {
    setFitSelections((prev) => ({
      ...prev,
      [groupId]: prev[groupId] === option ? "" : option,
    }));
  }

  function handleCopySummary() {
    const lines = FIT_GROUPS.map(
      (g) => `${g.question} ${fitSelections[g.id] || "Not selected"}`,
    ).join("\n");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(lines).catch(() => {});
    }
    setSummaryCopied(true);
    window.setTimeout(() => setSummaryCopied(false), 2000);
  }

  return (
    <>
      {/* Section 1: Capabilities & Dependencies */}
      <section
        id="capabilities"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                CAPABILITIES &amp; DEPENDENCIES
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                <span className="block">What each capability needs to</span>
                <span className="block">work</span>
              </h2>
            </div>
            <p className="max-w-[390px] text-[13px] leading-[1.55] text-[#5D7375]">
              Intended benefits alongside the data, ownership and integration
              assumptions they depend on.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.id}
                  className="overflow-hidden rounded-[16px] border border-[#E5ECEC] bg-white shadow-[0_6px_20px_rgba(7,32,34,0.04)]"
                >
                  <div className="flex items-center justify-between bg-[#073A3B] px-5 py-3.5 text-white">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4 text-[#5EEAD4]"
                        strokeWidth={1.85}
                      />
                      <h3 className="text-[14px] font-bold">{cap.title}</h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDECC8] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#7A4B11]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#D97706]"
                        aria-hidden="true"
                      />
                      {cap.status}
                    </span>
                  </div>

                  <dl className="space-y-3.5 p-5 text-[12px]">
                    <div>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                        INTENDED BENEFIT
                      </dt>
                      <dd className="mt-0.5 text-[#2C4244]">{cap.benefit}</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                        PREREQUISITE DATA
                      </dt>
                      <dd className="mt-0.5 text-[#2C4244]">
                        {cap.prerequisite}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                        SYSTEM OWNERSHIP
                      </dt>
                      <dd className="mt-0.5 text-[#2C4244]">{cap.ownership}</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                        INTEGRATION ASSUMPTION
                      </dt>
                      <dd className="mt-0.5 text-[#2C4244]">
                        {cap.assumption}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Integration & Governance */}
      <section
        id="governance"
        className="w-full bg-[#F1F9F8] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                INTEGRATION &amp; GOVERNANCE
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                <span className="block">Data, responsibilities and</span>
                <span className="block">boundaries</span>
              </h2>
            </div>
            <p className="max-w-[390px] text-[13px] leading-[1.55] text-[#5D7375]">
              Integration language is discovery-only. No vendor logos or
              connectors are implied.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Architecture Diagram */}
            <div className="rounded-[20px] bg-[#041C1E] p-5 text-white shadow-[0_12px_30px_rgba(4,28,30,0.14)] sm:p-7 lg:col-span-7">
              <div className="rounded-[14px] border border-dashed border-[#A8823B]/60 p-4 sm:p-6">
                <p className="mb-5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5B85C]">
                  SECURITY &bull; PRIVACY &bull; RETENTION
                </p>

                <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
                  <div className="rounded-[12px] border border-[#1E5354] bg-[#07282A] p-4 text-center">
                    <h3 className="text-[12.5px] font-bold text-white">
                      Source systems
                    </h3>
                    <p className="mt-0.5 text-[10.5px] text-[#5EEAD4]">
                      Owned by your teams
                    </p>
                    <div className="mt-3.5 space-y-2">
                      {SOURCE_SYSTEMS.map((sys) => (
                        <div
                          key={sys}
                          className="rounded-[7px] border border-[#245A5B] bg-[#0C3537] px-3 py-1.5 text-[11px] text-[#D7E8E8]"
                        >
                          {sys}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mx-auto h-0.5 w-6 bg-[#2DD4BF] md:h-0.5 md:w-5"
                    aria-hidden="true"
                  />

                  <div className="rounded-[12px] border border-[#1E5354] bg-[#07282A] p-4 text-center">
                    <h3 className="text-[12.5px] font-bold text-white">
                      Governed integration
                    </h3>
                    <p className="mt-0.5 text-[10.5px] text-[#5EEAD4]">
                      Discovery-only today
                    </p>
                    <div className="mt-3.5 space-y-2">
                      {GOVERNED_INTEGRATION.map((item) => (
                        <div
                          key={item}
                          className="rounded-[7px] border border-[#245A5B] bg-[#0C3537] px-3 py-1.5 text-[11px] text-[#D7E8E8]"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mx-auto h-0.5 w-6 bg-[#2DD4BF] md:h-0.5 md:w-5"
                    aria-hidden="true"
                  />

                  <div className="rounded-[12px] border border-[#1E5354] bg-[#07282A] p-4 text-center">
                    <h3 className="text-[12.5px] font-bold text-white">
                      Workflows &amp; reporting
                    </h3>
                    <p className="mt-0.5 text-[10.5px] text-[#5EEAD4]">
                      Coordinated view
                    </p>
                    <div className="mt-3.5 space-y-2">
                      {WORKFLOWS_REPORTING.map((item) => (
                        <div
                          key={item}
                          className="rounded-[7px] border border-[#245A5B] bg-[#0C3537] px-3 py-1.5 text-[11px] text-[#D7E8E8]"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Governance Cards */}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
              {GOVERNANCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 rounded-[14px] border border-[#DCEAE8] bg-white px-5 py-4 shadow-[0_4px_14px_rgba(7,32,34,0.03)]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E6F4F2] text-[#0F766E]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-bold text-[#072022]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] text-[#5D7375]">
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

      {/* Section 3: Outcome & Measurement */}
      <section
        id="measurement"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                OUTCOME &amp; MEASUREMENT
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                <span className="block">Suggested measures &mdash; with</span>
                <span className="block">baselines first</span>
              </h2>
            </div>
            <p className="max-w-[410px] text-[13px] leading-[1.55] text-[#5D7375]">
              No guaranteed savings or results. Every measure needs a baseline
              and a plan before it means anything.
            </p>
          </div>

          <div className="overflow-x-auto rounded-[16px] border border-[#E5ECEC] bg-white shadow-[0_6px_20px_rgba(7,32,34,0.04)]">
            <div className="min-w-[720px]">
              <div className="grid grid-cols-4 bg-[#072426] px-6 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-white">
                <div>SUGGESTED MEASURE</div>
                <div>BASELINE NEEDED</div>
                <div>MEASUREMENT PLAN</div>
                <div className="text-right">STATUS</div>
              </div>

              <div className="divide-y divide-[#EDF2F2]">
                {MEASUREMENT_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.id}
                      className="grid grid-cols-4 items-center px-6 py-4 text-[13px]"
                    >
                      <div className="flex items-center gap-2.5 font-semibold text-[#072022]">
                        <Icon
                          className="h-4 w-4 text-[#0F766E]"
                          strokeWidth={1.85}
                        />
                        <span>{row.measure}</span>
                      </div>
                      <div className="text-[#4A5E60]">{row.baseline}</div>
                      <div className="text-[#4A5E60]">{row.plan}</div>
                      <div className="text-right text-[12px] font-medium text-[#C2883B]">
                        {row.status}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Proof & Resources */}
      <section
        id="proof"
        className="w-full bg-[#F1F9F8] py-14 text-[#072022] sm:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#DCEAE8] bg-white shadow-[0_10px_28px_rgba(7,32,34,0.05)] lg:grid-cols-12">
            <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[340px]">
              <img
                src="/soln/12.png"
                alt="Leadership team reviewing operational evidence in a boardroom"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                PROOF &amp; RESOURCES
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#072022] sm:text-[34px]">
                Evidence you can trust
              </h2>

              <div className="mt-6 flex items-start gap-3.5 rounded-[12px] border border-dashed border-[#A7DDD6] bg-[#F2FAF8] p-4">
                <FileText
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]"
                  strokeWidth={1.85}
                />
                <p className="text-[12.5px] leading-[1.55] text-[#284443]">
                  Approved customer examples are not currently available.
                  Contact the team to discuss relevant evaluation criteria, or
                  browse{" "}
                  <a
                    href="#"
                    className="font-semibold text-[#0F766E] underline underline-offset-2"
                  >
                    Resources
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Engagement Fit */}
      <section
        id="fit"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                ENGAGEMENT FIT
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Is this right-sized for you?
              </h2>
            </div>
            <p className="max-w-[420px] text-[13px] leading-[1.55] text-[#5D7375]">
              A few qualifying questions. This builds a summary only &mdash;
              it&apos;s not a quote or service commitment, and nothing is saved
              or sent.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Left Question Cards */}
            <div className="space-y-4 lg:col-span-8">
              {FIT_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-[14px] border border-[#E5ECEC] bg-white p-5 shadow-[0_4px_14px_rgba(7,32,34,0.03)]"
                >
                  <p className="text-[13px] font-bold text-[#072022]">
                    {group.question}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.options.map((option) => {
                      const active = fitSelections[group.id] === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelectFit(group.id, option)}
                          className={`rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
                            active
                              ? "border-[#0F766E] bg-[#072426] text-white"
                              : "border-[#DCE6E6] bg-white text-[#4A5E60] hover:border-[#0F766E]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Summary Card */}
            <div className="rounded-[20px] bg-[#041D1F] p-7 text-white shadow-[0_12px_28px_rgba(4,29,31,0.16)] lg:sticky lg:top-6 lg:col-span-4">
              <h3 className="text-[18px] font-bold">Your fit summary</h3>
              <p className="mt-2 text-[13px] leading-[1.6] text-[#B8CECE]">
                {selectedCount === 0
                  ? "Answer a few questions to build a summary you can share with our team."
                  : `${selectedCount} of ${FIT_GROUPS.length} qualifying answers selected.`}
              </p>

              {selectedCount > 0 && (
                <ul className="mt-4 space-y-1.5 text-[12px] text-[#DCEAEA]">
                  {FIT_GROUPS.map((g) =>
                    fitSelections[g.id] ? (
                      <li key={g.id} className="flex justify-between gap-2">
                        <span className="text-[#8DA9A9]">{g.question}</span>
                        <span className="font-semibold text-[#5EEAD4]">
                          {fitSelections[g.id]}
                        </span>
                      </li>
                    ) : null,
                  )}
                </ul>
              )}

              <button
                type="button"
                onClick={handleCopySummary}
                className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[#2DD4BF] px-4 py-2.5 text-[12.5px] font-bold text-[#041D1F] transition-colors hover:bg-[#5EEAD4]"
              >
                {summaryCopied ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={2.2} />
                    <span>Summary copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={2} />
                    <span>Share with our team</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </>
                )}
              </button>

              <p className="mt-4 text-[11px] text-[#85A1A1]">
                Copy anything useful into your inquiry. Not a quote or SLA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: FAQ */}
      <section
        id="faq"
        className="w-full bg-[#F1F9F8] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                FAQ
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Business operations questions
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375]">
              Evidence-qualified answers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="relative min-h-[380px] overflow-hidden rounded-[20px] bg-[#072022] shadow-[0_10px_26px_rgba(7,32,34,0.08)] lg:col-span-5">
              <img
                src="/soln/13.png"
                alt="Stakeholders reviewing process documentation beside laptops"
                className="h-full w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041416]/90 via-[#041416]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[16px] font-semibold">
                  Clarity before commitment.
                </p>
                <p className="mt-1 text-[12px] text-[#C5D8D8]">
                  Map first, promise later.
                </p>
              </div>
            </div>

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
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13.5px] font-semibold text-[#072022]"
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

      {/* Section 7: Talk to Us */}
      <section
        id="talk-to-us"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#E5ECEC] bg-white shadow-[0_12px_32px_rgba(7,32,34,0.06)] lg:grid-cols-12">
            <div className="relative flex flex-col justify-between overflow-hidden bg-[#072123] p-8 text-white sm:p-10 lg:col-span-5">
              <img
                src="/soln/12.png"
                alt="Operations leaders in a discussion session"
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
                  Discuss your operations needs
                </h2>
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#C8DDDD]">
                  Share high-level context and we&apos;ll route your request to
                  the right team.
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
                    htmlFor="ops-name"
                    className="block text-[12px] font-semibold text-[#072022]"
                  >
                    Name
                  </label>
                  <input
                    id="ops-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="ops-email"
                    className="block text-[12px] font-semibold text-[#072022]"
                  >
                    Work email
                  </label>
                  <input
                    id="ops-email"
                    type="email"
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="ops-org"
                  className="block text-[12px] font-semibold text-[#072022]"
                >
                  Organization
                </label>
                <input
                  id="ops-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="ops-message"
                  className="block text-[12px] font-semibold text-[#072022]"
                >
                  Message
                </label>
                <textarea
                  id="ops-message"
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-[8px] border border-[#D6E0E0] bg-white px-3.5 py-2.5 text-[13px] text-[#072022] outline-none focus:border-[#0F766E]"
                />
                <p className="mt-1.5 text-[11px] text-[#6D8082]">
                  Share only high-level business context; do not submit
                  personal, financial, customer or confidential operational
                  records.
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

      {/* Section 8: Related Areas */}
      <section
        id="related-areas"
        className="w-full bg-[#F8FBFB] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                RELATED
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Explore related areas
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375]">
              Neighbouring solutions and resources.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_AREAS.map((area) => (
              <a
                key={area.id}
                href="#"
                className="group relative h-[200px] overflow-hidden rounded-[16px] bg-[#072022] shadow-[0_8px_22px_rgba(7,32,34,0.08)]"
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
