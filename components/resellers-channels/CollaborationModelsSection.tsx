"use client";

import Image from "next/image";
import { useState } from "react";

interface ChannelModel {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  badgeText: string;
  badgeStyle: "exploratory" | "conditional";
  dashedCard?: boolean;
  details: {
    term: string;
    value: string;
  }[];
}

const channelModels: ChannelModel[] = [
  {
    id: "resale",
    title: "Resale",
    description:
      "An organization buys and resells approved Zoiko Tech offerings to its own customers.",
    image: "/resellers-channels/model-resale.webp",
    icon: "/resellers-channels/icon-model-resale.svg",
    badgeText: "Exploratory",
    badgeStyle: "exploratory",
    details: [
      {
        term: "Typically involves",
        value: "Your own customer relationship and billing",
      },
      {
        term: "Agreed through",
        value: "A separate, signed agreement — if approved",
      },
      {
        term: "Territory",
        value: "Not stated; no exclusivity implied",
      },
    ],
  },
  {
    id: "distribution",
    title: "Distribution",
    description:
      "A distributor makes approved offerings available to a network of downstream resellers.",
    image: "/resellers-channels/model-distribution.webp",
    icon: "/resellers-channels/icon-model-distribution.svg",
    badgeText: "Exploratory",
    badgeStyle: "exploratory",
    details: [
      {
        term: "Typically involves",
        value: "Supporting other resellers in your network",
      },
      {
        term: "Agreed through",
        value: "A separate, signed agreement — if approved",
      },
      {
        term: "Territory",
        value: "Not stated; no exclusivity implied",
      },
    ],
  },
  {
    id: "referral",
    title: "Referral",
    description:
      "An organization introduces potential customers, while Zoiko Tech manages the customer relationship.",
    image: "/resellers-channels/model-referral.webp",
    icon: "/resellers-channels/icon-model-referral.svg",
    badgeText: "Exploratory",
    badgeStyle: "exploratory",
    details: [
      {
        term: "Typically involves",
        value: "Introductions, not resale or billing",
      },
      {
        term: "Agreed through",
        value: "A separate, signed agreement — if approved",
      },
      {
        term: "Compensation",
        value: "None published; nothing is implied",
      },
    ],
  },
  {
    id: "services-led",
    title: "Services-led channel",
    description:
      "A service provider pairs its own services with approved Zoiko Tech offerings.",
    image: "/resellers-channels/model-services.webp",
    icon: "/resellers-channels/icon-model-services.svg",
    badgeText: "Conditional",
    badgeStyle: "conditional",
    dashedCard: true,
    details: [
      {
        term: "Typically involves",
        value: "Your implementation or managed services",
      },
      {
        term: "Availability",
        value: "Shown only if the program registry supports it",
      },
      {
        term: "Territory",
        value: "Not stated; no exclusivity implied",
      },
    ],
  },
];

export function CollaborationModelsSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="models"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Section header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Collaboration models
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Four ways a channel relationship might work
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Exploratory categories, explained simply. Availability, eligibility
            and terms are confirmed only through review and a signed agreement.
          </p>
        </div>

        {/* 4 model cards */}
        <div className="grid grid-cols-1 items-start gap-[20px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
          {channelModels.map((model) => {
            const isOpen = Boolean(openIds[model.id]);
            const isConditional = model.badgeStyle === "conditional";

            return (
              <article
                key={model.id}
                className={`flex min-h-[411.61px] flex-col overflow-hidden rounded-[22px] border bg-white ${
                  model.dashedCard
                    ? "border-dashed border-[#D5E8E6]"
                    : "border-[#D5E8E6]"
                }`}
              >
                {/* Top visual header */}
                <div
                  className="relative h-[170px] w-full shrink-0 overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={model.image}
                    alt={model.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 279px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(1, 34, 38, 0.1) 0%, rgba(1, 34, 38, 0.7) 100%)",
                    }}
                  />

                  {/* Status pill top-right */}
                  <span
                    className={`absolute right-[14px] top-[14px] inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                      isConditional
                        ? "bg-[#EAF0FF] text-[#304C9A]"
                        : "bg-[#E6F6F3] text-[#17585C]"
                    }`}
                  >
                    <span
                      className={`h-[6px] w-[6px] rounded-full ${
                        isConditional ? "bg-[#304C9A]" : "bg-[#17585C]"
                      }`}
                    />
                    {model.badgeText}
                  </span>

                  {/* Icon badge bottom-left */}
                  <div className="absolute bottom-[16px] left-[18px] flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-[#2FE0C8]">
                    <Image src={model.icon} alt="" width={24} height={24} />
                  </div>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col gap-[10px] p-[22px]">
                  <h3 className="font-plus-jakarta text-[21px] font-bold leading-[23.52px] tracking-[-0.025em] text-[#0B1F22]">
                    {model.title}
                  </h3>

                  <p className="font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                    {model.description}
                  </p>

                  {/* Accordion trigger & details */}
                  <div className="mt-auto border-t border-[#D5E8E6] pt-[12px]">
                    <button
                      type="button"
                      onClick={() => toggleCard(model.id)}
                      aria-expanded={isOpen}
                      className="flex h-[44px] w-full cursor-pointer items-center justify-between text-left font-poppins text-[14.5px] font-semibold leading-[23.92px] text-[#1E6E73]"
                    >
                      <span>What it might involve</span>
                      <Image
                        src="/resellers-channels/icon-chevron-teal.svg"
                        alt=""
                        width={16}
                        height={16}
                        className={`shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <dl className="flex flex-col gap-[10px] pt-[6px]">
                        {model.details.map((row) => (
                          <div key={row.term}>
                            <dt className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                              {row.term}
                            </dt>
                            <dd className="mt-[2px] font-poppins text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom amber notice (#1649:4433) */}
        <div className="mt-[22px] flex items-start gap-[12px] rounded-[12px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <Image
            src="/resellers-channels/icon-info-amber.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] shrink-0"
          />
          <p className="font-poppins text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
            No margins, discounts, incentives, territory exclusivity or
            geographic coverage are published. Any terms would come only from a
            separate, legally reviewed agreement.
          </p>
        </div>
      </div>
    </section>
  );
}
