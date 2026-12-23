"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Award,
  Bot,
  Clock,
  Cpu,
  Database,
  FileCheck2,
  Globe,
  KeyRound,
  Lock,
  Network,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Users,
} from "lucide-react";

const BUILDING_BLOCKS = [
  {
    id: "compute",
    title: "Compute",
    description: "Where workloads run.",
    badge: "EVIDENCE PENDING",
    image: "/infra/4.png",
    alt: "Circuit board processor hardware close-up",
    icon: Cpu,
  },
  {
    id: "networking",
    title: "Networking",
    description: "How systems connect.",
    badge: "EVIDENCE PENDING",
    image: "/infra/5.png",
    alt: "Network switch patch cables in a rack",
    icon: Network,
  },
  {
    id: "storage",
    title: "Storage",
    description: "Where data lives.",
    badge: "EVIDENCE PENDING",
    image: "/infra/6.png",
    alt: "Data center server racks with cabling",
    icon: Database,
  },
  {
    id: "identity",
    title: "Identity",
    description: "Who can access what.",
    badge: "EVIDENCE PENDING",
    image: "/infra/7.png",
    alt: "Engineer verifying access credentials on laptop and phone",
    icon: KeyRound,
  },
  {
    id: "observability",
    title: "Observability",
    description: "Seeing system health.",
    badge: "EVIDENCE PENDING",
    image: "/infra/8.png",
    alt: "Telemetry graphs and latency metrics on a monitor",
    icon: ScanSearch,
  },
  {
    id: "automation",
    title: "Automation",
    description: "Repeatable operations.",
    badge: "EVIDENCE PENDING",
    image: "/infra/9.png",
    alt: "Infrastructure automation scripts on a laptop",
    icon: Bot,
  },
  {
    id: "backup",
    title: "Backup",
    description: "Recovering from loss.",
    badge: "EVIDENCE PENDING",
    image: "/infra/10.png",
    alt: "Engineers reviewing recovery plans and notebooks",
    icon: RefreshCw,
  },
] as const;

const ARCHITECTURE_TIERS = [
  {
    id: "users-channels",
    title: "Users & channels",
    subtitle: "Apps, portals, APIs",
    footerSummary: "How people and systems reach workloads.",
    accentClass: "border-l-[#2DD4BF]",
  },
  {
    id: "application-tier",
    title: "Application tier",
    subtitle: "Services and workloads",
    footerSummary: "Where services run and scale.",
    accentClass: "border-l-[#5EEAD4]",
  },
  {
    id: "data-tier",
    title: "Data tier",
    subtitle: "Databases, storage, backup",
    footerSummary: "Databases, storage and backup.",
    accentClass: "border-l-[#C9ECE7]",
  },
  {
    id: "platform-network",
    title: "Platform & network",
    subtitle: "Compute, networking, observability",
    footerSummary: "Compute, networking and observability.",
    accentClass: "border-l-[#1D6B68]",
  },
] as const;

const SECURITY_CONTROLS = [
  {
    id: "identity",
    title: "Identity",
    description: "Strong authentication and least privilege.",
    icon: KeyRound,
  },
  {
    id: "encryption",
    title: "Encryption",
    description: "Protection in transit and at rest.",
    icon: Lock,
  },
  {
    id: "audit",
    title: "Audit",
    description: "Logs that show who did what.",
    icon: FileCheck2,
  },
  {
    id: "controls",
    title: "Controls",
    description: "Policies enforced consistently.",
    icon: ShieldCheck,
  },
  {
    id: "residency",
    title: "Residency",
    description: "Where data is stored \u2014 confirmed per contract.",
    icon: Globe,
  },
] as const;

const READINESS_QUESTIONS = [
  {
    id: "monitor-health",
    question: "How will you monitor health?",
    detail:
      "Decide which signals matter, who watches them and how alerts reach people.",
    icon: ScanSearch,
  },
  {
    id: "incidents-handled",
    question: "How are incidents handled?",
    detail:
      "Define escalation paths, ownership roles and post-incident review steps.",
    icon: AlertTriangle,
  },
  {
    id: "rto-rpo",
    question: "What are your RTO and RPO needs?",
    detail:
      "Clarify acceptable recovery time and data-loss tolerances per workload.",
    icon: Clock,
  },
  {
    id: "recovery-tested",
    question: "How is recovery tested?",
    detail:
      "Schedule drills and verification checks before production cutover.",
    icon: RefreshCw,
  },
  {
    id: "operate-day-to-day",
    question: "Who operates day to day?",
    detail: "Confirm on-call coverage, runbooks and handover responsibilities.",
    icon: Users,
  },
] as const;

