"use client";

import { useState } from "react";
import Image from "next/image";

const ESTATE_LAYERS = [
  {
    layerNum: 6,
    label: "LAYER 6",
    eyebrow: "Layer 6 of 6",
    title: "Product surfaces",
    icon: "/technology-strategy/icon-layer-6.svg",
    description:
      "Applications and experiences people use across Zoiko platforms.",
    bullets: ["Built on the layers below", "Shaped around domain needs"],
  },
  {
    layerNum: 5,
    label: "LAYER 5",
    eyebrow: "Layer 5 of 6",
    title: "Artificial intelligence",
    icon: "/technology-strategy/icon-layer-5.svg",
    description:
      "Governed models, agentic workflows and decision support designed with human accountability.",
    bullets: [
      "Monitored with human oversight",
      "Explicit scope and risk controls",
    ],
  },
  {
    layerNum: 4,
    label: "LAYER 4",
    eyebrow: "Layer 4 of 6",
    title: "Developer platform",
    icon: "/technology-strategy/icon-layer-4.svg",
    description:
      "Published APIs, SDKs and integration tooling for internal teams and external builders.",
    bullets: [
      "Availability labelled by maturity",
      "Consistent interface standards",
    ],
  },
  {
    layerNum: 3,
    label: "LAYER 3",
    eyebrow: "Layer 3 of 6",
    title: "Data & integration",
    icon: "/technology-strategy/icon-layer-3.svg",
    description:
      "Structured data pipelines and interoperability layers connecting platforms reliably.",
    bullets: [
      "Defined ownership and lineage",
      "Designed for cross-platform reuse",
    ],
  },
  {
    layerNum: 2,
    label: "LAYER 2",
    eyebrow: "Layer 2 of 6",
    title: "Identity & security",
    icon: "/technology-strategy/icon-layer-2.svg",
    description:
      "Authentication, access governance and core protective controls spanning every system.",
    bullets: [
      "Enforced across platform boundaries",
      "Auditable access and policy state",
    ],
  },
  {
    layerNum: 1,
    label: "LAYER 1",
    eyebrow: "Layer 1 of 6",
    title: "Cloud & infrastructure",
    icon: "/technology-strategy/icon-layer-1.svg",
    description:
      "Resilient compute, networking and operational foundations supporting global workloads.",
    bullets: [
      "Engineered for continuity and recovery",
      "Common baseline across deployments",
    ],
  },
];

export default function EstateMapSection() {
  const [selectedNum, setSelectedNum] = useState(6);
  const activeLayer =
    ESTATE_LAYERS.find((l) => l.layerNum === selectedNum) ?? ESTATE_LAYERS[0];

  return (
    <section
      id="estate-map"
      className="w-full bg-white py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="max-w-[760px] flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Technology estate map
          </p>
          <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            Six layers. One estate.
          </h2>
          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A] lg:whitespace-nowrap">
            A conceptual view of how Zoiko Tech’s technology fits together, from
            infrastructure up to
            <br className="hidden lg:block" /> the products people use. Select a
            layer to see more.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-[48px]">
          {/* Left interactive layer list */}
          <div className="flex flex-col gap-[14px]">
            <ol className="flex flex-col gap-[8px]">
              {ESTATE_LAYERS.map((layer) => {
                const isActive = layer.layerNum === selectedNum;
                return (
                  <li key={layer.layerNum}>
                    <button
                      type="button"
                      onClick={() => setSelectedNum(layer.layerNum)}
                      className={`w-full flex items-center gap-[14px] rounded-[16px] border px-[18px] py-[16px] text-left transition-all ${
                        isActive
                          ? "border-[#012226] bg-[#012226] shadow-[0px_14px_30px_0px_rgba(1,34,38,0.1)]"
                          : "border-[#D5E8E6] bg-white hover:border-[#1E6E73]/50"
                      }`}
                    >
                      <div
                        className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] ${
                          isActive ? "bg-[#2FE0C8]/[0.16]" : "bg-[#DDF4F2]"
                        }`}
                      >
                        <img
                          src={layer.icon}
                          alt=""
                          width={20}
                          height={20}
                          className="shrink-0"
                        />
                      </div>

                      <div className="min-w-0 flex-1 flex flex-col gap-[4.39px]">
                        <span
                          className={`font-poppins text-[10.5px] font-semibold uppercase leading-none tracking-[0.14em] ${
                            isActive ? "text-[#7FF0DD]" : "text-[#51666A]"
                          }`}
                        >
                          {layer.label}
                        </span>
                        <span
                          className={`font-plus-jakarta text-[17px] font-bold leading-tight ${
                            isActive ? "text-white" : "text-[#0B1F22]"
                          }`}
                        >
                          {layer.title}
                        </span>
                      </div>

                      <img
                        src={
                          isActive
                            ? "/technology-strategy/icon-chevron-right-mint.svg"
                            : "/technology-strategy/icon-chevron-right-muted.svg"
                        }
                        alt=""
                        width={20}
                        height={20}
                        className="shrink-0"
                      />
                    </button>
                  </li>
                );
              })}
            </ol>

            <p className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
              Each layer builds on the ones beneath it. All layer descriptions
              are also listed in the
              <br className="hidden lg:block" /> panel.
            </p>
          </div>

          {/* Right detail panel */}
          <div className="overflow-hidden rounded-[24px] bg-[#012226]">
            <div
              className="relative h-[220px] w-full"
              style={{
                background:
                  "linear-gradient(167deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/technology-strategy/estate-banner.webp"
                alt="Platform analytics and operational telemetry"
                fill
                sizes="(min-width: 1024px) 564px, 100vw"
                className="object-cover opacity-70"
              />
            </div>

            <div className="flex flex-col gap-[8px] px-[28px] pt-[26px] pb-[30px]">
              <span className="font-poppins text-[11.5px] font-semibold uppercase leading-[19px] tracking-[0.18em] text-[#2FE0C8]">
                {activeLayer.eyebrow}
              </span>
              <h3 className="font-plus-jakarta text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                {activeLayer.title}
              </h3>
              <p className="pt-[1px] font-poppins text-[16px] font-normal leading-[1.65] text-[#A9C4C2]">
                {activeLayer.description}
              </p>

              <ul className="flex flex-col gap-[8px] pt-[8px]">
                {activeLayer.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-[10px]">
                    <img
                      src="/technology-strategy/icon-estate-check.svg"
                      alt=""
                      width={16}
                      height={20}
                      className="mt-[2px] shrink-0"
                    />
                    <span className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#C4D9D7]">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
