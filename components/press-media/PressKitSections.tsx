"use client";

import {
  ArrowRight,
  Clock,
  Download,
  FileText,
  Image as ImageIcon,
  Palette,
  UserSquare2,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Company facts", href: "#company-facts" },
  { label: "Press kit", href: "#press-kit" },
  { label: "Spokespeople", href: "#spokespeople" },
  { label: "Brand", href: "#brand" },
  { label: "Interview", href: "#interview" },
  { label: "FAQ", href: "#faq" },
] as const;

const COMPANY_FACTS = [
  {
    label: "DESCRIPTION",
    value:
      "A California-headquartered global technology innovator delivering enterprise SaaS, AI-powered platforms and intelligent infrastructure for businesses and governments.",
  },
  {
    label: "LEGAL ENTITY",
    value: "Zoiko Tech Inc., a Zoiko Group company",
  },
  {
    label: "GLOBAL HQ",
    value: "Sacramento, California, United States",
  },
  {
    label: "EUROPEAN HQ",
    value: "London, United Kingdom",
  },
  {
    label: "TAGLINE",
    value: "Engineering Intelligence \u00b7 Powering Possibilities",
  },
] as const;

const PRESS_ASSETS = [
  {
    id: "logos",
    title: "Logos",
    description: "Primary and alternate logo files.",
    version: "\u2014",
    rights: "Pending approval",
    format: "\u2014",
    image: "/prs/3.png",
    alt: "Brand color swatches and logo design tools",
    icon: Palette,
  },
  {
    id: "photography",
    title: "Photography",
    description: "Approved office and product imagery.",
    version: "\u2014",
    rights: "Pending approval",
    format: "\u2014",
    image: "/prs/4.png",
    alt: "Modern office corridor and workspace",
    icon: ImageIcon,
  },
  {
    id: "executive-profiles",
    title: "Executive profiles",
    description: "Approved public biographies.",
    version: "\u2014",
    rights: "Pending approval",
    format: "\u2014",
    image: "/prs/5.png",
    alt: "Executive adjusting suit jacket on stairs",
    icon: UserSquare2,
  },
  {
    id: "fact-sheet",
    title: "Fact sheet",
    description: "One-page company overview.",
    version: "\u2014",
    rights: "Pending approval",
    format: "\u2014",
    image: "/prs/6.png",
    alt: "Team reviewing company fact sheet and laptops",
    icon: FileText,
  },
] as const;

const PRESS_STRIP = [
  {
    id: "media",
    eyebrow: "MEDIA",
    title: "Resources for the press",
    image: "/prs/11.png",
    alt: "Broadcast microphone on a press briefing podium",
  },
  {
    id: "brand",
    eyebrow: "BRAND",
    title: "Used consistently",
    image: "/prs/12.png",
    alt: "Brand guidelines and color palette sheets",
  },
  {
    id: "news",
    eyebrow: "NEWS",
    title: "Official releases",
    image: "/prs/13.png",
    alt: "Printed business newspapers stacked together",
  },
  {
    id: "people",
    eyebrow: "PEOPLE",
    title: "Approved voices",
    image: "/prs/14.png",
    alt: "Spokesperson in tailored suit at a venue",
  },
] as const;

