"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";

interface HelpMatch {
  label: string;
  description: string;
  href: string;
  keywords: string[];
}

const HELP_INDEX: HelpMatch[] = [
  {
    label: "Account & access",
    description: "Sign-in, permissions and account settings.",
    href: "#browse-by-topic",
    keywords: ["sign-in", "sign in", "login", "password", "reset", "access", "permission", "account"],
  },
  {
    label: "Billing guidance",
    description: "Understand invoices and payment questions.",
    href: "#browse-by-topic",
    keywords: ["invoice", "billing", "payment", "receipt", "subscription", "charge"],
  },
  {
    label: "Technical & developer documentation",
    description: "Documentation, APIs and SDKs.",
    href: "/documentation",
    keywords: ["api", "sdk", "doc", "docs", "developer", "integration", "webhook", "technical"],
  },
  {
    label: "System Status",
    description: "Check whether a service is having live issues.",
    href: "/status-dashboard",
    keywords: ["status", "down", "outage", "incident", "uptime", "health", "error"],
  },
  {
    label: "Product & platform help",
    description: "Guides for Zoiko AI, ZoikoNex, ZoikoAssure, ZoikoPay and more.",
    href: "#browse-by-platform",
    keywords: ["platform", "zoiko", "guide", "product", "setup", "configuration"],
  },
  {
    label: "Partner Portal",
    description: "Approved partners: sign in to your partner workspace.",
    href: "/partner-portal",
    keywords: ["partner", "portal", "reseller", "invitation", "entitlement"],
  },
  {
    label: "Security & Trust / Responsible Disclosure",
    description: "Report vulnerabilities and find trust information.",
    href: "/cybersecurity-protection",
    keywords: ["security", "vulnerability", "trust", "disclosure", "privacy", "phishing"],
  },
  {
    label: "Contact Support",
    description: "Send a support request when self-service doesn\u2019t solve it.",
    href: "/company-contact-us",
    keywords: ["contact", "support", "ticket", "help", "escalate", "issue"],
  },
];

const QUICK_PILLS = [
  {
    href: "#browse-by-platform",
    icon: "/help-and-support/icon-pill-platform.svg",
    label: "Browse by platform",
  },
  {
    href: "#browse-by-topic",
    icon: "/help-and-support/icon-pill-topic.svg",
    label: "Browse by topic",
  },
  {
    href: "/status-dashboard",
    icon: "/help-and-support/icon-pill-status.svg",
    label: "View System Status",
  },
  {
    href: "/company-contact-us",
    icon: "/help-and-support/icon-pill-contact.svg",
    label: "Contact Support",
  },
];

