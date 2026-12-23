"use client";

import { Cloud, Server } from "lucide-react";

const NAV_LINKS = [
  { label: "Models", href: "#models" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Architecture", href: "#architecture" },
  { label: "Security", href: "#security" },
  { label: "Resilience", href: "#resilience" },
  { label: "Migration", href: "#migration" },
  { label: "Cost", href: "#cost" },
  { label: "FAQ", href: "#faq" },
  { label: "Talk to us", href: "#talk-to-us" },
] as const;

const DEPLOYMENT_MODELS = [
  {
    id: "public",
    title: "Public",
    description: "Shared provider infrastructure, consumed as a service.",
    question: "Ask: Which data can run here?",
    diagram: "public",
  },
  {
    id: "private",
    title: "Private",
    description: "Dedicated infrastructure for one organization.",
    question: "Ask: Who operates and maintains it?",
    diagram: "private",
  },
  {
    id: "hybrid",
    title: "Hybrid",
    description: "On-premises and cloud working together.",
    question: "Ask: How do the environments connect?",
    diagram: "hybrid",
  },
  {
    id: "multi-cloud",
    title: "Multi-cloud",
    description: "More than one cloud environment in use.",
    question: "Ask: How is governance kept consistent?",
    diagram: "multi-cloud",
  },
] as const;

function ModelDiagram({
  kind,
}: {
  kind: "public" | "private" | "hybrid" | "multi-cloud";
}) {
  if (kind === "public") {
    return (
      <div className="relative flex h-[176px] w-full flex-col items-center justify-center rounded-t-[16px] bg-[#E3F5F2] px-6 pt-3">
        <Cloud
          className="h-16 w-20 fill-[#25DFC6] text-[#25DFC6]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 180 44"
          className="mt-1 h-[38px] w-[160px]"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="90"
            y1="0"
            x2="34"
            y2="28"
            stroke="#185C5E"
            strokeWidth="1.75"
          />
          <line
            x1="90"
            y1="0"
            x2="90"
            y2="34"
            stroke="#185C5E"
            strokeWidth="1.75"
          />
          <line
            x1="90"
            y1="0"
            x2="146"
            y2="28"
            stroke="#185C5E"
            strokeWidth="1.75"
          />
          <circle cx="34" cy="30" r="5" fill="#185C5E" />
          <circle cx="90" cy="36" r="5" fill="#185C5E" />
          <circle cx="146" cy="30" r="5" fill="#185C5E" />
        </svg>
      </div>
    );
  }

  if (kind === "private") {
    return (
      <div className="relative flex h-[176px] w-full items-center justify-center rounded-t-[16px] bg-[#E3F5F2] px-6">
        <div className="flex h-[118px] w-[176px] items-center justify-center rounded-[14px] border border-dashed border-[#E3BE62]">
          <Cloud
            className="h-16 w-20 fill-[#185C5E] text-[#185C5E]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }

  if (kind === "hybrid") {
    return (
      <div className="relative flex h-[176px] w-full items-center justify-center gap-3 rounded-t-[16px] bg-[#E3F5F2] px-6">
        <div className="flex h-[72px] w-[42px] flex-col justify-between rounded-[7px] bg-[#0B292B] p-2">
          <span className="h-1.5 w-full rounded-sm bg-[#1D5A5C]" />
          <span className="h-1.5 w-full rounded-sm bg-[#1D5A5C]" />
          <span className="h-1.5 w-full rounded-sm bg-[#1D5A5C]" />
          <span className="sr-only">
            <Server />
          </span>
        </div>
        <div className="w-[54px] border-t-2 border-dashed border-[#1E7A76]" />
        <Cloud
          className="h-14 w-16 fill-[#25DFC6] text-[#25DFC6]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-[176px] w-full items-center justify-center rounded-t-[16px] bg-[#E3F5F2] px-6">
      <div className="flex items-center">
        <Cloud
          className="h-14 w-16 fill-[#25DFC6] text-[#25DFC6]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <div className="relative -mx-1 flex items-center">
          <span className="h-0.5 w-4 border-t-2 border-dashed border-[#1E7A76]" />
          <span className="h-4 w-4 rounded-full bg-[#F6C869]" />
          <span className="h-0.5 w-4 border-t-2 border-dashed border-[#1E7A76]" />
        </div>
        <Cloud
          className="h-14 w-16 fill-[#76B5B0] text-[#76B5B0]"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function CloudModelsSection() {
  return (
    <>
      {/* Sub-Navigation Bar */}
      <section className="w-full border-b border-[#E5ECEC] bg-white">
        <div className="mx-auto max-w-[1400px] overflow-x-auto px-6 sm:px-10 lg:px-14">
          <nav
            aria-label="Cloud sections"
            className="flex items-center gap-7 whitespace-nowrap py-4 text-[12.5px] font-medium text-[#52686A]"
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

      {/* Cloud Model Overview */}
      <section
        id="models"
        className="w-full bg-white py-14 text-[#072022] sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5B7274]">
                CLOUD MODEL OVERVIEW
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072022] sm:text-[38px]">
                Four ways to deploy
              </h2>
            </div>
            <p className="max-w-[400px] text-[13px] leading-[1.55] text-[#5B7274] lg:pb-1">
              Evaluation categories, not offerings. The right model depends on
              your workloads and constraints.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DEPLOYMENT_MODELS.map((model) => (
              <article
                key={model.id}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7EFEF] bg-white shadow-[0_8px_24px_rgba(7,32,34,0.05)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(7,32,34,0.09)]"
              >
                <ModelDiagram kind={model.diagram} />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-[16px] font-bold text-[#072022]">
                      {model.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#5B7274]">
                      {model.description}
                    </p>
                  </div>

                  <a
                    href="#"
                    className="mt-5 inline-block text-[11.5px] font-semibold text-[#176865] transition-colors duration-200 hover:text-[#0B3C3A]"
                  >
                    {model.question}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