export default function CloudInfraSections() {
  const [openQuestionId, setOpenQuestionId] =
    useState<string>("monitor-health");

  return (
    <>
      {/* 1. Infrastructure Capability Taxonomy */}
      <section
        id="capabilities"
        className="w-full bg-[#F1F9F8] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                INFRASTRUCTURE CAPABILITY TAXONOMY
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Seven building blocks
              </h2>
            </div>
            <p className="max-w-[400px] text-[13px] leading-[1.55] text-[#5D7375] lg:pb-1">
              Each area is evaluated with evidence &mdash; none is presented as
              a verified service here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
            {BUILDING_BLOCKS.map((block) => {
              const Icon = block.icon;
              return (
                <article
                  key={block.id}
                  className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E3ECEB] bg-white shadow-[0_8px_22px_rgba(7,32,34,0.05)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(7,32,34,0.09)]"
                >
                  <div className="relative h-[108px] w-full overflow-hidden bg-[#072022]">
                    <img
                      src={block.image}
                      alt={block.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between px-4 pb-4 pt-6">
                    <div className="absolute -top-4 left-4 flex h-9 w-9 items-center justify-center rounded-[9px] border border-[#DCEAE8] bg-white text-[#0F766E] shadow-sm">
                      <Icon
                        className="h-4 w-4"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="text-[14.5px] font-bold text-[#072022]">
                        {block.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-[1.45] text-[#5D7375]">
                        {block.description}
                      </p>
                    </div>

                    <div className="mt-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDECC8] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.07em] text-[#7A4B11]">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#D97706]"
                          aria-hidden="true"
                        />
                        {block.badge}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Reference Architecture */}
      <section
        id="architecture"
        className="relative w-full overflow-hidden bg-[#031314] py-16 text-white sm:py-20"
      >
        {/* Subtle network constellation background */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <line
            x1="80"
            y1="90"
            x2="360"
            y2="30"
            stroke="#2DD4BF"
            strokeOpacity="0.22"
          />
          <line
            x1="360"
            y1="30"
            x2="320"
            y2="180"
            stroke="#2DD4BF"
            strokeOpacity="0.18"
          />
          <line
            x1="800"
            y1="40"
            x2="1040"
            y2="140"
            stroke="#2DD4BF"
            strokeOpacity="0.22"
          />
          <line
            x1="1040"
            y1="140"
            x2="1320"
            y2="60"
            stroke="#2DD4BF"
            strokeOpacity="0.18"
          />
          <line
            x1="420"
            y1="680"
            x2="720"
            y2="610"
            stroke="#2DD4BF"
            strokeOpacity="0.2"
          />
          <line
            x1="720"
            y1="610"
            x2="1120"
            y2="730"
            stroke="#2DD4BF"
            strokeOpacity="0.2"
          />
          <circle cx="80" cy="90" r="2.5" fill="#5EEAD4" fillOpacity="0.45" />
          <circle cx="360" cy="30" r="2.5" fill="#5EEAD4" fillOpacity="0.45" />
          <circle cx="320" cy="180" r="2.5" fill="#5EEAD4" fillOpacity="0.35" />
          <circle cx="800" cy="40" r="2.5" fill="#5EEAD4" fillOpacity="0.45" />
          <circle
            cx="1040"
            cy="140"
            r="2.5"
            fill="#5EEAD4"
            fillOpacity="0.45"
          />
          <circle cx="720" cy="610" r="2.5" fill="#5EEAD4" fillOpacity="0.4" />
        </svg>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A9E9D]">
              REFERENCE ARCHITECTURE
            </p>
            <h2 className="mt-2 text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-white sm:text-[40px]">
              <span className="block">Layers, boundaries and</span>
              <span className="block">responsibilities</span>
            </h2>
          </div>

          <div className="rounded-[24px] border border-[#143739] bg-[#041B1D]/90 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.45)] sm:p-7 lg:p-8">
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
              {/* Trust Boundary Tiers */}
              <div className="rounded-[20px] border border-dashed border-[#C7A152]/65 p-4 sm:p-6 lg:col-span-9">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5B85C]">
                  TRUST BOUNDARY
                </p>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
                  <div className="flex flex-col gap-3 lg:col-span-10">
                    {ARCHITECTURE_TIERS.map((tier) => (
                      <div
                        key={tier.id}
                        className={`flex flex-col justify-between gap-3 rounded-[14px] border border-[#1A4346] border-l-[4px] ${tier.accentClass} bg-[#062325]/90 px-5 py-3.5 sm:flex-row sm:items-center`}
                      >
                        <div>
                          <h3 className="text-[14.5px] font-bold text-white">
                            {tier.title}
                          </h3>
                          <p className="text-[11.5px] text-[#8DA9A8]">
                            {tier.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="h-8 w-14 rounded-[7px] border border-[#22585A] bg-[#082D30]" />
                          <span className="h-8 w-14 rounded-[7px] border border-[#22585A] bg-[#082D30]" />
                          <span className="h-8 w-14 rounded-[7px] border border-[#22585A] bg-[#082D30]" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Vertical Rail */}
                  <div className="flex items-center justify-center rounded-[14px] border border-[#195E5B] bg-[#062A2C] px-3 py-5 lg:col-span-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#2DD4BF] lg:[writing-mode:vertical-rl] lg:rotate-180">
                      IDENTITY &bull; SECURITY &bull; AUDIT
                    </span>
                  </div>
                </div>
              </div>

              {/* Responsibility Legend */}
              <div className="flex flex-col justify-center px-2 lg:col-span-3">
                <h3 className="text-[15px] font-bold text-white">
                  Responsibility
                </h3>

                <ul className="mt-4 space-y-3 text-[12.5px] text-[#C8DDDD]">
                  <li className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 rounded-[3px] bg-[#185C5E]" />
                    <span>Provider-managed</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 rounded-[3px] bg-[#B8DCD8]" />
                    <span>Shared</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-3.5 w-3.5 rounded-[3px] bg-[#25DFC6]" />
                    <span>Customer-managed</span>
                  </li>
                </ul>

                <p className="mt-5 text-[11px] leading-[1.5] text-[#C4A052]">
                  Split varies by
                  <br />
                  model and contract
                </p>
              </div>
            </div>
          </div>

          {/* Bottom 4 Summary Cards */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ARCHITECTURE_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="rounded-[12px] border border-[#143739] bg-[#051B1D] px-5 py-4"
              >
                <h3 className="text-[13.5px] font-bold text-white">
                  {tier.title}
                </h3>
                <p className="mt-1 text-[11.5px] text-[#849F9E]">
                  {tier.footerSummary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Security & Compliance */}
      <section
        id="security"
        className="w-full bg-white py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                SECURITY &amp; COMPLIANCE
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Controls to evaluate
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Certifications are evidence-gated &mdash; none are shown on this
              page.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SECURITY_CONTROLS.map((ctrl) => {
              const Icon = ctrl.icon;
              return (
                <article
                  key={ctrl.id}
                  className="rounded-[14px] border border-[#E6ECEC] bg-white p-5 shadow-[0_6px_18px_rgba(7,32,34,0.04)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#072426] text-[#2DD4BF]">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-4 text-[14.5px] font-bold text-[#072022]">
                    {ctrl.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[1.5] text-[#5D7375]">
                    {ctrl.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-[12px] border border-dashed border-[#A7DDD6] bg-[#F5FBFA] px-5 py-3.5 text-[12.5px] text-[#284443]">
            <Award
              className="h-4 w-4 shrink-0 text-[#0F766E]"
              strokeWidth={2}
            />
            <p>
              No certifications or attestations are claimed. See{" "}
              <a
                href="#"
                className="font-semibold text-[#0F766E] underline underline-offset-2"
              >
                Security
              </a>{" "}
              for published information.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Resilience & Operations */}
      <section
        id="resilience"
        className="w-full bg-[#F1F9F8] py-16 text-[#072022] sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                RESILIENCE &amp; OPERATIONS
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Questions to settle before go-live
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Illustrative readiness questions. No recovery targets or uptime
              are promised.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Image Panel */}
            <div className="relative min-h-[320px] overflow-hidden rounded-[18px] bg-[#072022] shadow-[0_10px_26px_rgba(7,32,34,0.08)] lg:col-span-5">
              <img
                src="/infra/11.png"
                alt="Operations engineer inspecting hardware rack and laptop diagnostics"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Right Readiness Cards */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-7">
              {READINESS_QUESTIONS.map((item) => {
                const Icon = item.icon;
                const isOpen = openQuestionId === item.id;

                return (
                  <div
                    key={item.id}
                    className="rounded-[12px] border border-[#DCEAE8] bg-white shadow-[0_4px_14px_rgba(7,32,34,0.03)] transition-colors hover:border-[#99D6CE]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenQuestionId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-3.5 px-5 py-4 text-left"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#E6F4F2] text-[#0F766E]">
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      </div>
                      <span className="text-[13.5px] font-bold text-[#072022]">
                        {item.question}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pl-[62px] text-[12px] leading-[1.55] text-[#5D7375]">
                        {item.detail}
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