const HUB_NODES = [
  {
    label: "Platform help",
    href: "#browse-by-platform",
    icon: "/help-and-support/icon-hub-platform.svg",
    positionClass: "sm:left-1/2 sm:top-[18px] sm:-translate-x-1/2",
  },
  {
    label: "Developer docs",
    href: "/documentation",
    icon: "/help-and-support/icon-hub-docs.svg",
    positionClass: "sm:right-[8px] sm:top-[104px]",
  },
  {
    label: "System Status",
    href: "/status-dashboard",
    icon: "/help-and-support/icon-hub-status.svg",
    positionClass: "sm:right-[8px] sm:bottom-[96px]",
  },
  {
    label: "Contact Support",
    href: "/company-contact-us",
    icon: "/help-and-support/icon-hub-contact.svg",
    positionClass: "sm:left-1/2 sm:bottom-[18px] sm:-translate-x-1/2",
  },
  {
    label: "Security & Trust",
    href: "/trust-center",
    icon: "/help-and-support/icon-hub-security.svg",
    positionClass: "sm:left-[8px] sm:bottom-[96px]",
  },
  {
    label: "Account & billing",
    href: "#browse-by-topic",
    icon: "/help-and-support/icon-hub-billing.svg",
    positionClass: "sm:left-[8px] sm:top-[104px]",
  },
];

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = (submittedQuery || query).trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return HELP_INDEX.filter((item) => {
      const haystack = `${item.label} ${item.description} ${item.keywords.join(" ")}`.toLowerCase();
      return tokens.some((token) => haystack.includes(token));
    }).slice(0, 4);
  }, [query, submittedQuery]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query.trim());
  };

  return (
    <section
      className="relative overflow-hidden border-b border-[#D5E8E6]"
      style={{
        background:
          "linear-gradient(180deg, rgba(238, 250, 248, 1) 0%, rgba(247, 252, 251, 1) 70%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <img
        src="/help-and-support/hero-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.06]"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 py-12 sm:px-8 lg:py-[54px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-12">
          {/* Left column: Heading + Search + Quick pills */}
          <div>
            <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
              Support &amp; Portals
            </p>

            <h1 className="mt-2.5 font-plus-jakarta text-[44px] font-bold leading-[1em] tracking-[-0.035em] text-[#012226] sm:text-[60px] lg:text-[72px]">
              Help &amp; Support
            </h1>

            <p className="mt-3 max-w-[580px] font-poppins text-[17px] leading-[29px] text-[#51666A] sm:text-[18.5px] sm:leading-[30.52px]">
              Find the right Zoiko Tech help path, from self-service guidance
              and technical documentation to service status and support
              escalation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6">
              <label
                htmlFor="help-search-input"
                className="block font-poppins text-[15px] font-semibold leading-[1.65em] text-[#012226]"
              >
                Search help
              </label>

              <div className="mt-2 flex flex-col gap-2 rounded-[18px] border border-[#BFD6D3] bg-white p-2 shadow-[0_20px_44px_0_rgba(1,34,38,0.1)] sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-center gap-2.5 pl-2.5">
                  <img
                    src="/help-and-support/icon-search.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="shrink-0"
                  />
                  <input
                    id="help-search-input"
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (!e.target.value.trim()) setSubmittedQuery("");
                    }}
                    placeholder="e.g. reset sign-in, invoice, API"
                    className="h-[44px] w-full min-w-0 bg-transparent font-poppins text-[16px] text-[#012226] placeholder:text-[#757575] focus:outline-none sm:text-[17px]"
                  />
                </div>

                <button
                  type="submit"
                  className="h-[48px] shrink-0 rounded-[12px] bg-[#1E6E73] px-5 font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#16575b]"
                >
                  Search
                </button>
              </div>

              {(query.trim().length > 0 || submittedQuery.length > 0) && (
                <div className="mt-2.5 rounded-[14px] border border-[#D5E8E6] bg-white p-3 shadow-sm">
                  {searchResults.length > 0 ? (
                    <ul className="space-y-1.5">
                      {searchResults.map((match) => (
                        <li key={match.label}>
                          <Link
                            href={match.href}
                            className="flex flex-col rounded-[10px] px-3 py-2 transition-colors hover:bg-[#EEFAF8]"
                          >
                            <span className="font-plus-jakarta text-[14px] font-bold text-[#012226]">
                              {match.label}
                            </span>
                            <span className="font-poppins text-[12.5px] text-[#51666A]">
                              {match.description}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-2 py-1 font-poppins text-[13px] text-[#51666A]">
                      No direct match found. Try{" "}
                      <Link
                        href="/company-contact-us"
                        className="font-semibold text-[#1E6E73] underline underline-offset-2"
                      >
                        Contact Support
                      </Link>{" "}
                      or browse topics below.
                    </p>
                  )}
                </div>
              )}

              <div className="mt-2.5 flex items-start gap-2">
                <img
                  src="/help-and-support/icon-search-shield.svg"
                  alt=""
                  width={15}
                  height={20}
                  className="mt-0.5 shrink-0"
                />
                <p className="font-poppins text-[13px] leading-[21.44px] text-[#51666A]">
                  Use product, topic or issue terms. Never enter passwords,
                  payment details, API secrets or other sensitive information.
                </p>
              </div>
            </form>

            <nav
              aria-label="Other ways to find help"
              className="mt-5 flex flex-wrap gap-2"
            >
              {QUICK_PILLS.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="inline-flex h-[40px] items-center gap-2 rounded-full border border-[#D5E8E6] bg-white px-3.5 font-poppins text-[13.5px] font-medium text-[#012226] transition-colors hover:border-[#1E6E73]/50 hover:bg-[#EEFAF8]"
                >
                  <img
                    src={pill.icon}
                    alt=""
                    width={15}
                    height={15}
                    className="shrink-0"
                  />
                  <span>{pill.label}</span>
                </Link>
              ))}
            </nav>
          </div>

          {/* Right column: Interactive Help Hub routing illustration */}
          <div
            className="relative overflow-hidden rounded-[32px] p-4 sm:p-[18px]"
            style={{
              background:
                "linear-gradient(154deg, rgba(221, 244, 242, 1) 0%, rgba(255, 255, 255, 1) 100%)",
            }}
          >
            <img
              src="/help-and-support/hub-card-bg.webp"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.22]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.85) 0%, rgba(238, 250, 248, 0.55) 100%)",
              }}
            />

            <div className="relative mx-auto min-h-[360px] w-full max-w-[472px] sm:h-[399px]">
              {/* Concentric circles and dashed routing spokes */}
              <svg
                viewBox="0 0 472 399"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
              >
                <circle
                  cx="236"
                  cy="199.5"
                  r="154"
                  stroke="rgba(30, 110, 115, 0.18)"
                  strokeWidth="1"
                  strokeDasharray="3.6 7.2"
                />
                <circle
                  cx="236"
                  cy="199.5"
                  r="100"
                  stroke="rgba(30, 110, 115, 0.12)"
                  strokeWidth="1"
                />
                <line
                  x1="236"
                  y1="45"
                  x2="236"
                  y2="199.5"
                  stroke="rgba(47, 224, 200, 0.7)"
                  strokeWidth="1.8"
                  strokeDasharray="5.4 5.4"
                />
                <line
                  x1="236"
                  y1="199.5"
                  x2="408"
                  y2="127"
                  stroke="rgba(47, 224, 200, 0.7)"
                  strokeWidth="1.8"
                  strokeDasharray="5.4 5.4"
                />
                <line
                  x1="236"
                  y1="199.5"
                  x2="408"
                  y2="272"
                  stroke="rgba(47, 224, 200, 0.7)"
                  strokeWidth="1.8"
                  strokeDasharray="5.4 5.4"
                />
                <line
                  x1="236"
                  y1="199.5"
                  x2="236"
                  y2="354"
                  stroke="rgba(47, 224, 200, 0.7)"
                  strokeWidth="1.8"
                  strokeDasharray="5.4 5.4"
                />
                <line
                  x1="64"
                  y1="272"
                  x2="236"
                  y2="199.5"
                  stroke="rgba(47, 224, 200, 0.7)"
                  strokeWidth="1.8"
                  strokeDasharray="5.4 5.4"
                />
                <line
                  x1="64"
                  y1="127"
                  x2="236"
                  y2="199.5"
                  stroke="rgba(47, 224, 200, 0.7)"
                  strokeWidth="1.8"
                  strokeDasharray="5.4 5.4"
                />
              </svg>

              {/* Center Hub Circle */}
              <div className="mx-auto mb-5 flex h-[92px] w-[92px] flex-col items-center justify-center rounded-full border-2 border-[#2FE0C8] bg-[#012226] shadow-[0_16px_36px_rgba(1,34,38,0.22)] sm:absolute sm:left-1/2 sm:top-1/2 sm:mb-0 sm:-translate-x-1/2 sm:-translate-y-1/2">
                <img
                  src="/help-and-support/icon-hub-center.svg"
                  alt=""
                  width={24}
                  height={24}
                />
                <span className="mt-1 font-inter text-[11.8px] font-bold text-white">
                  Help hub
                </span>
              </div>

              {/* 6 Route Nodes */}
              <div className="grid grid-cols-2 gap-2.5 sm:block">
                {HUB_NODES.map((node) => (
                  <Link
                    key={node.label}
                    href={node.href}
                    className={`flex h-[44px] items-center gap-2 rounded-full border border-[#BFE3DD] bg-white px-3.5 shadow-[0_6px_16px_rgba(1,34,38,0.06)] transition-all hover:border-[#1E6E73] hover:shadow-[0_10px_22px_rgba(1,34,38,0.12)] sm:absolute ${node.positionClass}`}
                  >
                    <img
                      src={node.icon}
                      alt=""
                      width={15}
                      height={15}
                      className="shrink-0"
                    />
                    <span className="whitespace-nowrap font-poppins text-[11.5px] font-bold text-[#012226]">
                      {node.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
