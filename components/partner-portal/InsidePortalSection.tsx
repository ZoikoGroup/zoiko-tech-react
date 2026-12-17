"use client";

import { useState } from "react";

type PortalAreaId =
  | "dashboard"
  | "resources"
  | "technical"
  | "commercial"
  | "program"
  | "support"
  | "admin";

interface PortalArea {
  id: PortalAreaId;
  label: string;
  navCondition?: string;
  navIcon: string;
  cardIcon: string;
  description: string;
  badge: string;
  badgeTone: "teal" | "amber";
  previewPanels: { title: string; body: string }[];
}

const PORTAL_AREAS: PortalArea[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    navIcon: "/partner-portal/icon-nav-dashboard.svg",
    cardIcon: "/partner-portal/icon-portal-dashboard.svg",
    description:
      "Approved alerts, tasks and resources \u2014 no invented metrics.",
    badge: "EVERY PARTNER USER",
    badgeTone: "teal",
    previewPanels: [
      {
        title: "Tasks",
        body: "Approved tasks for your organization appear here.",
      },
      { title: "Resources", body: "Entitled documents only." },
      { title: "Notices", body: "Approved partner notices." },
      {
        title: "Need help?",
        body: "Help & Support \u00b7 Contact Support \u00b7 System Status",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    navIcon: "/partner-portal/icon-nav-resources.svg",
    cardIcon: "/partner-portal/icon-portal-resources.svg",
    description:
      "Program, technical and commercial documents you\u2019re entitled to.",
    badge: "IF ENTITLED",
    badgeTone: "teal",
    previewPanels: [
      {
        title: "Entitled documents",
        body: "Files scoped strictly to your organization\u2019s approved entitlements.",
      },
      {
        title: "Guides",
        body: "Onboarding briefs and operational references.",
      },
      {
        title: "Brand & press",
        body: "Approved co-marketing assets when granted.",
      },
      {
        title: "Entitlement check",
        body: "Verified on every download request on the server.",
      },
    ],
  },
  {
    id: "technical",
    label: "Technical",
    navCondition: "if enabled",
    navIcon: "/partner-portal/icon-nav-technical.svg",
    cardIcon: "/partner-portal/icon-portal-technical.svg",
    description: "Integration resources, docs and environments.",
    badge: "ONLY IF ENABLED",
    badgeTone: "amber",
    previewPanels: [
      {
        title: "Integration specifications",
        body: "API schemas, sandbox links and test credentials scoped to your tenant.",
      },
      { title: "Environments", body: "Approved integration sandboxes." },
      { title: "Change notices", body: "Deprecations and version timelines." },
      {
        title: "Technical contacts",
        body: "Escalation paths assigned to your partnership tier.",
      },
    ],
  },
  {
    id: "commercial",
    label: "Commercial",
    navCondition: "if enabled",
    navIcon: "/partner-portal/icon-nav-commercial.svg",
    cardIcon: "/partner-portal/icon-portal-commercial.svg",
    description: "Governed opportunity or referral workflows.",
    badge: "ONLY IF ENABLED",
    badgeTone: "amber",
    previewPanels: [
      {
        title: "Governed workflows",
        body: "Structured opportunity registration and commercial review submissions.",
      },
      { title: "Referrals", body: "Track approved referral records." },
      { title: "Terms", body: "Applicable commercial schedules." },
      {
        title: "Approval state",
        body: "Changes require explicit review before taking effect.",
      },
    ],
  },
  {
    id: "program",
    label: "Program",
    navCondition: "if enabled",
    navIcon: "/partner-portal/icon-nav-program.svg",
    cardIcon: "/partner-portal/icon-portal-program.svg",
    description: "Benefits, certification or enablement resources.",
    badge: "ONLY IF APPROVED",
    badgeTone: "amber",
    previewPanels: [
      {
        title: "Enablement track",
        body: "Training modules and readiness checklists for partner teams.",
      },
      { title: "Certifications", body: "Current team credentials." },
      { title: "Benefits", body: "Approved tier benefits." },
      {
        title: "Program updates",
        body: "Verified announcements for enrolled partners.",
      },
    ],
  },
  {
    id: "support",
    label: "Support",
    navIcon: "/partner-portal/icon-nav-support.svg",
    cardIcon: "/partner-portal/icon-portal-support.svg",
    description:
      "Links to Help & Support, Contact Support and System Status.",
    badge: "EVERY PARTNER USER",
    badgeTone: "teal",
    previewPanels: [
      {
        title: "Help routes",
        body: "Direct links to Help & Support, Contact Support and System Status.",
      },
      { title: "Active guidance", body: "Account and verification assistance." },
      { title: "Service health", body: "Live platform status indicators." },
      {
        title: "Partner admin contact",
        body: "Internal escalation for role or invitation changes.",
      },
    ],
  },
  {
    id: "admin",
    label: "Admin",
    navCondition: "if enabled",
    navIcon: "/partner-portal/icon-nav-admin.svg",
    cardIcon: "/partner-portal/icon-portal-admin.svg",
    description: "Users, roles and invitations for your organization.",
    badge: "PARTNER ADMINS \u00b7 STEP-UP SIGN-IN",
    badgeTone: "amber",
    previewPanels: [
      {
        title: "Member directory",
        body: "Active partner users and pending invitations for your organization.",
      },
      { title: "Roles", body: "Assign least-privilege workspace roles." },
      { title: "Invitations", body: "Send or revoke user access." },
      {
        title: "Step-up verification",
        body: "Sensitive admin actions prompt fresh identity verification.",
      },
    ],
  },
];

export default function InsidePortalSection() {
  const [selectedId, setSelectedId] = useState<PortalAreaId>("dashboard");

  const activeArea =
    PORTAL_AREAS.find((area) => area.id === selectedId) ?? PORTAL_AREAS[0];
  const [topPanel, midLeftPanel, midRightPanel, bottomPanel] =
    activeArea.previewPanels;

  return (
    <section
      className="py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 250, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          Inside the portal
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          A workspace shaped by your entitlements
        </h2>

        <p className="mt-2 max-w-[680px] font-poppins text-[16px] leading-[26.39px] text-[#51666A]">
          An illustrative layout. Areas appear only if your organization is
          entitled to them &mdash; and every request is checked again on the
          server.
        </p>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10">
          {/* Left column: Dark portal mockup + team workspace photo */}
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[22px] border border-[#2B4B4E] bg-[#0A2124] shadow-[0_40px_80px_0_rgba(1,34,38,0.25)]">
              {/* Mockup Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E3A3D] px-5 py-3.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-plus-jakarta text-[14px] font-extrabold text-white">
                    Partner Portal
                  </span>
                  <span className="rounded-full bg-[#2FE0C8]/[0.12] px-3 py-0.5 font-poppins text-[12px] leading-[1.65em] text-[#7FF0DD]">
                    Your organization
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedId("support")}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#2B4B4E] px-2.5 py-1.5 font-poppins text-[12.5px] text-[#D8E9E7] transition-colors hover:border-[#7FF0DD]/50"
                  >
                    <img
                      src="/partner-portal/icon-mockup-profile.svg"
                      alt=""
                      width={15}
                      height={15}
                    />
                    <span>Profile &amp; security</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedId("dashboard")}
                    className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#2B4B4E] px-2.5 py-1.5 font-poppins text-[12.5px] text-[#D8E9E7] transition-colors hover:border-[#7FF0DD]/50"
                  >
                    <img
                      src="/partner-portal/icon-mockup-signout.svg"
                      alt=""
                      width={15}
                      height={15}
                    />
                    <span>Sign out</span>
                  </button>
                </div>
              </div>

              {/* Mockup Body */}
              <div className="grid grid-cols-1 sm:grid-cols-[201px_minmax(0,1fr)]">
                {/* Sidebar Nav */}
                <nav
                  aria-label="Portal workspace preview navigation"
                  className="space-y-2 border-b border-[#1E3A3D] p-3 sm:border-b-0 sm:border-r"
                >
                  {PORTAL_AREAS.map((area) => {
                    const isActive = area.id === selectedId;
                    const isConditional = Boolean(area.navCondition);

                    return (
                      <button
                        key={area.id}
                        type="button"
                        onClick={() => setSelectedId(area.id)}
                        className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-left transition-colors ${
                          isActive
                            ? "bg-[#2FE0C8]/[0.14] text-white"
                            : isConditional
                              ? "border border-dashed border-[#2B4B4E] text-[#7FA9A5] hover:border-[#7FF0DD]/40 hover:text-[#D8E9E7]"
                              : "text-[#B8D3D0] hover:bg-white/[0.04] hover:text-white"
                        }`}
                      >
                        <img
                          src={area.navIcon}
                          alt=""
                          width={16}
                          height={16}
                          className="shrink-0"
                        />
                        <span className="font-poppins text-[13.5px] font-medium">
                          {area.label}
                        </span>
                        {area.navCondition && (
                          <span className="ml-auto font-poppins text-[10px] leading-[1.2] text-[#7FA9A5]">
                            {area.navCondition}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>

                {/* Preview Panels */}
                <div className="relative flex flex-col justify-between p-5 pb-11">
                  <div className="space-y-3.5">
                    <div className="rounded-[14px] border border-dashed border-[#2B4B4E] p-4">
                      <p className="font-plus-jakarta text-[14px] font-bold text-[#D8E9E7]">
                        {topPanel.title}
                      </p>
                      <p className="mt-1 font-poppins text-[13px] leading-[20px] text-[#7FA9A5]">
                        {topPanel.body}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div className="rounded-[14px] border border-[#D5E8E6]/[0.25] p-4">
                        <p className="font-plus-jakarta text-[14px] font-bold text-[#D8E9E7]">
                          {midLeftPanel.title}
                        </p>
                        <p className="mt-1 font-poppins text-[13px] leading-[20px] text-[#7FA9A5]">
                          {midLeftPanel.body}
                        </p>
                      </div>
                      <div className="rounded-[14px] border border-[#D5E8E6]/[0.25] p-4">
                        <p className="font-plus-jakarta text-[14px] font-bold text-[#D8E9E7]">
                          {midRightPanel.title}
                        </p>
                        <p className="mt-1 font-poppins text-[13px] leading-[20px] text-[#7FA9A5]">
                          {midRightPanel.body}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-[14px] border border-dashed border-[#2B4B4E] p-4">
                      <p className="font-plus-jakarta text-[14px] font-bold text-[#D8E9E7]">
                        {bottomPanel.title}
                      </p>
                      <p className="mt-1 font-poppins text-[13px] leading-[20px] text-[#7FA9A5]">
                        {bottomPanel.body}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-right font-poppins text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FA9A5]">
                    ILLUSTRATIVE &middot; NO REAL DATA
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[22px]">
              <img
                src="/partner-portal/portal-team-workspace.webp"
                alt="Team collaborating at a shared workspace"
                className="h-[240px] w-full object-cover sm:h-[368px]"
              />
            </div>
          </div>

          {/* Right column: 7 entitlement cards */}
          <ul className="space-y-3.5">
            {PORTAL_AREAS.map((area) => {
              const isSelected = area.id === selectedId;

              return (
                <li key={area.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(area.id)}
                    className={`flex w-full items-start gap-4 rounded-[14px] border bg-white p-4 text-left transition-all ${
                      isSelected
                        ? "border-[#1E6E73] ring-1 ring-[#1E6E73]/25 shadow-[0_12px_28px_0_rgba(1,34,38,0.08)]"
                        : "border-[#D5E8E6] hover:border-[#1E6E73]/50"
                    }`}
                  >
                    <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] border border-[#D5E8E6] bg-[#EEFAF8]">
                      <img
                        src={area.cardIcon}
                        alt=""
                        width={20}
                        height={20}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-plus-jakarta text-[15.5px] font-bold leading-[1.3em] text-[#012226]">
                        {area.label}
                      </h3>
                      <p className="mt-1 font-poppins text-[13.5px] leading-[20px] text-[#51666A]">
                        {area.description}
                      </p>
                      <p
                        className={`mt-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.08em] ${
                          area.badgeTone === "amber"
                            ? "text-[#8A5A07]"
                            : "text-[#1E6E73]"
                        }`}
                      >
                        {area.badge}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