export default function PressKitSections() {
  return (
    <>
      {/* Sub-Navigation Bar */}
      <section className="w-full border-b border-[#E5ECEC] bg-white">
        <div className="mx-auto max-w-[1400px] overflow-x-auto px-6 sm:px-10 lg:px-14">
          <nav
            aria-label="Press sections"
            className="flex items-center gap-7 whitespace-nowrap py-4 text-[12.5px] font-medium text-[#52686A]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-[#072224]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 1. Company Facts */}
      <section
        id="company-facts"
        className="w-full bg-white py-14 text-[#072224] sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                COMPANY FACTS
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                The short version
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Approved company description, as published across the Zoiko Tech
              site.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[22px] border border-[#E3ECEB] bg-[#F8FCFB] shadow-[0_8px_24px_rgba(7,34,36,0.04)] lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <dl className="divide-y divide-[#E4ECEB]">
                {COMPANY_FACTS.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-1.5 py-4 first:pt-0 sm:grid-cols-[155px_1fr] sm:gap-6"
                  >
                    <dt className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#1A635E]">
                      {fact.label}
                    </dt>
                    <dd className="text-[13px] leading-[1.55] text-[#2A3D3F]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex items-center gap-2 border-t border-[#E4ECEB] pt-4 text-[11.5px] text-[#64787A]">
                <Clock
                  className="h-3.5 w-3.5 shrink-0 text-[#64787A]"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <p>
                  Fact sheet last reviewed: pending. Spotted an error? Tell us
                  via the{" "}
                  <a
                    href="#interview"
                    className="font-semibold text-[#166B66] underline underline-offset-2"
                  >
                    media request form
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="relative min-h-[280px] overflow-hidden bg-[#072224] lg:col-span-5">
              <img
                src="/prs/2.png"
                alt="Glass skyscrapers seen from below against a bright sky"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Press Kit */}
      <section
        id="press-kit"
        className="w-full bg-[#EEF8F7] py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                PRESS KIT
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Assets for media use
              </h2>
            </div>
            <p className="max-w-[440px] text-[13px] leading-[1.55] text-[#5D7375] lg:pb-1">
              Each asset will show its version, owner, rights, dimensions and an
              accessibility description. None are published yet.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRESS_ASSETS.map((asset) => {
              const Icon = asset.icon;
              return (
                <article
                  key={asset.id}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3ECEB] bg-white shadow-[0_8px_24px_rgba(7,34,36,0.05)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(7,34,36,0.09)]"
                >
                  <div className="relative h-[168px] w-full overflow-hidden bg-[#072224]">
                    <img
                      src={asset.image}
                      alt={asset.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between px-5 pb-5 pt-6">
                    <div className="absolute -top-5 left-5 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DCEAE8] bg-white text-[#16736E] shadow-sm">
                      <Icon
                        className="h-4.5 w-4.5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="text-[16px] font-bold text-[#072224]">
                        {asset.title}
                      </h3>
                      <p className="mt-1 text-[12px] leading-[1.5] text-[#5D7375]">
                        {asset.description}
                      </p>

                      <dl className="mt-4 space-y-1.5 text-[11.5px]">
                        <div className="flex items-center gap-2">
                          <dt className="w-14 font-bold text-[#072224]">
                            Version
                          </dt>
                          <dd className="text-[#6D8082]">{asset.version}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <dt className="w-14 font-bold text-[#072224]">
                            Rights
                          </dt>
                          <dd className="text-[#6D8082]">{asset.rights}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <dt className="w-14 font-bold text-[#072224]">
                            Format
                          </dt>
                          <dd className="text-[#6D8082]">{asset.format}</dd>
                        </div>
                      </dl>
                    </div>

                    <button
                      type="button"
                      disabled
                      className="mt-5 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-[8px] border border-[#E2ECEB] bg-white px-4 py-2.5 text-[12px] font-semibold text-[#6F8284]"
                    >
                      <Download className="h-3.5 w-3.5" strokeWidth={1.9} />
                      <span>Not yet available</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Spokespeople */}
      <section
        id="spokespeople"
        className="w-full bg-white py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="grid overflow-hidden rounded-[22px] border border-[#EAEFEF] bg-white shadow-[0_8px_24px_rgba(7,34,36,0.05)] lg:grid-cols-12">
            {/* Photo Collage: tall portrait left + stacked right */}
            <div className="grid grid-cols-1 gap-1.5 bg-white lg:col-span-7 lg:grid-cols-[40%_60%]">
              <div className="h-[340px] overflow-hidden bg-[#072224] sm:h-[420px] lg:h-[450px]">
                <img
                  src="/prs/7.png"
                  alt="Spokesperson smiling in a modern office"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="grid grid-rows-[58%_42%] gap-1.5 bg-white lg:h-[450px]">
                <div className="overflow-hidden bg-[#072224]">
                  <img
                    src="/prs/8.png"
                    alt="Leadership team collaborating around laptops"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="grid grid-cols-[54%_46%] gap-1.5 bg-white">
                  <div className="overflow-hidden bg-[#072224]">
                    <img
                      src="/prs/9.png"
                      alt="Engineers working together at a wooden table"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="overflow-hidden bg-[#072224]">
                    <img
                      src="/prs/10.png"
                      alt="Speaker presenting during a town hall session"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Copy Panel */}
            <div className="flex flex-col justify-center bg-white px-7 py-10 sm:px-10 lg:col-span-5 lg:px-12">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#697E80]">
                SPOKESPEOPLE
              </p>
              <h2 className="mt-2.5 text-[28px] font-bold leading-[1.14] tracking-[-0.02em] text-[#072224] sm:text-[34px]">
                Who speaks for Zoiko Tech
              </h2>
              <p className="mt-4 max-w-[380px] text-[13.5px] leading-[1.6] text-[#5D7375]">
                Approved public biographies and areas of expertise will appear
                here. Until then, interview requests are routed by topic.
              </p>
              <div className="mt-6">
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#166B66] transition-colors hover:text-[#0F4E4A]"
                >
                  <span>See Leadership &amp; Governance</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full-Width Editorial Strip */}
      <section className="w-full bg-[#041415]" aria-label="Media pillars">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {PRESS_STRIP.map((item) => (
            <article
              key={item.id}
              className="group relative h-[210px] w-full overflow-hidden bg-[#041415] sm:h-[230px]"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#031112]/92 via-[#031112]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1 text-[16px] font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
