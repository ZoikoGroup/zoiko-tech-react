"use client";

import { useState } from "react";
import Image from "next/image";

const ROLES = [
  {
    id: "operations",
    label: "Operations",
    icon: "/workforce-productivity/icon-role-ops.svg",
    image: "/workforce-productivity/role-operations.webp",
    task: "Coordinate work across teams without chasing updates.",
    prerequisites: "Clear owners and a shared definition of “done”",
    benefit: "Less time on status checks",
    constraints: "Depends on teams adopting a shared workflow",
  },
  {
    id: "hr",
    label: "HR / people ops",
    icon: "/workforce-productivity/icon-role-hr.svg",
    image: "/workforce-productivity/pathway-collaboration.webp",
    task: "Coordinate joiner, mover and leaver handoffs across IT and operations.",
    prerequisites: "HR system remains the authoritative source of truth",
    benefit: "Fewer missed handoffs between departments",
    constraints: "Does not replace existing HR or payroll systems",
  },
  {
    id: "it",
    label: "IT",
    icon: "/workforce-productivity/icon-role-it.svg",
    image: "/workforce-productivity/pathway-automation.webp",
    task: "Maintain clear integration boundaries and access governance.",
    prerequisites: "Identity provider support and least-privilege roles",
    benefit: "Fewer duplicate records and manual access requests",
    constraints: "Supported integrations appear only once verified",
  },
  {
    id: "managers",
    label: "Managers",
    icon: "/workforce-productivity/icon-role-managers.svg",
    image: "/workforce-productivity/pathway-insights.webp",
    task: "Spot blocked handoffs early while keeping people in the loop.",
    prerequisites: "Agreed workflow checkpoints and review owners",
    benefit: "Clearer visibility without employee surveillance",
    constraints: "Workforce insights reflect workflow state, not monitoring",
  },
];

export default function WorkforceRolesSection() {
  const [activeId, setActiveId] = useState("operations");
  const activeRole = ROLES.find((r) => r.id === activeId) ?? ROLES[0];

  return (
    <section id="roles" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Role-based scenarios
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              What it could mean for your role
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Tasks, prerequisites, benefits and constraints — all illustrative.
          </p>
        </div>

        <div className="mt-[44px] grid min-h-[373.33px] grid-cols-1 overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white lg:grid-cols-[260px_1fr]">
          <div
            role="tablist"
            aria-label="Roles"
            className="flex flex-col gap-[6px] border-b-[0.8px] border-[#EFE4D2] bg-[#FBF8F2] p-[14px] lg:border-b-0 lg:border-r-[0.8px]"
          >
            {ROLES.map((role) => {
              const isActive = role.id === activeId;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(role.id)}
                  className={`flex h-[49.6px] cursor-pointer items-center gap-[10px] rounded-[12px] px-[14px] text-left font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold transition-colors ${
                    isActive
                      ? "bg-[#012226] text-white"
                      : "text-[#6B5A3A] hover:bg-[#EFE4D2]/50"
                  }`}
                >
                  <Image
                    src={role.icon}
                    alt=""
                    width={18}
                    height={18}
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive ? "" : "opacity-75"
                    }`}
                  />
                  <span>{role.label}</span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 md:grid-cols-2"
          >
            <div
              className="relative min-h-[240px] w-full md:min-h-[371.73px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={activeRole.image}
                alt={activeRole.label}
                fill
                sizes="(max-width: 768px) 100vw, 558px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col p-[30px]">
              <div>
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] text-[#8A5E00]">
                    Illustrative
                  </span>
                </span>
              </div>

              <h3 className="mt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[26.88px] tracking-[-0.025em] text-[#0B1F22]">
                {activeRole.label}
              </h3>

              <dl className="mt-[14px] grid gap-[14px]">
                <div>
                  <dt className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Task
                  </dt>
                  <dd className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                    {activeRole.task}
                  </dd>
                </div>

                <div>
                  <dt className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Prerequisites
                  </dt>
                  <dd className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                    {activeRole.prerequisites}
                  </dd>
                </div>

                <div>
                  <dt className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Potential benefit
                  </dt>
                  <dd className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                    {activeRole.benefit}
                  </dd>
                </div>

                <div>
                  <dt className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Constraints
                  </dt>
                  <dd className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                    {activeRole.constraints}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

