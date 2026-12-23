"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Database,
  EyeOff,
  GitBranch,
  Layers,
  Lock,
  Repeat,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Challenges", href: "#challenges" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Approach", href: "#approach" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Governance", href: "#governance" },
  { label: "Measurement", href: "#measurement" },
  { label: "Fit", href: "#fit" },
  { label: "FAQ", href: "#faq" },
  { label: "Talk to us", href: "#talk-to-us" },
] as const;

const CHALLENGES = [
  {
    id: "fragmented-workflows",
    title: "Fragmented workflows",
    description: "Work scattered across emails, tools and spreadsheets.",
    image: "/soln/2.png",
    alt: "Notebook, pen, and coffee cup on a wooden desk",
    icon: GitBranch,
  },
  {
    id: "manual-handoffs",
    title: "Manual handoffs",
    description: "Delays and errors as work moves between teams.",
    image: "/soln/3.png",
    alt: "Team members discussing operational handoffs in a meeting",
    icon: Repeat,
  },
  {
    id: "limited-visibility",
    title: "Limited visibility",
    description: "Hard to see status, bottlenecks or risk.",
    image: "/soln/4.png",
    alt: "Analytics screen displaying live charts and metrics",
    icon: EyeOff,
  },
  {
    id: "inconsistent-controls",
    title: "Inconsistent controls",
    description: "Approvals vary by team and leave no trail.",
    image: "/soln/5.png",
    alt: "Person signing an approval document with a pen",
    icon: Lock,
  },
  {
    id: "data-silos",
    title: "Data silos",
    description: "Information locked in disconnected systems.",
    image: "/soln/6.png",
    alt: "Server rack with network cables in a data center",
    icon: Database,
  },
] as const;

const PILLAR_STRIP = [
  {
    id: "process",
    eyebrow: "PROCESS",
    title: "Mapped and understood",
    image: "/soln/7.png",
    alt: "Team reviewing workflow diagrams with laptops",
  },
  {
    id: "control",
    eyebrow: "CONTROL",
    title: "Decisions with a trail",
    image: "/soln/8.png",
    alt: "Close-up of a hand writing an audit approval note",
  },
  {
    id: "visibility",
    eyebrow: "VISIBILITY",
    title: "See what's happening",
    image: "/soln/9.png",
    alt: "Real-time telemetry charts on a dark monitor",
  },
  {
    id: "teams",
    eyebrow: "TEAMS",
    title: "Working in step",
    image: "/soln/10.png",
    alt: "Colleagues aligning on sticky notes during standup",
  },
] as const;

const USE_CASES = [
  {
    id: "workflow-coordination",
    label: "Workflow coordination",
    badge: "PROVISIONAL",
    title: "Workflow coordination",
    summary: "Bring multi-step work into one coordinated flow.",
    stages: ["Intake", "Assign", "Track", "Close"] as const,
    roles: "Process owners, team leads",
    constraints: "Clear owners for each step",
    dependencies: "Existing systems that hold the work today",
    image: "/soln/11.png",
    alt: "Operations leads reviewing workflow documentation on laptops",
    icon: Workflow,
  },
  {
    id: "process-standardization",
    label: "Process standardization",
    badge: "PROVISIONAL",
    title: "Process standardization",
    summary: "Align checklists, SLAs and handoff rules across units.",
    stages: ["Draft", "Review", "Publish", "Audit"] as const,
    roles: "Operations architects, department heads",
    constraints: "Versioned policy exceptions",
    dependencies: "Document repositories and SOP registries",
    image: "/soln/12.png",
    alt: "Team members reviewing standardized checklists",
    icon: Layers,
  },
  {
    id: "operational-reporting",
    label: "Operational reporting",
    badge: "PROVISIONAL",
    title: "Operational reporting",
    summary: "Consolidate throughput, queues and cycle times in one view.",
    stages: ["Extract", "Normalize", "Monitor", "Escalate"] as const,
    roles: "Ops analysts, executive sponsors",
    constraints: "Agreed metric definitions and refresh cadence",
    dependencies: "Source ticketing and ERP exports",
    image: "/soln/13.png",
    alt: "Dashboard showing operational throughput metrics",
    icon: BarChart3,
  },
  {
    id: "approvals-controls",
    label: "Approvals & controls",
    badge: "PROVISIONAL",
    title: "Approvals & controls",
    summary: "Enforce threshold sign-offs with immutable audit trails.",
    stages: ["Request", "Verify", "Approve", "Record"] as const,
    roles: "Compliance leads, finance approvers",
    constraints: "Segregation of duties and delegation rules",
    dependencies: "Identity provider and approval logs",
    image: "/soln/14.png",
    alt: "Reviewer signing off on a controlled approval form",
    icon: ShieldCheck,
  },
  {
    id: "cross-team-handoffs",
    label: "Cross-team handoffs",
    badge: "PROVISIONAL",
    title: "Cross-team handoffs",
    summary: "Eliminate dropped work between sales, ops and support.",
    stages: ["Packet", "Transfer", "Acknowledge", "Resolve"] as const,
    roles: "Delivery managers, service leads",
    constraints: "Mandatory completion criteria before transfer",
    dependencies: "Shared queues and notification channels",
    image: "/soln/15.png",
    alt: "Cross-functional team aligning on handoff stages",
    icon: Repeat,
  },
] as const;

