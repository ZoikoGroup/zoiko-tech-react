"use client";

import {
  ArrowRight,
  Map,
  MessageCircle,
  MessageSquare,
  ShoppingBag,
  Truck,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Challenges", href: "#challenges" },
  { label: "Journey", href: "#journey" },
  { label: "Scenarios", href: "#scenarios" },
  { label: "Data boundaries", href: "#" },
  { label: "Local markets", href: "#" },
  { label: "Roadmap", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Talk to us", href: "#" },
] as const;

const CHALLENGES = [
  {
    id: "fragmented-discovery",
    title: "Fragmented discovery",
    description: "Customers can't easily find or compare local options.",
    image: "/local/2.png",
    alt: "Customer carrying local shopping bags on a city street",
    icon: Map,
  },
  {
    id: "disconnected-touchpoints",
    title: "Disconnected touchpoints",
    description: "Online, in-store and messaging don't join up.",
    image: "/local/3.png",
    alt: "Store associate assisting a customer at the counter",
    icon: MessageSquare,
  },
  {
    id: "fulfillment-visibility",
    title: "Fulfillment visibility",
    description: "Customers don't know when orders are ready.",
    image: "/local/4.png",
    alt: "Person handing over a cardboard delivery package",
    icon: Truck,
  },
  {
    id: "customer-communications",
    title: "Customer communications",
    description: "Updates are inconsistent or lack consent.",
    image: "/local/5.png",
    alt: "Staff member smiling while assisting a customer with a tablet",
    icon: MessageCircle,
  },
] as const;

const JOURNEY_STAGES = [
  {
    id: "discovery",
    title: "Discovery",
    status: "PROPOSED",
    type: "proposed",
    icon: Map,
  },
  {
    id: "engagement",
    title: "Engagement",
    status: "PROPOSED",
    type: "proposed",
    icon: MessageSquare,
  },
  {
    id: "transaction-handoff",
    title: "Transaction handoff",
    status: "EXTERNAL SYSTEM",
    type: "external",
    icon: ShoppingBag,
  },
  {
    id: "fulfillment",
    title: "Fulfillment",
    status: "PROPOSED",
    type: "proposed",
    icon: Truck,
  },
  {
    id: "post-purchase-support",
    title: "Post-purchase support",
    status: "PROPOSED",
    type: "proposed",
    icon: MessageCircle,
  },
] as const;

const JOURNEY_CARDS = [
  {
    id: "local-presence",
    badge: "CONDITIONAL",
    title: "Local presence",
    description: "Help customers discover nearby businesses.",
    image: "/local/6.png",
    alt: "Interior of a curated local retail shop",
  },
  {
    id: "customer-engagement",
    badge: "CONDITIONAL",
    title: "Customer engagement",
    description: "Consistent, consent-based communications.",
    image: "/local/7.png",
    alt: "Associate speaking with a customer inside a store",
  },
  {
    id: "commerce-coordination",
    badge: "CONDITIONAL",
    title: "Commerce coordination",
    description: "Connect storefront and order handoffs.",
    image: "/local/8.png",
    alt: "Staff using a point-of-sale terminal with a customer",
  },
  {
    id: "service-experience",
    badge: "CONDITIONAL",
    title: "Service experience",
    description: "Support after the purchase.",
    image: "/local/9.png",
    alt: "Team member providing post-purchase customer support",
  },
] as const;

const SCENARIOS = [
  {
    id: "being-found-nearby",
    eyebrow: "ILLUSTRATIVE \u2022 LOCAL BUSINESS OWNER",
    title: "Being found nearby",
    image: "/local/10.png",
    alt: "Local boutique interior display shelves",
    steps: [
      "Customer searches nearby",
      "Sees accurate details",
      "Visits or contacts",
    ],
    trigger: "A local search",
    boundaries: "Listings platforms are external",
    prerequisites: "Accurate business information",
    hypothesis: "More qualified visits",
  },
  {
    id: "joining-online-and-in-store",
    eyebrow: "ILLUSTRATIVE \u2022 COMMERCE LEAD",
    title: "Joining online and in-store",
    image: "/local/11.png",
    alt: "Customer scanning phone at an in-store pickup counter",
    steps: [
      "Customer browses online",
      "Reserves for pickup",
      "Collects in store",
    ],
    trigger: "An online reservation",
    boundaries: "Order and payment systems are external",
    prerequisites: "Shared product availability",
    hypothesis: "Fewer missed pickups",
  },
  {
    id: "clear-fulfillment-status",
    eyebrow: "ILLUSTRATIVE \u2022 OPERATIONS LEAD",
    title: "Clear fulfillment status",
    image: "/local/12.png",
    alt: "Order being handed off to a customer",
    steps: ["Order prepared", "Status updated", "Customer notified"],
    trigger: "Order marked ready",
    boundaries: "Fulfillment systems you own",
    prerequisites: "Status data and consent",
    hypothesis: 'Fewer "where is my order?" calls',
  },
  {
    id: "consent-based-updates",
    eyebrow: "ILLUSTRATIVE \u2022 CUSTOMER EXPERIENCE LEAD",
    title: "Consent-based updates",
    image: "/local/13.png",
    alt: "Staff helping customer manage communication preferences on a tablet",
    steps: [
      "Customer opts in",
      "Chooses preferences",
      "Receives relevant updates",
    ],
    trigger: "Customer opt-in",
    boundaries: "Messaging providers are external",
    prerequisites: "Consent and preference records",
    hypothesis: "More trusted communications",
  },
] as const;

export default function LocalCommerceSections() {
  return (
    <>
      {/* Sub-Navigation Bar */}
      <section className="w-full border-b border-[#E6ECEC] bg-white">
        <div className="mx-auto max-w-[1320px] overflow-x-auto px-6 sm:px-10 lg:px-14">
          <nav
            aria-label="Page sections"
            className="flex items-center gap-6 whitespace-nowrap py-3.5 text-[12px] font-medium text-[#3C5052]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-[#0B2326]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Section 1: Challenges */}
      <section
        id="challenges"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7375]">
                CHALLENGES
              </p>
              <h2 className="mt-2 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0B2326] sm:text-[34px]">
                Where local journeys break down
              </h2>
            </div>
            <p className="text-[13px] text-[#5F7375] lg:pb-1">
              Four common problems. Each links to a relevant scenario.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHALLENGES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-[14px] border border-[#E5EBEA] bg-[#FFF8F2] shadow-[0_6px_20px_rgba(11,35,38,0.04)] transition-shadow duration-200 hover:shadow-[0_10px_26px_rgba(11,35,38,0.08)]"
                >
                  <div className="relative h-[132px] w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col bg-white px-4 pb-5 pt-6">
                    <div className="absolute -top-5 left-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#F5E0D4] bg-[#FFF4EC] text-[#C86E42] shadow-sm">
                      <Icon
                        className="h-4.5 w-4.5"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-1 text-[15px] font-bold text-[#0B2326]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-[12.5px] leading-[1.5] text-[#5B6E70]">
                      {item.description}
                    </p>
                    <a
                      href="#scenarios"
                      className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#C86E42] transition-colors duration-200 hover:text-[#A8532B]"
                    >
                      <span>See scenario</span>
                      <ArrowRight
                        className="h-3.5 w-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Customer Journey */}
      <section
        id="journey"
        className="w-full bg-[#F1F9F8] py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7375]">
                CUSTOMER JOURNEY
              </p>
              <h2 className="mt-2 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0B2326] sm:text-[34px]">
                From discovery to support
              </h2>
            </div>
            <p className="max-w-[380px] text-[12.5px] leading-[1.55] text-[#5B6E70]">
              Proposed stages are teal; the transaction handoff is to an
              external system &mdash; this page doesn&apos;t process payments.
            </p>
          </div>

          {/* Wave Flow Diagram Card */}
          <div className="relative overflow-hidden rounded-[18px] border border-[#F2DDD1] bg-[#FFF7F2] px-6 py-10 shadow-[0_8px_24px_rgba(11,35,38,0.03)] sm:px-10 lg:py-12">
            {/* Subtle top-left accent dot */}
            <div
              className="absolute left-5 top-5 h-1.5 w-1.5 rounded-full bg-[#E08A7B]"
              aria-hidden="true"
            />

            {/* Connecting curved line on desktop */}
            <svg
              viewBox="0 0 1000 100"
              fill="none"
              className="pointer-events-none absolute left-0 right-0 top-[56px] hidden h-[86px] w-full md:block"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 100 50 Q 200 15 300 50 T 500 50 T 700 50 T 900 50"
                stroke="#F7C5A8"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-2 gap-y-8 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
              {JOURNEY_STAGES.map((stage) => {
                const Icon = stage.icon;
                const isExternal = stage.type === "external";

                return (
                  <div
                    key={stage.id}
                    className="flex flex-col items-center text-center"
                  >
                    <div
                      className={
                        isExternal
                          ? "flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#D96D44] bg-white text-[#D96D44] shadow-sm"
                          : "flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#14B8A6] bg-[#062325] text-[#5EEAD4] shadow-[0_6px_16px_rgba(6,35,37,0.18)]"
                      }
                    >
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.85}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-[13.5px] font-bold text-[#0B2326]">
                      {stage.title}
                    </h3>
                    <span
                      className={
                        isExternal
                          ? "mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#C86E42]"
                          : "mt-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#0D9488]"
                      }
                    >
                      {stage.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 Image Overlay Cards */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_CARDS.map((card) => (
              <article
                key={card.id}
                className="group relative h-[210px] overflow-hidden rounded-[14px] bg-[#0B2326] shadow-[0_8px_22px_rgba(11,35,38,0.08)]"
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#06181A]/90 via-[#06181A]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#1D4ED8] shadow-sm">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]"
                      aria-hidden="true"
                    />
                    {card.badge}
                  </span>
                  <h3 className="mt-2 text-[15px] font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-[11.5px] leading-[1.4] text-[#D7E6E6]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Scenarios */}
      <section
        id="scenarios"
        className="w-full bg-white py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F7375]">
                SCENARIOS
              </p>
              <h2 className="mt-2 text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0B2326] sm:text-[34px]">
                How it could work in practice
              </h2>
            </div>
            <p className="max-w-[360px] text-[12.5px] leading-[1.55] text-[#5B6E70]">
              Illustrative scenarios with system boundaries and an outcome
              hypothesis &mdash; not results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SCENARIOS.map((scenario) => (
              <article
                key={scenario.id}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[#E5EBEA] bg-white shadow-[0_6px_22px_rgba(11,35,38,0.04)] sm:flex-row"
              >
                <div className="relative h-[200px] w-full shrink-0 sm:h-auto sm:w-[32%]">
                  <img
                    src={scenario.image}
                    alt={scenario.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#C86E42]">
                      {scenario.eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-[18px] font-bold text-[#0B2326]">
                      {scenario.title}
                    </h3>

                    <ol className="mt-3 space-y-1 text-[12.5px] text-[#3C5052]">
                      {scenario.steps.map((step, index) => (
                        <li key={step} className="flex items-start gap-1.5">
                          <span className="font-semibold text-[#0B2326]">
                            {index + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-4 space-y-2.5 border-t border-[#EDF2F2] pt-4 text-[11.5px]">
                    <div>
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0D9488]">
                        TRIGGER
                      </p>
                      <p className="mt-0.5 text-[#3C5052]">
                        {scenario.trigger}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0D9488]">
                        SYSTEM BOUNDARIES
                      </p>
                      <p className="mt-0.5 text-[#3C5052]">
                        {scenario.boundaries}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0D9488]">
                        PREREQUISITES
                      </p>
                      <p className="mt-0.5 text-[#3C5052]">
                        {scenario.prerequisites}
                      </p>
                    </div>
                    <div>
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#0D9488]">
                        OUTCOME HYPOTHESIS
                      </p>
                      <p className="mt-0.5 text-[#3C5052]">
                        {scenario.hypothesis}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