export default function BusinessOpsSections() {
  const [activeUseCaseId, setActiveUseCaseId] = useState<string>(
    "workflow-coordination",
  );

  const activeUseCase =
    USE_CASES.find((item) => item.id === activeUseCaseId) ?? USE_CASES[0];

  return (
    <>
      {/* Sub-Navigation Bar */}
      <section className="w-full border-b border-[#E5ECEC] bg-white">
        <div className="mx-auto max-w-[1400px] overflow-x-auto px-6 sm:px-10 lg:px-14">
          <nav
            aria-label="Page sections"
            className="flex items-center gap-7 whitespace-nowrap py-4 text-[12.5px] font-medium text-[#465C5E]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-[#072022]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Section 1: Problem Framing */}
      <section
        id="challenges"
        className="w-full bg-white py-14 text-[#072022] sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                PROBLEM FRAMING
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Recognize any of these?
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Five common operational challenges. Each links to a relevant use
              case.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CHALLENGES.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href="#use-cases"
                  className="group relative flex h-[270px] flex-col justify-end overflow-hidden rounded-[18px] bg-[#072022] p-5 text-white shadow-[0_8px_22px_rgba(7,32,34,0.08)]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#041416]/95 via-[#041416]/45 to-transparent"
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
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] leading-[1.45] text-[#D2E0E0]">
                      {item.description}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Full-Width Visual Strip */}
      <section className="w-full bg-[#062022]" aria-label="Operational pillars">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {PILLAR_STRIP.map((pillar) => (
            <article
              key={pillar.id}
              className="group relative h-[180px] w-full overflow-hidden bg-[#062022] sm:h-[200px] lg:h-[210px]"
            >
              <img
                src={pillar.image}
                alt={pillar.alt}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041315]/90 via-[#041315]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {pillar.eyebrow}
                </p>
                <h3 className="mt-1 text-[15px] font-semibold text-white">
                  {pillar.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Use-Case Navigator */}
      <section
        id="use-cases"
        className="w-full bg-[#F1F9F8] py-14 text-[#072022] sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                USE-CASE NAVIGATOR
              </p>
              <h2 className="mt-2 text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[36px]">
                Five provisional use cases
              </h2>
            </div>
            <p className="max-w-[380px] text-[13px] leading-[1.55] text-[#5D7375]">
              Organized by workflow. Stages, roles, constraints and dependencies
              help you judge relevance.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[20px] border border-[#DCEAE8] bg-white shadow-[0_10px_28px_rgba(7,32,34,0.05)] lg:grid-cols-12">
            {/* Left Tab Rail */}
            <div
              role="tablist"
              aria-label="Provisional use cases"
              className="flex flex-col gap-1.5 border-b border-[#E5ECEC] bg-[#FAFCFC] p-4 lg:col-span-3 lg:border-b-0 lg:border-r lg:p-5"
            >
              {USE_CASES.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeUseCase.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveUseCaseId(item.id)}
                    className={`flex w-full items-center gap-3 rounded-[10px] px-3.5 py-3 text-left text-[12.5px] font-semibold transition-colors ${
                      isActive
                        ? "bg-[#062325] text-white shadow-sm"
                        : "text-[#465C5E] hover:bg-[#EDF5F4] hover:text-[#072022]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-[#5EEAD4]" : "text-[#5D7375]"
                      }`}
                      strokeWidth={1.85}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Center Image Panel */}
            <div className="relative min-h-[260px] bg-[#072022] lg:col-span-5 lg:min-h-[360px]">
              <img
                src={activeUseCase.image}
                alt={activeUseCase.alt}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute left-4 top-4">
                <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#FDECC8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#7A4B11] shadow-sm">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#D97706]"
                    aria-hidden="true"
                  />
                  {activeUseCase.badge}
                </span>
              </div>
            </div>

            {/* Right Details Panel */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <h3 className="text-[22px] font-bold tracking-[-0.02em] text-[#072022]">
                  {activeUseCase.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#5D7375]">
                  {activeUseCase.summary}
                </p>

                {/* Stage Pills */}
                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {activeUseCase.stages.map((stage, idx) => (
                    <div key={stage} className="flex items-center gap-1.5">
                      <span className="rounded-[7px] border border-[#CBE6E2] bg-[#F2FAF8] px-2.5 py-1 text-[11.5px] font-semibold text-[#0F766E]">
                        {stage}
                      </span>
                      {idx < activeUseCase.stages.length - 1 && (
                        <ArrowRight
                          className="h-3 w-3 text-[#7D9B9B]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Metadata */}
                <dl className="mt-6 space-y-3.5 text-[12.5px]">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                      ROLES
                    </dt>
                    <dd className="mt-0.5 text-[#2C4244]">
                      {activeUseCase.roles}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                      CONSTRAINTS
                    </dt>
                    <dd className="mt-0.5 text-[#2C4244]">
                      {activeUseCase.constraints}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#0F766E]">
                      DEPENDENCIES
                    </dt>
                    <dd className="mt-0.5 text-[#2C4244]">
                      {activeUseCase.dependencies}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
